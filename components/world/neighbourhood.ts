import {
  type Kit,
  type Parent,
  ink,
  cream,
  red,
  group,
  gold,
  cyan,
} from "./kit";
export function neighbourhood(stage: Parent, k: Kit, index: number) {
  const { box, ball, cyl, rod } = k;
  function block(
    x: number,
    z: number,
    floors: number,
    w: number,
    color: number,
    angle: number,
  ) {
    const p = group(stage, x, 0, z);
    p.rotation.y = angle;
    const h = floors * 0.82 + 0.25;
    box(p, color, 0, h / 2, 0, w, h, 1.6, 0.07);
    for (let f = 0; f < floors; f++) {
      const y = 0.56 + f * 0.82;
      for (let j = 0; j < 3; j++) {
        const dx = (j - 1) * w * 0.302;
        box(p, ink, dx, y, 0.812, 0.41, 0.51, 0.045);
        box(
          p,
          (j + f + index) % 3 === 2 ? 0x476379 : -0xffcc76,
          dx,
          y,
          0.842,
          0.333,
          0.429,
          0.025,
        );
        box(p, 0x6a392c, dx, y, 0.866, 0.022, 0.429, 0.02);
        if (f > 0 && j !== 1) {
          box(p, cream, dx, y - 0.224, 1, 0.61, 0.07, 0.4);
          box(p, ink, dx, y - 0.016, 1.18, 0.61, 0.034, 0.033);
          for (let n = -2; n <= 2; n++)
            box(p, ink, dx + n * 0.13, y - 0.12, 1.18, 0.015, 0.2, 0.022);
        }
      }
      for (const s of [-1, 1])
        for (const n of [-1, 1])
          box(
            p,
            (n + f) % 2 ? 0x344755 : -0xffb95e,
            s * (w / 2 + 0.012),
            y,
            n * 0.316,
            0.035,
            0.43,
            0.32,
          );
      box(p, cream, 0, y + 0.35, 0, w + 0.12, 0.074, 1.74);
    }
    box(p, 0xac543a, 0, h, 0, w + 0.22, 0.16, 1.84, 0.04);
    if (index === 0) {
      cyl(p, ink, 0.42, h + 0.315, 0, 0.31, 0.58);
      for (let u = 0; u < 3; u++)
        cyl(p, 0x444758, 0.42, h + 0.14 + u * 0.19, 0, 0.32, 0.024);
      rod(p, ink, [-0.61, h, 0], [-0.61, h + 0.97, 0], 0.018);
      rod(p, ink, [-0.98, h + 0.82, 0], [-0.25, h + 0.82, 0], 0.019);
    } else {
      box(p, 0xd18b5b, 0, h + 0.1, 0, w + 0.05, 0.17, 1.74);
    }
  }
  block(
    -1.32,
    -1.72,
    index === 0 ? 4 : 3,
    2.61,
    index === 0 ? 0xe2824e : 0xc5855f,
    0.22,
  );
  block(
    1.46,
    -1.94,
    index === 0 ? 3 : index === 1 ? 2 : 4,
    2.28,
    index === 3 ? 0x487793 : 0xeab870,
    -0.19,
  );
  if (index === 2 || index === 1) {
    for (let i = 0; i < 4; i++)
      cyl(stage, cream, -2.09 + i * 0.58, 1, -0.39, 0.097, 1.9);
    box(stage, cream, -1.23, 2, -0.43, 2.47, 0.17, 0.66);
    cyl(stage, gold, -1.2, 2.42, -0.38, 0.29, 0.48, 0.41).name='cup';
    cyl(stage, gold, -1.2, 2.17, -0.38, 0.067, 0.34);
    box(stage, 0x386e52, -1.69, 0.027, 1.06, 2.38, 0.045, 1.54);
    for (const s of [-1, 1])
      box(stage, cream, -1.69, 0.06, 1.06 + s * 0.71, 2.22, 0.028, 0.026);
  }
  if (index === 1) {
    const goal = group(stage, 1.86, 0, 0.14);
    for (const side of [-1, 1])
      rod(goal, cream, [side, 0, 0], [side, 1.24, 0], 0.059);
    rod(goal, cream, [-1, 1.24, 0], [1, 1.24, 0], 0.059);
    for (let j = 0; j < 11; j++)
      rod(
        goal,
        cream,
        [-1 + j * 0.2, 0.03, -0.36],
        [-1 + j * 0.2, 1.24, 0],
        0.009,
      );
    for (let j = 0; j < 6; j++)
      rod(
        goal,
        cream,
        [-1, 0.03 + j * 0.2, -0.36 + j * 0.06],
        [1, 0.03 + j * 0.2, -0.36 + j * 0.06],
        0.009,
      );
  }
  if (index === 2) {
    const theatre = group(stage, 1.74, 0, 0.08);
    cyl(theatre, 0x942330, 0, 0.12, 0, 1.04, 0.24);
    box(theatre, ink, 0, 1.07, -0.45, 2.17, 1.81, 0.12, 0.06);
    for (let j = 0; j < 7; j++)
      box(
        theatre,
        -red,
        (j - 3) * 0.255,
        1,
        -0.36,
        0.155,
        1.2 - Math.abs(j - 3) * 0.27,
        0.07,
      ).name='meter';
    box(theatre, 0x965630, 0, 0.62, 0.1, 0.47, 0.79, 0.34);
    rod(theatre, ink, [0, 1, 0.1], [0, 1.22, 0.23], 0.022);
    ball(theatre, ink, 0, 1.22, 0.23, 0.05);
  }
  if (index === 3) {
    box(stage, 0x916040, 1.75, 0.5, 0.4, 2, 0.14, 0.8);
    for (const x of [1, 2.5]) box(stage, ink, x, 0.25, 0.4, 0.1, 0.5, 0.5);
    box(stage, ink, 1.7, 1.14, 0.4, 1.74, 1.1, 0.17, 0.07);
    for (let j = 0; j < 4; j++)
      box(
        stage,
        -cyan,
        1.2 + j * 0.32,
        0.73 + j * 0.091,
        0.51,
        0.19,
        0.18 + j * 0.18,
        0.04,
      );
  }
  if (index === 0) {
    const train = group(stage, 0, 0.83, -3.43);
    train.rotation.y = -0.14;
    box(train, 0x5d4c4c, 0, -0.4, 0, 8.1, 0.25, 0.88);
    for (let i = -3; i <= 3; i += 2)
      box(train, 0x68504c, i, -0.92, 0, 0.33, 1, 0.48);
    for (const x of [-2.75, -0.9, 0.95, 2.8]) {
      box(train, cream, x, 0.01, 0, 1.78, 0.73, 0.61, 0.125);
      box(train, red, x, -0.134, 0.308, 1.74, 0.134, 0.016);
      for (let j = 0; j < 5; j++)
        box(
          train,
          -0xffcf74,
          x - 0.65 + j * 0.325,
          0.099,
          0.317,
          0.208,
          0.203,
          0.03,
        );
    }
    for (const s of [-1, 1]) {
      rod(
        stage,
        0x873628,
        [2.11, 0.05, 0.24 + s * 0.5],
        [2.11, 1.74, 0.24],
        0.045,
      );
      rod(
        stage,
        0x873628,
        [3.31, 0.05, 0.24 + s * 0.5],
        [3.31, 1.74, 0.24],
        0.045,
      );
      rod(
        stage,
        ink,
        [2.7 + s * 0.253, 0.47, 0.24],
        [2.7 + s * 0.253, 1.74, 0.24],
        0.017,
      );
    }
    rod(stage, red, [2, 1.74, 0.24], [3.42, 1.74, 0.24], 0.058);
    box(stage, gold, 2.7, 0.47, 0.24, 0.59, 0.088, 0.33);
  }
  for (let i = 0; i < 10; i++) {
    const u = i / 9;
    ball(
      stage,
      -0xffd482,
      -2.8 + 5.55 * u,
      2.66 - 0.55 * Math.sin(u * Math.PI),
      -0.17,
      0.047,
    );
    if (i)
      rod(
        stage,
        ink,
        [-2.8 + 5.55 * u, 2.66 - 0.55 * Math.sin(u * Math.PI), -0.17],
        [
          -2.8 + 5.55 * (u - 1 / 9),
          2.66 - 0.55 * Math.sin((u - 1 / 9) * Math.PI),
          -0.17,
        ],
        0.011,
      );
  }
}
