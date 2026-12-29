import * as T from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export function fly(canvas: HTMLCanvasElement) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(33, 1, 0.1, 50),
    craft = new T.Group();
  scene.add(craft, new T.HemisphereLight(0xfff7ed, 0xf9b698, 1.7));
  for (const [color, intensity, x, y, z] of [
    [0xffefd2, 2.6, -4, 7, 4],
    [0xff674b, 4, 3, 3, -3],
    [0xaaccff, 1.5, 4, 2, 3],
  ]) {
    const light = new T.DirectionalLight(color, intensity);
    light.position.set(x, y, z);
    scene.add(light);
  }
  const ink = 0x262339,
    ivory = 0xfff7e5,
    red = 0xf12e24;
  const shapes = new Map<string, T.BufferGeometry>(),
    mats = new Map<number, T.MeshStandardMaterial>();
  function box(
    parent: T.Group,
    color: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    r = 0.045,
  ) {
    const id = [w, h, d, r].join();
    if (!shapes.has(id)) shapes.set(id, new RoundedBoxGeometry(w, h, d, 2, r));
    if (!mats.has(color))
      mats.set(color, new T.MeshStandardMaterial({ color, roughness: 0.4 }));
    const mesh = new T.Mesh(shapes.get(id), mats.get(color));
    parent.add(mesh);
    mesh.position.set(x, y, z);
    return mesh;
  }
  box(craft, ink, 0, -0.2, 0, 4.86, 0.33, 1.98, 0.15);
  box(craft, red, 0, -0.32, 0, 4.78, 0.18, 1.89, 0.09);
  const keys: T.Mesh[] = [];
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < 11; i++) {
      if (j === 3 && i > 3 && i < 8) continue;
      const space = j === 3 && i === 3;
      keys.push(
        box(
          craft,
          i === 0 || i === 10 ? red : j === 3 && !space ? 0x706f83 : ivory,
          space ? 0 : (i - 5) * 0.424,
          0.035,
          (j - 1.5) * 0.44,
          space ? 2.08 : 0.395,
          0.19,
          0.409,
        ),
      );
    }
  const football = new T.Group();
  craft.add(football);
  football.add(
    new T.Mesh(
      new T.SphereGeometry(0.34, 32, 24),
      new T.MeshStandardMaterial({ color: ivory, roughness: 0.66 }),
    ),
  );
  for (let j = 0; j < 12; j++) {
    const normal = new T.Vector3().setFromSphericalCoords(
      1,
      Math.acos(1 - (2 * (j + 0.5)) / 12),
      j * 2.4,
    );
    const patch = new T.Mesh(
      new T.CylinderGeometry(0.104, 0.105, 0.022, 5),
      new T.MeshStandardMaterial({ color: ink }),
    );
    patch.position.copy(normal).multiplyScalar(0.331);
    patch.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), normal);
    football.add(patch);
  }
  const display = canvas.parentElement!;
  let selected = 0,
    prev = 0,
    velocity = 0;
  let dead = false,
    frame = 0,
    x = 0,
    y = 0,
    dx = 0,
    dy = 0,
    visible = true,
    jump = -5000;
  let person: T.Group | undefined;
  function clean(root: T.Object3D) {
    root.traverse((o) => {
      if (o instanceof T.Mesh) {
        o.geometry.dispose();
        o.material.map?.dispose();
        o.material.dispose();
      }
    });
  }
  new GLTFLoader().load("/models/stage-5.glb", (g) => {
    if (dead) return clean(g.scene);
    person = g.scene;
    craft.add(person);
    person.position.y = 0.14;
    person.scale.setScalar(1.19);
    canvas.style.opacity = "1";
  });
  const resize = new ResizeObserver(() => {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.set(0, 4.4, Math.max(10.45, 10.75 / camera.aspect));
    camera.lookAt(0, 1.55, 0);
    camera.updateProjectionMatrix();
  });
  resize.observe(canvas);
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  function point(e: PointerEvent) {
    dx = (e.clientX / innerWidth) * 2 - 1;
    dy = (e.clientY / innerHeight) * 2 - 1;
  }
  function pop() {
    jump = performance.now();
  }
  window.addEventListener("pointermove", point);
  canvas.addEventListener("pointerdown", pop);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  });
  observer.observe(canvas);
  let previousTime = 0,
    last = -1;
  function draw(now: number) {
    frame = requestAnimationFrame(draw);
    if (!visible || !person) return;
    const quiet = motion.matches,
      t = quiet ? 0 : now / 1000;
    if (quiet && last === canvas.width + canvas.height) return;
    last = quiet ? canvas.width + canvas.height : -1;
    const damping = 1 - Math.exp(-Math.min(100, now - previousTime) * 0.006);
    previousTime = now;
    x += ((quiet ? 0 : dx) - x) * damping;
    y += ((quiet ? 0 : dy) - y) * damping;
    const track = Number(
      display.closest("section")?.style.getPropertyValue("--track") || 0,
    );
    const scroll = quiet ? 0 : Math.sin(track * Math.PI),
      hop = quiet
        ? 0
        : Math.sin(Math.PI * Math.min(1, Math.max(0, (now - jump) / 870)));
    const active = display.querySelector("a:hover,a:focus-visible");
    selected +=
      ((quiet || !active ? 0 : active === display.querySelector("a") ? -1 : 1) -
        selected) *
      0.11;
    velocity +=
      (Math.min(0.08, Math.max(-0.08, scroll - prev)) - velocity) * 0.12;
    prev = scroll;
    craft.rotation.set(
      0.105 - y * 0.095 + scroll * 0.4,
      -0.38 + x * 0.105 + scroll * 0.56 + selected * 0.17,
      -0.11 + x * 0.09 + velocity * 3 + 0.04 * Math.sin(t * 1.8) + hop * 0.26,
    );
    craft.position.set(
      0.13 * x,
      0.05 + 0.13 * Math.sin(t * 2) + hop * 0.37 + scroll * 0.68,
      0,
    );
    person.position.y = 0.14;
    person.getObjectByName("leg1")!.rotation.set(-hop * 0.48, 0, hop * 0.38);
    person.rotation.y = 0.15 + x * 0.18;
    person
      .getObjectByName("head")!
      .rotation.set(
        y * 0.27,
        0.16 + x * 0.32 + selected * 0.47,
        0.05 * Math.sin(t),
      );
    for (const s of [-1, 1]) {
      person.getObjectByName("arm" + s)!.rotation.z =
        s *
        (s === 1
          ? 0.39 +
            Math.max(0, selected) * 0.78 +
            1.74 * Math.pow(0.5 + 0.5 * Math.cos(t * 0.92), 4) +
            0.11 * Math.sin(t * 4)
          : 0.48 + hop + Math.max(0, -selected) * 0.96);
      person.getObjectByName("eye" + s)!.scale.y = t % 4 > 3.87 ? 0.1 : 1;
    }
    keys.forEach(
      (k, i) =>
        (k.position.y =
          0.035 - 0.065 * Math.pow(Math.max(0, Math.sin(t * 4 - i * 0.6)), 8)),
    );
    const distance = 1.13 + scroll * 0.39 + 0.17 * Math.sin(t * 1.4);
    football.position.set(distance, 0.48 + hop * hop * 0.94, 0.52);
    football.rotation.z = -distance / 0.34 - hop * 2;
    person.getObjectByName("torso")!.scale.y = 1 + Math.sin(t * 2.4) * 0.009;
    person.rotation.z = 0.025 * Math.sin(t * 1.2) + selected * 0.05;
    display.style.setProperty("--drift", x * 14 + "px");
    display.style.setProperty("--turn", y * 8 + "deg");
    renderer.render(scene, camera);
  }
  draw(0);
  return () => {
    dead = true;
    cancelAnimationFrame(frame);
    observer.disconnect();
    resize.disconnect();
    window.removeEventListener("pointermove", point);
    canvas.removeEventListener("pointerdown", pop);
    clean(scene);
    renderer.dispose();
  };
}
