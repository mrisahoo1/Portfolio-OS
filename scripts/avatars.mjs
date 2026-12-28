// Generate original articulated, rigid-part characters. Node 26 can load the TS geometry helpers directly.
import * as T from "three";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";
import { writeFile, mkdir } from "node:fs/promises";
import {
  toolkit,
  add,
  ink,
  cream,
  red,
} from "../components/world/kit.ts";
globalThis.FileReader = class {
  async readAsArrayBuffer(blob) {
    this.result = await blob.arrayBuffer();
    this.onloadend();
  }
  async readAsDataURL(blob) {
    this.result =
      "data:" +
      blob.type +
      ";base64," +
      Buffer.from(await blob.arrayBuffer()).toString("base64");
    this.onloadend();
  }
};
const skin = 0xbd6640,
  hair = 0x211b27;
function person(age) {
  const { box, ball, rod } = toolkit();
  const child = age < 2,
    adult = age >= 3;
  const leg = [0.48, 0.65, 0.87, 0.93, 0.95, 0.95][age],
    body = [0.56, 0.62, 0.77, 0.79, 0.82, 0.82][age];
  const shirt = [red, 0xe9e1c8, 0xbd2634, 0x487394, 0x273048, 0x961f36][age];
  const root = new T.Group();
  function joint(p, name, x, y, z) {
    const bone = add(p, new T.Bone(), x, y, z);
    bone.name = name;
    return bone;
  }
  const torso = joint(root, "torso", 0, leg, 0);
  box(torso, shirt, 0, body / 2, 0, 0.68, body + 0.1, 0.44, 0.155);
  if (!age) {
    ball(torso, 0xb51229, 0, body - 0.1, -0.18, 0.42, 0.22, 0.22);
    box(torso, 0xcd2434, 0, 0.16, 0.21, 0.39, 0.17, 0.06, 0.03);
  }
  if (age > 0 && age < 4) {
    box(torso, ink, 0, 0.34, -0.32, 0.72, 0.71, 0.31, 0.12);
  }
  if (age >= 2) box(torso, 0x858ca0, -0.47, 0.1, 0, 0.085, 0.53, 0.62, 0.04);
  for (const s of [-1, 1]) {
    const thigh = joint(root, "leg" + s, s * 0.175, leg, 0);
    box(
      thigh,
      age === 0 ? 0x2c4c71 : ink,
      0,
      -leg / 2,
      0,
      0.275,
      leg,
      0.32,
      0.08,
    );
    box(thigh, cream, 0, -leg + 0.095, 0.06, 0.305, 0.18, 0.47, 0.075);
    box(
      thigh,
      child ? red : 0x33374a,
      0,
      -leg + 0.145,
      0.055,
      0.308,
      0.126,
      0.455,
      0.056,
    );
    const arm = joint(torso, "arm" + s, s * 0.401, body - 0.085, 0);
    box(arm, shirt, 0, -body * 0.33, 0, 0.22, body * 0.93, 0.28, 0.109);
    ball(arm, skin, 0, -body * 0.85, 0.015, 0.112, 0.14, 0.124);
    if (age > 0 && age < 4)
      box(
        torso,
        0x394258,
        0.248 * s,
        body * 0.59,
        0.195,
        0.083,
        body * 0.9,
        0.095,
        0.03,
      );
    if (age >= 2) {
      rod(torso, red, [s * 0.18, body, 0.23], [0, body * 0.53, 0.25], 0.022);
    }
  }
  if (age >= 2) {
    box(
      torso,
      age > 3 ? red : cream,
      0,
      body * 0.43,
      0.26,
      0.18,
      0.2,
      0.035,
      0.014,
    );
    box(torso, ink, 0, body * 0.46, 0.283, 0.115, 0.03, 0.012);
  }
  const head = joint(torso, "head", 0, body + 0.48, 0);
  head.scale.setScalar([1.06, 0.96, 0.84, 0.82, 0.8, 0.8][age]);
  box(head, skin, 0, 0, 0, 1.01, 1, 0.91, 0.37);
  ball(head, hair, 0, 0.24, -0.087, 0.57, 0.438, 0.51);
  if (adult) ball(head, hair, 0, -0.28, 0.035, 0.476, 0.28, 0.424);
  ball(head, skin, 0, -0.16, 0.265, 0.415, 0.255, 0.21);
  for (let i = 0; i < 11; i++) {
    const a = i * 2.4;
    ball(
      head,
      hair,
      Math.cos(a) * 0.389,
      0.423 + 0.087 * Math.sin(i * 4) + Math.cos(a) * 0.074,
      Math.sin(a) * 0.305,
      0.226,
      0.221,
      0.238,
    );
  }
  for (const s of [-1, 1]) {
    ball(head, skin, s * 0.505, -0.068, 0, 0.095, 0.135, 0.083);
    const eye = joint(head, "eye" + s, s * 0.214, -0.032, 0.446);
    ball(eye, 0x281827, 0, 0, 0, 0.058, 0.083, 0.036);
    ball(eye, -0xffffff, 0.014, 0.03, 0.031, 0.016);
    box(
      head,
      hair,
      s * 0.21,
      0.126,
      0.444,
      0.158,
      0.036,
      0.04,
      0.015,
    ).rotation.z = s * -0.09;
    if (age >= 2) {
      add(
        head,
        new T.Mesh(
          new T.TorusGeometry(0.174, 0.018, 6, 24),
          new T.MeshStandardMaterial({ color: ink }),
        ),
        s * 0.214,
        -0.02,
        0.483,
      );
      rod(head, ink, [s * 0.39, 0, 0.476], [s * 0.507, 0.01, 0], 0.015);
    }
  }
  if (age >= 2) rod(head, ink, [-0.06, 0, 0.483], [0.06, 0, 0.483], 0.016);
  ball(head, 0xac4e36, 0, -0.122, 0.474, 0.061, 0.055, 0.041);
  for (const s of [-1, 1])
    rod(head, hair, [0, -0.263, 0.463], [s * 0.103, -0.227, 0.455], 0.014);
  return root;
}
await mkdir("public/models", { recursive: true });
for (let i = 0; i < 6; i++) {
  const glb = await new GLTFExporter().parseAsync(person(i), {
    binary: true,
    trs: true,
  });
  await writeFile("public/models/stage-" + i + ".glb", new Uint8Array(glb));
}
