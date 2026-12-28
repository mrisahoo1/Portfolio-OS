import {
  group,
  ink,
  red,
  gold,
  cyan,
  cream,
  type Parent,
  type Kit,
} from "./kit";

const porcelain = 0xd5e4ed,
  navy = 0x334460,
  indigo = 0x49589c,
  teal = 0x137778;
const wood = 0xb56339,
  darkWood = 0x60353c,
  mint = 0x74c5a3;

function terminal(p: Parent, k: Kit, accent: number) {
  k.box(p, ink, 0, 0.07, 0, 0.75, 0.13, 0.45, 0.05);
  k.box(p, navy, 0, 0.3, 0, 0.14, 0.45, 0.15);
  k.box(p, ink, 0, 0.7, 0, 1.4, 0.85, 0.12, 0.05);
  k.box(p, navy, 0, 0.7, 0.065, 1.28, 0.74, 0.018);
  for (let i = 0; i < 4; i++) {
    const width = [0.86, 0.53, 0.7, 0.38][i];
    k.box(
      p,
      i === 0 ? -accent : porcelain,
      -0.54 + width / 2,
      0.93 - i * 0.15,
      0.085,
      width,
      0.055,
      0.01,
    );
  }
}

function bookcase(p: Parent, k: Kit) {
  const colors = [red, cream, indigo, mint, gold, teal];
  k.box(p, darkWood, 0, 1.36, -0.16, 1.65, 2.72, 0.24);
  for (const x of [-0.8, 0.8]) k.box(p, wood, x, 1.36, 0, 0.1, 2.72, 0.52);
  for (let row = 0; row <= 4; row++) {
    k.box(p, wood, 0, row * 0.63 + 0.12, 0, 1.8, 0.09, 0.57);
    if (row === 4) break;
    for (let j = 0; j < 8; j++) {
      const height = 0.32 + 0.055 * ((j + row * 3) % 5);
      k.box(
        p,
        colors[(row * 3 + j) % 6],
        -0.64 + j * 0.18,
        row * 0.63 + 0.16 + height / 2,
        0.12,
        0.16,
        height,
        0.31,
      );
    }
  }
}

function knowledge(p: Parent, k: Kit) {
  for (const side of [-1, 1]) {
    const shelf = group(p, side * 2.45, 0, -1.5);
    shelf.rotation.y = -side * 0.52;
    bookcase(shelf, k);
  }
  k.cyl(p, navy, 0, 0.25, -0.84, 1.48, 0.5, 1.35);
  k.cyl(p, -cyan, 0, 0.54, -0.84, 1.32, 0.055);
  k.cyl(p, ink, 0, 0.61, -0.84, 1.36, 0.1);
  const nodes = [
    [0, 2, -0.8],
    [-1.27, 2.84, -0.45],
    [0.7, 3.42, -1.4],
    [1.53, 2.3, -0.48],
    [-1, 1.17, -1.44],
    [0.7, 1.1, -0.26],
    [0.2, 2.9, 0.1],
  ];
  for (const [a, b] of [
    [0, 1],
    [0, 2],
    [0, 3],
    [0, 4],
    [0, 5],
    [0, 6],
    [1, 2],
    [2, 3],
    [3, 5],
    [6, 1],
    [6, 3],
    [5, 4],
  ])
    k.rod(p, -cyan, nodes[a], nodes[b], 0.019);
  nodes.forEach(([x, y, z], i) => {
    k.ball(
      p,
      i === 0 ? red : i % 2 ? gold : teal,
      x,
      y,
      z,
      i === 0 ? 0.44 : 0.23,
    );
    k.ball(p, -cream, x + 0.055, y + 0.08, z + (i === 0 ? 0.4 : 0.2), 0.04);
  });
  const desk = group(p, -2.27, 0, 0.98);
  desk.rotation.y = 0.45;
  k.box(desk, wood, 0, 0.46, 0, 1.7, 0.91, 0.9, 0.07);
  terminal(group(desk, 0.15, 0.91, -0.1), k, cyan);
  for (let i = 0; i < 3; i++)
    k.box(
      desk,
      cream,
      -0.45,
      0.95 + 0.06 * i,
      0.19,
      0.55,
      0.055,
      0.36,
    ).rotation.y = i * 0.15;
}

function finance(p: Parent, k: Kit) {
  const wall = group(p, -0.25, 0, -1.78);
  k.box(wall, teal, 0, 1.65, 0, 5.2, 3.3, 0.5, 0.16);
  k.box(wall, ink, 0, 1.75, 0.27, 4.83, 2.74, 0.14, 0.08);
  for (let j = 0; j < 5; j++)
    k.box(wall, navy, 0, 0.65 + j * 0.52, 0.36, 4.5, 0.018, 0.02);
  const line: number[][] = [];
  [0.61, 1.18, 0.82, 1.6, 1.15, 1.93].forEach((height, i) => {
    const x = -1.9 + i * 0.76;
    k.box(
      wall,
      i === 4 ? red : mint,
      x,
      0.63 + height / 2,
      0.42,
      0.47,
      height,
      0.12,
    );
    const node = [x, 0.9 + height, 0.55];
    if (i) k.rod(wall, -gold, line[i - 1], node, 0.035);
    line.push(node);
    k.ball(wall, -cream, x, 0.9 + height, 0.55, 0.075);
  });
  for (const [x, z, count] of [
    [-2.65, 0.15, 8],
    [-1.85, 0.68, 4],
    [2.42, 0.65, 6],
    [3, -0.2, 11],
  ]) {
    for (let i = 0; i < count; i++)
      k.cyl(p, i % 2 ? gold : 0xd68424, x, 0.075 + i * 0.15, z, 0.44, 0.15);
    k.cyl(p, cream, x, count * 0.15 + 0.02, z, 0.3, 0.03);
  }
  const panel = group(p, 0, 0, -0.16);
  k.box(panel, navy, 0, 0.5, 0, 2.7, 0.99, 0.94, 0.1);
  for (let i = 0; i < 4; i++) {
    k.box(panel, ink, -0.9 + i * 0.6, 1.01, 0, 0.11, 0.032, 0.7);
    k.box(
      panel,
      [red, cyan, gold, mint][i],
      -0.9 + i * 0.6,
      1.07,
      [-0.2, 0.18, 0.01, 0.27][i],
      0.31,
      0.1,
      0.17,
      0.03,
    );
  }
}

function cloud(p: Parent, k: Kit) {
  // Three independent data streams terminate at the cloud above the gateway.
  for (const side of [-1, 1]) {
    const rack = group(p, side * 2.53, 0, -1.15);
    rack.rotation.y = -side * 0.35;
    k.box(rack, porcelain, 0, 1.54, 0, 1.48, 3.08, 1.35, 0.1);
    k.box(rack, navy, 0, 1.55, 0.67, 1.34, 2.9, 0.08);
    for (let i = 0; i < 7; i++) {
      k.box(rack, ink, 0, 0.36 + i * 0.4, 0.76, 1.18, 0.31, 0.11);
      k.box(rack, teal, -0.21, 0.36 + i * 0.4, 0.82, 0.65, 0.1, 0.02);
      k.box(
        rack,
        i % 3 ? -cyan : -gold,
        0.43,
        0.36 + i * 0.4,
        0.82,
        0.15,
        0.09,
        0.02,
      );
    }
    for (let j = 0; j < 3; j++) {
      const y = 0.7 + j * 0.42,
        z = -1.23 + j * 0.3;
      k.tube(
        p,
        [-cyan, -gold, -red][j],
        [
          [side * 2.3, y, z],
          [side * 1.4, y, z],
          [side * (1 - j * 0.22), 2, z],
          [side * (1 - j * 0.22), 3, z],
        ],
        0.03,
      );
    }
    const monitor = group(p, side * 2.18, 0, 0.95);
    monitor.rotation.y = -side * 0.5;
    k.box(monitor, navy, 0, 0.4, 0, 1.8, 0.8, 0.96, 0.08);
    terminal(group(monitor, 0, 0.8, 0), k, side === 1 ? red : cyan);
  }
  k.box(p, porcelain, 0, 2.93, -1.18, 2.52, 0.69, 1.1, 0.29);
  for (const [x, y, r] of [
    [-1, 3.13, 0.54],
    [-0.29, 3.29, 0.7],
    [0.4, 3.25, 0.55],
    [1, 3.06, 0.43],
  ]) {
    k.ball(p, porcelain, x, y, -1.17, r);
  }
  k.cyl(p, ink, 0, 0.17, -0.06, 0.94, 0.34);
  k.cyl(p, -cyan, 0, 0.36, -0.06, 0.76, 0.04);
  k.box(p, porcelain, 0, 0.91, -0.06, 0.92, 0.82, 0.78, 0.2);
  k.box(p, porcelain, 0, 1.69, -0.04, 1.39, 0.95, 0.91, 0.29);
  k.box(p, ink, 0, 1.72, 0.385, 1.08, 0.59, 0.18, 0.08);
  for (const s of [-1, 1]) {
    k.box(p, -cyan, s * 0.24, 1.74, 0.48, 0.09, 0.23, 0.02);
    k.ball(p, red, s * 0.62, 1.04, 0.04, 0.16, 0.3, 0.17);
  }
  k.rod(p, ink, [0, 2, 0], [0, 2.36, 0], 0.04);
  k.ball(p, -gold, 0, 2.36, 0, 0.1);
}

function library(p: Parent, k: Kit) {
  for (const x of [-1.68, 0, 1.68]) {
    const shelf = group(p, x, 0, -2.6 + Math.abs(x) * 0.16);
    shelf.rotation.y = -x * 0.18;
    bookcase(shelf, k);
  }
  for (const [x, z, c] of [
    [-2.48, 0.46, gold],
    [0, -0.58, cyan],
    [2.48, 0.46, red],
  ]) {
    k.cyl(p, darkWood, x, 0.57, z, 0.79, 1.14, 0.69);
    k.cyl(p, -c, x, 1.14, z, 0.78, 0.054);
    k.cyl(p, cream, x, 1.22, z, 0.86, 0.12);
  }
  // Open folio and reading lamp.
  for (const s of [-1, 1]) {
    k.box(p, teal, -2.48 + s * 0.31, 1.43, 0.46, 0.65, 0.12, 0.84).rotation.z =
      s * 0.25;
    k.box(p, cream, -2.48 + s * 0.31, 1.5, 0.46, 0.57, 0.08, 0.79).rotation.z =
      s * 0.25;
    for (let i = 0; i < 4; i++)
      k.box(
        p,
        wood,
        -2.48 + s * 0.31,
        1.546,
        0.26 + i * 0.13,
        0.41,
        0.01,
        0.025,
      ).rotation.z = s * 0.25;
  }
  k.tube(
    p,
    gold,
    [
      [-3, 1.29, 0.2],
      [-3, 2.26, 0.2],
      [-2.72, 2.55, 0.2],
      [-2.43, 2.45, 0.2],
    ],
    0.04,
  );
  k.cyl(p, teal, -2.43, 2.35, 0.2, 0.4, 0.25, 0.19);
  k.ball(p, -cream, -2.43, 2.21, 0.2, 0.13);
  // The two cups are deliberately staggered to create occlusion.
  k.box(p, indigo, 0, 1.34, -0.58, 1.29, 0.12, 0.94, 0.04);
  for (const s of [-1, 1]) {
    const x = 0.29 * s,
      z = -0.58 + s * 0.19;
    k.cyl(p, porcelain, x, 1.67, z, 0.2, 0.54, 0.23);
    k.cyl(p, darkWood, x, 1.946, z, 0.185, 0.018);
    k.tube(
      p,
      porcelain,
      [
        [x + s * 0.19, 1.8, z],
        [x + s * 0.36, 1.7, z],
        [x + s * 0.19, 1.54, z],
      ],
      0.04,
    );
  }
  k.box(p, wood, 2.48, 1.52, 0.46, 1.17, 0.48, 0.78);
  for (let i = 0; i < 6; i++)
    k.ball(
      p,
      i % 2 ? red : gold,
      2.15 + (i % 3) * 0.33,
      1.82,
      0.3 + Math.floor(i / 3) * 0.32,
      0.16,
    );
  for (const x of [2.02, 2.94]) k.cyl(p, wood, x, 2, 0.28, 0.04, 1.3);
  for (let i = 0; i < 6; i++)
    k.box(
      p,
      i % 2 ? cream : red,
      1.98 + i * 0.2,
      2.53,
      0.42,
      0.2,
      0.13,
      1,
    ).rotation.x = 0.23;
}

function shopper(p: Parent, k: Kit, x: number, z: number, color: number) {
  k.cyl(p, color, x, 0.56, z, 0.25, 0.62, 0.2);
  k.ball(p, 0xbb744e, x, 1, z, 0.22, 0.26, 0.22);
  k.ball(p, 0x302435, x, 1.15, z - 0.04, 0.24, 0.16, 0.23);
  for (const s of [-1, 1]) {
    k.cyl(p, ink, x + 0.12 * s, 0.18, z, 0.085, 0.36);
    k.ball(p, 0xbb744e, x + 0.25 * s, 0.52, z + 0.08, 0.071, 0.21, 0.09);
    k.ball(p, ink, x + 0.083 * s, 1.01, z + 0.205, 0.026, 0.038, 0.02);
  }
}

function bazaar(p: Parent, k: Kit) {
  for (const side of [-1, 1]) {
    const stall = group(p, side * 1.52, 0, -1.27);
    stall.rotation.y = -side * 0.29;
    k.box(stall, wood, 0, 0.44, 0.47, 2.45, 0.88, 0.96);
    for (const x of [-1.12, 1.12]) {
      k.cyl(stall, darkWood, x, 1.36, -0.6, 0.073, 2.72);
      k.rod(stall, wood, [x, 1.94, -0.6], [x, 2.42, 0.65], 0.05);
    }
    for (let i = 0; i < 10; i++) {
      const color = i % 2 ? cream : side === 1 ? teal : red;
      k.box(
        stall,
        color,
        -1.26 + i * 0.28,
        2.62,
        0.12,
        0.28,
        0.15,
        2.09,
      ).rotation.x = 0.18;
      k.cyl(stall, color, -1.26 + i * 0.28, 2.33, 1.12, 0.14, 0.17).rotation.x =
        Math.PI / 2;
    }
    for (let row = 0; row < 3; row++)
      for (let j = 0; j < 8; j++) {
        const color = [red, gold, 0x88b139][Math.floor(j / 3)];
        k.ball(
          stall,
          color,
          -0.99 + j * 0.28,
          1.13 - row * 0.07,
          0.18 + row * 0.28,
          0.146,
          0.16,
          0.14,
          true,
        );
      }
    for (const x of [-1.14, -0.29, 0.55, 1.14])
      k.box(stall, darkWood, x, 1, 0.49, 0.044, 0.24, 0.91);
    k.box(stall, darkWood, 0, 0.92, 0.95, 2.4, 0.14, 0.065);
    const vendor = group(stall, 0, 0, -0.39);
    vendor.scale.set(1.22, 1.48, 1.22);
    shopper(vendor, k, 0, 0, side === 1 ? gold : teal);
    const customer = group(p, side * 1.56, 0.08, 0.81);
    customer.rotation.y = Math.PI - side * 0.22;
    shopper(customer, k, 0, 0, side === 1 ? indigo : red);
  }
  const scale = group(p, 2.79, 0, 1.33);
  k.box(scale, wood, 0, 0.38, 0, 0.95, 0.76, 0.7);
  k.cyl(scale, navy, 0, 0.83, 0, 0.36, 0.14);
  k.cyl(scale, porcelain, 0, 1, 0, 0.17, 0.22, 0.44);
  k.ball(scale, gold, 0, 1.15, 0, 0.16);
  for (let i = 0; i < 12; i++) {
    const t = i * 0.145;
    k.box(
      p,
      -gold,
      -3.45 * Math.cos(t),
      0.031,
      2.97 * Math.sin(t),
      0.085,
      0.042,
      0.24,
    ).rotation.y = t;
  }
}

function observatory(p: Parent, k: Kit) {
  const dome = group(p, -1.35, 0, -1.53);
  k.cyl(dome, porcelain, 0, 0.97, 0, 1.65, 1.94);
  k.cyl(dome, navy, 0, 1.98, 0, 1.75, 0.18);
  k.cyl(dome, -gold, 0, 2.1, 0, 1.69, 0.065);
  k.ball(dome, indigo, 0, 2.04, 0, 1.66, 1.61, 1.66);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    const w = group(dome, Math.sin(a) * 1.64, 1, Math.cos(a) * 1.64);
    w.rotation.y = a;
    k.box(w, ink, 0, 0, 0, 0.45, 0.82, 0.074);
    k.box(w, -cream, 0, 0, 0.04, 0.33, 0.65, 0.02);
  }
  k.rod(dome, ink, [0.59, 2.49, 1], [1.52, 3.38, 2.13], 0.39);
  k.rod(dome, cream, [1.35, 3.22, 1.94], [1.55, 3.41, 2.17], 0.47);
  k.rod(dome, -cyan, [1.55, 3.41, 2.17], [1.56, 3.42, 2.18], 0.36);
  const scope = group(p, 1.78, 0, 0.3);
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3;
    k.rod(
      scope,
      wood,
      [0.82 * Math.cos(a), 0.03, 0.82 * Math.sin(a)],
      [0, 1.55, 0],
      0.085,
    );
  }
  k.ball(scope, navy, 0, 1.54, 0, 0.23);
  k.rod(scope, ink, [-0.62, 1.42, 0.31], [1.44, 2.5, -0.72], 0.1);
  k.rod(scope, red, [-0.33, 1.57, 0.17], [1.3, 2.43, -0.65], 0.24);
  k.rod(scope, gold, [1.12, 2.34, -0.56], [1.45, 2.51, -0.73], 0.31);
  const points = [
    [0.01, 2.79, -2.92],
    [0.91, 3.42, -2.74],
    [1.85, 3.05, -2.57],
    [2.46, 3.81, -2.22],
    [3.12, 3.45, -1.5],
  ];
  points.forEach(([x, y, z], i) => {
    k.ball(p, -cream, x, y, z, 0.09);
    if (i) k.rod(p, -gold, points[i - 1], points[i], 0.014);
  });
}

export function later(p: Parent, k: Kit, id: string) {
  if (id === "latent") knowledge(p, k);
  if (id === "snapwork") finance(p, k);
  if (id === "momentum") cloud(p, k);
  if (id === "research") library(p, k);
  if (id === "projects") bazaar(p, k);
  if (id === "future") observatory(p, k);
}
