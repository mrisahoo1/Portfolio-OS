import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
export type Parent = T.Object3D;
export const red = 0xe63946,
  ink = 0x202539,
  cream = 0xffdfac,
  gold = 0xffac41,
  cyan = 0x64ede0;
export function add<P extends Parent>(
  parent: Parent,
  obj: P,
  x = 0,
  y = 0,
  z = 0,
) {
  parent.add(obj);
  obj.position.set(x, y, z);
  return obj;
}
export function group(p: Parent, x = 0, y = 0, z = 0) {
  return add(p, new T.Group(), x, y, z);
}
export function toolkit() {
  const materials = new Map<number, T.Material>(),
    shapes = new Map<string, T.BufferGeometry>();
  function shape(key: string, build: () => T.BufferGeometry) {
    if (!shapes.has(key)) shapes.set(key, build());
    return shapes.get(key)!;
  }
  function mesh(
    p: Parent,
    geometry: T.BufferGeometry,
    c: number,
    x: number,
    y: number,
    z: number,
  ) {
    const luminous = c < 0;
    if (!materials.has(c))
      materials.set(
        c,
        luminous
          ? new T.MeshBasicMaterial({ color: -c })
          : new T.MeshStandardMaterial({ color: c, roughness: 0.84 }),
      );
    const m = add(p, new T.Mesh(geometry, materials.get(c)!), x, y, z);
    m.castShadow = !luminous;
    m.receiveShadow = true;
    return m;
  }
  function box(
    p: Parent,
    c: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    r = 0,
  ) {
    const geo = r
      ? shape([w, h, d, r].join(), () => new RoundedBoxGeometry(w, h, d, 2, r))
      : shape("box", () => new T.BoxGeometry());
    const obj = mesh(p, geo, c, x, y, z);
    if (!r) obj.scale.set(w, h, d);
    return obj;
  }
  function ball(
    p: Parent,
    c: number,
    x: number,
    y: number,
    z: number,
    r: number,
    h = r,
    d = r,
    faceted = false,
  ) {
    const obj = mesh(
      p,
      faceted
        ? shape("leaf", () => new T.DodecahedronGeometry(1, 0))
        : shape("sphere", () => new T.SphereGeometry(1, 18, 12)),
      c,
      x,
      y,
      z,
    );
    obj.scale.set(r, h, d);
    return obj;
  }
  function cyl(
    p: Parent,
    c: number,
    x: number,
    y: number,
    z: number,
    r: number,
    h: number,
    top = r,
    n = 24,
  ) {
    return mesh(
      p,
      shape(
        "c" + [r, h, top, n].join(),
        () => new T.CylinderGeometry(top, r, h, n),
      ),
      c,
      x,
      y,
      z,
    );
  }
  function rod(p: Parent, c: number, a: number[], b: number[], r: number) {
    const start = new T.Vector3(...a),
      end = new T.Vector3(...b),
      mid = start.clone().lerp(end, 0.5);
    const obj = cyl(p, c, mid.x, mid.y, mid.z, r, start.distanceTo(end), r, 8);
    obj.quaternion.setFromUnitVectors(
      new T.Vector3(0, 1, 0),
      end.sub(start).normalize(),
    );
    return obj;
  }
  function tube(p: Parent, c: number, points: number[][], r: number) {
    return mesh(
      p,
      new T.TubeGeometry(
        new T.CatmullRomCurve3(points.map((v) => new T.Vector3(...v))),
        48,
        r,
        6,
      ),
      c,
      0,
      0,
      0,
    );
  }
  function batch(p: Parent) {
    const buckets = new Map<string, T.Mesh[]>();
    p.updateWorldMatrix(true, true);
    const inverse = p.matrixWorld.clone().invert();
    p.traverse((child) => {
      if (!(child instanceof T.Mesh)) return;
      const key = child.geometry.uuid + child.material.uuid;
      if (!buckets.has(key)) buckets.set(key, []);
      buckets.get(key)!.push(child);
    });
    for (const list of buckets.values()) {
      if (list.length < 3) continue;
      const first = list[0],
        instanced = new T.InstancedMesh(
          first.geometry,
          first.material,
          list.length,
        );
      instanced.castShadow = first.castShadow;
      instanced.receiveShadow = true;
      list.forEach((m, i) => {
        instanced.setMatrixAt(
          i,
          new T.Matrix4().multiplyMatrices(inverse, m.matrixWorld),
        );
        m.removeFromParent();
      });
      p.add(instanced);
    }
  }
  return { box, ball, cyl, rod, tube, batch, mesh };
}
export type Kit = ReturnType<typeof toolkit>;
