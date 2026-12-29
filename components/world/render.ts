import * as T from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { chapters } from "@/data/journey";
import { toolkit, group, add, ink, cream, red } from "./kit";
import { neighbourhood } from "./neighbourhood";
import { volkswagen } from "./volkswagen";
import { later } from "./later";
export type Frame = {
  position: number;
  overview: boolean;
  zoom: number;
  kick: number;
  letter: boolean;
  light: boolean;
  still: boolean;
  centered?: boolean;
  campus?: number;
  paused?: boolean;
};
const points = chapters.map(
  (_, i) =>
    new T.Vector3(
      (i < 4 ? i : i < 8 ? 7 - i : i < 12 ? i - 8 : 4) * 13,
      0,
      -Math.floor(Math.min(i, 11) / 4) * 14,
    ),
);
function dispose(p: T.Object3D) {
  p.traverse((obj) => {
    if (obj instanceof T.Mesh || obj instanceof T.Points) {
      obj.geometry.dispose();
      obj.material.dispose();
      if (obj instanceof T.InstancedMesh) obj.dispose();
    }
  });
}
export function start(
  canvas: HTMLCanvasElement,
  read: () => Frame,
  failed: () => void,
  ready: () => void,
) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(33, 1, 0.1, 200);
  const k = toolkit(),
    { box, ball, cyl, rod, tube } = k;
  const sun = add(scene, new T.DirectionalLight(0xffd69b, 3.1), -6, 10, 6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, {
    left: -6,
    right: 6,
    top: 6,
    bottom: -6,
    near: 0.2,
    far: 30,
  });
  sun.shadow.normalBias = 0.025;
  sun.shadow.bias = -0.0004;
  scene.add(sun.target);
  add(scene, new T.HemisphereLight(0xfff0de, 0x9784ac, 1.54));
  add(scene, new T.DirectionalLight(0x7dc8ff, 2.4), 4, 6, -8);
  const lamp = add(scene, new T.PointLight(0xff8635, 11, 6));
  const avatar = group(scene),
    loader = new GLTFLoader(),
    models = new Map<number, T.Group>();
  const stages = points.map(({ x, z }) => group(scene, x, 0, z));
  const routes = points.slice(1).map((b, i) => {
    const a = points[i],
      g = group(scene);
    const start = a.clone().lerp(b, 0.33),
      end = a.clone().lerp(b, 0.67);
    const bridge = box(
      g,
      0x4e4352,
      (start.x + end.x) / 2,
      -0.095,
      (start.z + end.z) / 2,
      0.91,
      0.18,
      start.distanceTo(end) + 0.3,
    );
    bridge.rotation.y = Math.atan2(end.x - start.x, end.z - start.z);
    const wire = [
      start.toArray(),
      a.clone().lerp(b, 0.5).setY(0.01).toArray(),
      end.toArray(),
    ];
    tube(g, -red, wire, 0.088);
    return g;
  });
  const ballObj = group(scene);
  ball(ballObj, 0xfff6da, 0, 0, 0, 0.247);
  for (let i = 0; i < 12; i++) {
    const y = i / 5.5 - 1,
      a = i * 2.4,
      d = Math.sqrt(1 - y * y);
    const n = new T.Vector3(Math.cos(a) * d, y, Math.sin(a) * d);
    const patch = cyl(
      ballObj,
      ink,
      n.x * 0.242,
      n.y * 0.242,
      n.z * 0.242,
      0.079,
      0.022,
      0.079,
      5,
    );
    patch.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), n);
  }
  const mail = group(scene);
  const picker = new T.Raycaster();
  function pickLetter(event: MouseEvent) {
    const rect = canvas.getBoundingClientRect();
    picker.setFromCamera(
      new T.Vector2(
        (2 * (event.clientX - rect.left)) / rect.width - 1,
        1 - (2 * (event.clientY - rect.top)) / rect.height,
      ),
      camera,
    );
    canvas.dataset.letterHit = String(
      mail.visible && picker.intersectObject(mail, true).length > 0,
    );
  }
  canvas.addEventListener("click", pickLetter, true);
  box(mail, cream, 0, 0, 0, 0.66, 0.42, 0.043);
  for (const s of [-1, 1])
    rod(mail, 0x975634, [s * 0.316, 0.195, 0.026], [0, -0.034, 0.026], 0.012);
  ball(mail, red, 0, -0.03, 0.04, 0.061, 0.061, 0.024);
  let seed = 7;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  const dust = new T.BufferGeometry(),
    stars = [];
  for (let i = 0; i < 275; i++)
    stars.push((random() - 0.5) * 27, random() * 14 - 5, random() * 14 - 10);
  dust.setAttribute("position", new T.Float32BufferAttribute(stars, 3));
  const particles = add(
    scene,
    new T.Points(
      dust,
      new T.PointsMaterial({
        color: 0xffc581,
        size: 0.029,
        transparent: true,
        opacity: 0.74,
      }),
    ),
  );
  const moving = stages.map(() => [] as T.Object3D[]);
  const cursor = new T.Vector2(),
    aim = new T.Vector2();
  function pan(e: PointerEvent) {
    aim.set(
      (e.clientX / window.innerWidth) * 2 - 1,
      (e.clientY / window.innerHeight) * 2 - 1,
    );
  }
  window.addEventListener("pointermove", pan);
  function build(i: number) {
    const stage = stages[i],
      id = chapters[i].id;
    seed = i + 1;
    cyl(stage, 0x282837, 0, -0.77, 0, 3.4, 0.74, 4.55, 32);
    cyl(stage, 0x514042, 0, -0.336, 0, 4.56, 0.34, 4.69, 32);
    cyl(stage, 0x302c3a, 0, -0.155, 0, 4.69, 0.24, 4.69, 32);
    cyl(
      stage,
      i < 3 ? 0x777841 : i === 11 ? 0xb88c59 : 0x476075,
      0,
      -0.054,
      0,
      4.68,
      0.108,
      4.68,
      48,
    );
    for (let j = 0; j < 34; j++) {
      const a = j * 2.4,
        r = 4.12 + random() * 0.23;
      ball(
        stage,
        j % 2 ? 0x44393f : 0x323340,
        Math.cos(a) * r,
        -0.664,
        Math.sin(a) * r,
        0.47,
        random() * 0.63 + 0.25,
        0.42,
        true,
      );
    }
    if (i < 4) neighbourhood(stage, k, i);
    else if (i < 7) volkswagen(stage, k, id);
    else later(stage, k, id);
    const road = [
      [-4.58, 0.038, 0],
      [-3, 0.038, 0.4],
      [-1, 0.038, 1.66],
      [0.62, 0.038, 1.67],
      [2.63, 0.038, 2.35],
      [4.56, 0.038, 0.5],
    ];
    const curve = new T.CatmullRomCurve3(road.map((v) => new T.Vector3(...v)));
    for (let n = 0; n < 49; n++) {
      const a = curve.getPoint(n / 48),
        d = curve.getTangent(n / 48);
      const tile = box(
        stage,
        i < 3 ? 0xe5b984 : 0x93a0a3,
        a.x,
        0.019,
        a.z,
        0.335,
        0.051,
        1.08,
      );
      tile.rotation.y = -Math.atan2(d.z, d.x);
    }
    tube(
      stage,
      -0xff3849,
      road.map(([x, , z]) => [x, 0.08, z + 0.485]),
      0.043,
    );
    for (const [x, z] of [
      [-3.47, -0.85],
      [-2.85, -2.38],
      [3.48, -1.57],
      [3.89, -0.64],
      [-3.26, 1.93],
      [2.51, 2.98],
      [-2.32, 2.86],
    ]) {
      const h = 0.71 + random() * 0.65;
      cyl(stage, 0x704133, x, h * 0.45, z, 0.091, h, 0.065, 8);
      for (let s = 0; s < 5; s++) {
        const color = (
          i < 3
            ? [0xe77e29, 0xefad37, 0x859344, 0x5e803d, 0xb7a038]
            : [0x30756b, 0x4c9a89, 0x457563]
        )[Math.floor(random() * (i < 3 ? 5 : 3))];
        ball(
          stage,
          color,
          x + Math.sin(s * 1.62) * 0.26,
          h + 0.17 + random() * 0.43,
          z + Math.cos(s * 1.62) * 0.26,
          0.44,
          0.54,
          0.4,
          true,
        );
      }
    }
    for (let n = 0; n < 60; n++) {
      const a = n * 0.724,
        r = 3.7 + random() * 0.72,
        x = r * Math.cos(a),
        z = r * Math.sin(a);
      if (Math.abs(z) < 1) continue;
      ball(
        stage,
        n % 3 === 1 ? 0x819547 : 0x466142,
        x,
        0.072,
        z,
        0.19,
        0.1 + random() * 0.14,
        0.2,
        true,
      );
      if (n % 3 === 0) ball(stage, -0xffc468, x, 0.21, z, 0.046);
    }
    for (const [x, z] of [
      [-2.46, 1.6],
      [2.08, 2.9],
      [-3.04, -0.04],
    ]) {
      cyl(stage, ink, x, 0.73, z, 0.044, 1.46);
      cyl(stage, ink, x, 0.18, z, 0.11, 0.36, 0.075);
      cyl(stage, -0xffd17c, x, 1.55, z, 0.113, 0.284, 0.15, 6);
      cyl(stage, ink, x, 1.755, z, 0.227, 0.173, 0.028, 6);
    }
    stage.traverse((node) => {
      if (node.name) moving[i].push(node);
    });
    const parents = moving[i].map((node) => node.parent!);
    moving[i].forEach((node) => node.removeFromParent());
    k.batch(stage);
    moving[i].forEach((node, n) => parents[n].add(node));
  }
  const shadow = ball(scene, 0x211a2c, 0, 0, 0, 0.53, 0.012, 0.36);
  shadow.material = new T.MeshBasicMaterial({
    color: 0x271d26,
    transparent: true,
    opacity: 0.38,
  });
  const hinge = group(scene);
  const page = group(hinge);
  box(page, cream, 0.75, 0, 0, 1.5, 0.052, 1.95, 0.024);
  for (let row = 0; row < 7; row++)
    box(page, ink, 0.73, 0.028, row * 0.19 - 0.61, 1.05, 0.012, 0.041);
  // Keep one reusable backdrop on slower devices. During travel and zoom,
  // return to the full scene so parallax and occlusion follow the camera.
  const scenery = new T.WebGLRenderTarget(1, 1);
  scenery.texture.colorSpace = T.SRGBColorSpace;
  let cachedStage = -1;
  let mapRendered = false;
  let stopped = false,
    frame = 0,
    last = 0,
    position = read().position,
    map = 0,
    zoom = 1,
    elapsed = 0,
    started = false,
    dpr = 1,
    width = 0,
    height = 0,
    slow = 0;
  function resize() {
    mapRendered = false;
    cachedStage = -1;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    camera.aspect = width / height;
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  canvas.addEventListener("webglcontextlost", failed);
  const anchors = Array.from(
    canvas.parentElement!.querySelectorAll<HTMLElement>(".pin"),
  );
  const target = new T.Vector3(),
    eye = new T.Vector3(),
    mapTarget = new T.Vector3(25, 0, -14);
  let campusX = 0;
  function draw(now: number) {
    if (stopped) return;
    frame = requestAnimationFrame(draw);
    const state = read(),
      mobile = width < 760 && window.innerHeight > window.innerWidth;
    if (state.paused) return;
    if (state.overview && mapRendered) return;
    if (!state.overview) mapRendered = false;
    const delta = Math.min(0.45, (now - last) / 1000);
    if ((state.light || slow > 50) && delta < 0.031) return;
    if (started && slow < 51)
      slow = Math.max(0, slow + (delta > 0.048 ? 6 : -1));
    last = now;
    const dt = state.still ? 1 : 1 - Math.exp(-delta * 5.8);
    if (!state.still) elapsed += delta;
    const quality = state.light || mobile || slow > 50;
    const ideal = Math.min(
      devicePixelRatio,
      slow > 50 ? 0.78 : quality ? 1 : 1.5,
    );
    if (ideal !== dpr) {
      dpr = ideal;
      resize();
    }
    renderer.shadowMap.enabled = !quality && !state.overview;
    const previous = position;
    position += (state.position - position) * dt;
    if (Math.abs(position - state.position) < 0.001) position = state.position;
    map += (Number(state.overview) - map) * dt;
    if (map > 0.98) map = 1;
    if (map < 0.001) map = 0;
    zoom += ((state.letter ? 1.92 : state.zoom) - zoom) * dt;
    const i = Math.round(position),
      frac = position % 1;
    const focus = points[Math.floor(position)]
      .clone()
      .lerp(points[Math.ceil(position)], frac);
    const walking = Math.min(
      1,
      Math.abs(state.position - position) * 6 + Math.sin(frac * Math.PI),
    );
    for (let j = 0; j < stages.length; j++) {
      const stage = stages[j];
      stage.visible = map > 0.04 || Math.abs(j - position) < 0.965;
      if (stage.visible && !stage.children.length) build(j);
    }
    routes.forEach((r, j) => {
      r.visible = map > 0.03 || (position > j + 0.01 && position < j + 0.99);
    });
    sun.position.copy(focus).add(new T.Vector3(-6, 10, 6));
    sun.target.position.copy(focus);
    lamp.position.copy(focus).add(new T.Vector3(-1.71, 2.16, 2.35));
    particles.position.copy(focus);
    particles.rotation.y = elapsed * 0.016;
    const age =
      i === 0 ? 0 : i === 1 ? 1 : i === 2 ? 2 : i < 9 ? 3 : i < 12 ? 4 : 5;
    if (!models.has(age)) {
      const holder = group(avatar);
      models.set(age, holder);
      loader.load(
        "/models/stage-" + age + ".glb",
        (g) => {
          if (stopped) {
            dispose(g.scene);
            return;
          }
          g.scene.traverse((obj) => {
            if (obj instanceof T.Mesh) {
              obj.castShadow = true;
              obj.receiveShadow = true;
            }
          });
          holder.add(g.scene);
        },
        undefined,
        failed,
      );
    }
    models.forEach((g, a) => (g.visible = a === age));
    const rig = models.get(age)!;
    const t = elapsed,
      swing = Math.sin(position * Math.PI * 12) * walking,
      blink = t % 4.5 > 4.38 ? 0.12 : 1;
    const kick = state.kick ? Math.min(1, (now - state.kick) / 1400) : 1;
    const bounce = Math.sin(kick * Math.PI);
    const joint = (name: string) => rig.getObjectByName(name);
    if (!state.still) cursor.lerp(aim, dt);
    moving[i].forEach((obj, n) => {
      if (obj.name === "meter")
        obj.scale.y = 0.57 + 0.44 * Math.sin(t * 7 + n * 2);
      if (obj.name === "cup") obj.position.y = 2.54 + 0.12 * Math.sin(t * 3);
      if (obj.name === "robot")
        obj.rotation.z = -0.135 * (1 + Math.sin(t * 2 + n * 2));
      if (obj.name === "page")
        obj.rotation.z =
          0.28 + 2.44 * Math.pow(0.5 + 0.5 * Math.sin(t * 1.8), 3);
    });
    const torso = joint("torso"),
      head = joint("head");
    if (torso && head) {
      torso.scale.y = 1 + Math.sin(t * 2.7) * 0.015;
      head.rotation.y = Math.sin(t * 1.5) * 0.19 + cursor.x * 0.45;
      head.rotation.x = Math.cos(t * 1.25) * 0.05 + cursor.y * 0.23;
      for (const s of [-1, 1]) {
        joint("eye" + s)!.scale.y = blink;
        joint("leg" + s)!.rotation.x =
          s * swing * 0.65 - (s === 1 ? bounce * 0.93 : 0);
        const arm = joint("arm" + s)!;
        arm.rotation.z = s * (0.15 + Math.sin(t * 2) * 0.05);
        arm.rotation.x = -s * swing * 0.6;
        if (s === 1 && i === 0 && walking < 0.02) {
          arm.rotation.z = 2.1 + Math.sin(t * 3.4) * 0.24;
        }
        if (i === 6 && s === 1) arm.rotation.x = state.letter ? -1.4 : -1.06;
        if (i === 3 || i === 9)
          arm.rotation.x = -1.08 + Math.sin(t * 8 + s) * 0.1;
      }
    }
    avatar.position
      .copy(focus)
      .add(
        new T.Vector3(
          0,
          0.054 + Math.abs(swing) * 0.12,
          1.68 * (1 - Math.sin(frac * Math.PI)),
        ),
      );
    const deltaPath = points[Math.ceil(position)]
      .clone()
      .sub(points[Math.floor(position)]);
    const direction = previous > position ? -1 : 1;
    avatar.rotation.y = T.MathUtils.lerp(
      0.24,
      Math.atan2(direction * deltaPath.x, direction * deltaPath.z),
      walking,
    );
    shadow.position.copy(avatar.position);
    shadow.position.y = 0.069;
    const bookTurn = position - 4;
    hinge.visible = bookTurn > 0 && bookTurn < 1 && map < 0.2;
    hinge.position.copy(focus).add(new T.Vector3(-0.15, 0.28, 2.8));
    page.rotation.z = Math.PI * bookTurn;
    hinge.scale.setScalar(2.8 * Math.sin(Math.PI * bookTurn));
    avatar.scale.setScalar(age === 0 ? 1.23 : 1);
    ballObj.visible = i < 3 || i === 12;
    ballObj.position
      .copy(avatar.position)
      .add(
        new T.Vector3(
          0.77 + bounce * 1.47,
          0.249 + Math.abs(Math.sin(kick * 2 * Math.PI)) * 1.16,
          0.33 + bounce * 0.43,
        ),
      );
    ballObj.rotation.z = -bounce * 7 - position * 24;
    mail.visible = i === 6;
    mail.position.lerp(
      avatar.position
        .clone()
        .add(
          state.letter
            ? new T.Vector3(0.28, 1.39, 0.54)
            : new T.Vector3(1.06, 0.35, 0.56),
        ),
      dt,
    );
    mail.rotation.y = 0.37;
    campusX +=
      ((state.campus === 1 ? -1.2 : state.campus === 2 ? 1.74 : 0) - campusX) *
      dt;
    target
      .copy(focus)
      .add(new T.Vector3(campusX, 1.12, state.letter ? 1.43 : 0));
    const crossing = Math.sin(frac * Math.PI) ** 2;
    const travelLift = 1 + 0.28 * crossing;
    const dist =
      travelLift *
      ((state.centered
        ? Math.max(17, 17 / camera.aspect)
        : mobile
          ? Math.max(15, 19.7 / camera.aspect)
          : Math.max(19.45, 32 / camera.aspect)) /
        zoom) *
      (1 + (state.still ? 0 : 0.13 * Math.exp(-elapsed * 2.8)));
    eye
      .copy(target)
      .add(
        new T.Vector3(
          0.345 +
            (slow > 50 ? 0 : cursor.x * 0.28) +
            Math.sin(position * 2) * 0.21,
          0.385 + (slow > 50 ? 0 : cursor.y * 0.13),
          0.856,
        )
          .normalize()
          .multiplyScalar(dist),
      );
    target.lerp(mapTarget, map);
    const overviewHeight = Math.max(41, 76 / camera.aspect);
    eye.lerp(
      mapTarget
        .clone()
        .add(new T.Vector3(0, overviewHeight * 1.48, overviewHeight * 0.87)),
      map,
    );
    camera.position.copy(eye);
    camera.lookAt(target);
    if (!state.still)
      camera.rotateZ(
        0.042 * Math.sin(position * Math.PI) * crossing * (1 - map),
      );
    camera.setViewOffset(
      width,
      height,
      -width * (mobile || state.centered ? 0 : 0.214) * (1 - map),
      height * (mobile ? 0.015 : 0.022),
      width,
      height,
    );
    camera.updateMatrixWorld();
    if (state.overview)
      anchors.forEach((node, j) => {
        const pos = points[j].clone().setY(1).project(camera);
        node.style.left = (pos.x + 1) * 50 + "%";
        node.style.top = (1 - pos.y) * 50 + "%";
      });
    scene.background = null;
    const stationary =
      map === 0 &&
      !state.overview &&
      position === i &&
      !state.letter &&
      state.zoom === 1 &&
      Math.abs(zoom - 1) < 0.0001 &&
      (elapsed > 1.8 || state.still);
    if (slow > 50 && stationary && !moving[i].length) {
      if (cachedStage !== i) {
        scenery.setSize(canvas.width, canvas.height);
        const foreground = [avatar, ballObj, shadow, mail, particles];
        const visible = foreground.map((item) => item.visible);
        foreground.forEach((item) => {
          item.visible = false;
        });
        renderer.setRenderTarget(scenery);
        renderer.render(scene, camera);
        renderer.setRenderTarget(null);
        foreground.forEach((item, n) => {
          item.visible = visible[n];
        });
        cachedStage = i;
      }
      stages[i].visible = false;
      scene.background = scenery.texture;
    }
    renderer.render(scene, camera);
    mapRendered = state.overview && map === 1 && !!rig.children.length;
    if (!started && rig.children.length) {
      started = true;
      ready();
    }
  }
  draw(performance.now());
  return () => {
    stopped = true;
    window.removeEventListener("pointermove", pan);
    cancelAnimationFrame(frame);
    canvas.removeEventListener("click", pickLetter, true);
    observer.disconnect();
    canvas.removeEventListener("webglcontextlost", failed);
    dispose(scene);
    scenery.dispose();
    sun.shadow.dispose();
    renderer.dispose();
  };
}
