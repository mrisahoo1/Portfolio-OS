import { cream, cyan, gold, group, ink, red, type Kit, type Parent } from "./kit";

const steel = 0x667b90;
const porcelain = 0xf3e8d4;
const teal = 0x15767c;
const orange = 0xee6422;
const dark = 0x101724;
const timber = 0x935335;

function terminal(p: Parent, k: Kit, x: number, z: number) {
  const desk = group(p, x, 0, z);
  desk.rotation.y = x > 0 ? -.44 : .44;
  k.box(desk, steel, 0, .45, 0, .78, .9, .54);
  k.box(desk, ink, 0, .99, 0, 1.28, .23, .78, .05);
  k.box(desk, dark, 0, 1.45, -.17, 1.15, .76, .12, .05);
  k.box(desk, teal, 0, 1.46, -.1, 1.04, .64, .04);
  for (let i = 0; i < 4; i++) {
    k.box(desk, -cyan, -.36 + .09 * i, 1.34, -.07, .046, .13 + .06 * i, .02);
    k.box(desk, -cream, .17, 1.62 - .11 * i, -.07, i % 2 ? .31 : .43, .04, .02);
  }
  k.box(desk, porcelain, 0, 1.12, .19, .78, .05, .24);
  k.box(desk, -cyan, 0, .81, .28, .53, .06, .04);
}

function manual(p: Parent, k: Kit, x: number, y: number, z: number) {
  const book = group(p, x, y, z);
  book.rotation.x = .24;
  for (const side of [-1, 1]) {
    const page = group(book);if(side===1)page.name='page';
    page.rotation.z = side * .24;
    k.box(page, red, .44 * side, 0, 0, .88, .07, 1.1);
    k.box(page, porcelain, .43 * side, .11, 0, .82, .18, 1);
    for (let j = 0; j < 5; j++) {
      k.box(page, j ? steel : teal, .43 * side, .205, -.32 + .15 * j, j % 2 ? .48 : .61, .014, .043);
    }
  }
}

function factory(p: Parent, k: Kit) {
  // Two hard-hat technicians face the manual and the assistant console.
  for (const side of [-1, 1]) {
    const engineer = group(p, side * 1.73, 0, 2.26);
    engineer.rotation.y = side * 2.5;
    for (const leg of [-1, 1]) {
      k.cyl(engineer, ink, leg * .11, .29, 0, .09, .48, .09, 8);
      k.box(engineer, dark, leg * .11, .07, .04, .18, .14, .28);
      k.rod(engineer, teal, [leg * .22, .93, 0], [leg * .16, .77, .3], .085);
      k.ball(engineer, timber, leg * .16, .77, .3, .08);
    }
    k.box(engineer, teal, 0, .74, 0, .43, .57, .29, .08);
    k.box(engineer, gold, 0, .8, 0, .439, .08, .305);
    k.ball(engineer, side === 1 ? timber : 0xd49767, 0, 1.21, 0, .221, .26, .22);
    k.ball(engineer, gold, 0, 1.38, 0, .26, .19, .26);
    k.cyl(engineer, gold, 0, 1.34, .03, .29, .046);
  }
  // Overhead gantry, cross-braces and an inspection lamp.
  for (const x of [-2.6, 2.6]) {
    k.box(p, steel, x, 1.78, -2.1, .26, 3.56, .35);
    k.rod(p, steel, [x, 2.56, -2.1], [x * .63, 3.5, -2.1], .11);
    k.box(p, gold, x, .61, -2.1, .32, 1.22, .43);
  }
  k.box(p, steel, 0, 3.55, -2.1, 5.95, .39, .46);
  k.box(p, -cream, 0, 3.32, -2.1, 3.29, .11, .32);
  k.box(p, ink, 0, .25, -.64, 6.76, .5, 1.73, .07);
  for (let i = -12; i <= 12; i++) {
    k.cyl(p, steel, i * .26, .52, -.64, .107, 1.7, .107, 12).rotation.x = Math.PI / 2;
    k.box(p, gold, i * .26, .32, .24, .11, .25, .02).rotation.z = -.49;
  }

  // Two opposing manipulators frame the car roof.
  for (const side of [-1, 1]) {
    const arm = group(p, 0, 0, side < 0 ? -1.2 : 0);
    if (side < 0) arm.rotation.y = Math.PI;
    k.cyl(arm, dark, 2.62, .76, -.6, .46, .28);
    k.cyl(arm, orange, 2.62, 1.04, -.6, .37, .4, .24);
    const pivot=group(arm,2.62,1.25,-.6);pivot.name='robot';const link=group(pivot,-2.62,-1.25,.6);
    const joints = [[2.62, 1.25, -.6], [2.98, 2.65, -.6], [1.31, 2.38, -.6], [.96, 1.99, -.6]];
    joints.forEach(([x, y, z], i) => {
      const r = i > 1 ? .19 : .27;
      if (i) k.rod(link, orange, joints[i - 1], joints[i], r * .74);
      k.cyl(link, ink, x, y, z, r, .47).rotation.x = Math.PI / 2;
      k.cyl(link, gold, x, y, z + .25, r * .66, .04).rotation.x = Math.PI / 2;
    });
    k.rod(link, dark, [.96, 1.99, -.6], [.80, 1.82, -.6], .07);
    k.tube(link, ink, [[2.59, 1, -.84], [3.28, 2.66, -.84], [2.25, 2.94, -.84], [1.31, 2.38, -.84]], .044);
  }
  const car = group(p, 0, .62, -.64);
  k.box(car, red, 0, .51, 0, 3.08, .62, 1.36, .2);
  k.box(car, ink, -.12, .91, 0, 1.84, .66, 1.17, .22);
  k.box(car, red, -.12, 1.22, 0, 1.47, .14, 1.14, .07);
  k.box(car, red, -.17, .94, .59, .09, .49, .05);
  for (const x of [-1, 1]) {
    for (const z of [-.65, .65]) {
      k.cyl(car, dark, x, .34, z, .34, .24).rotation.x = Math.PI / 2;
      k.cyl(car, steel, x, .34, z, .19, .26).rotation.x = Math.PI / 2;
    }
    k.box(car, -cream, 1.53, .57, x * .4, .05, .14, .29);
  }
  terminal(p, k, 2.5, 1.3);
  k.box(p, steel, -2.32, .48, 1.32, 1.64, .96, .98);
  manual(p, k, -2.32, 1.02, 1.32);
}

function library(p: Parent, k: Kit) {
  const palette = [timber, red, cream, teal, steel, gold, ink];
  for (let s = -2; s <= 2; s++) {
    const angle = s * .52;
    const shelf = group(p, 3.26 * Math.sin(angle), 0, -3.26 * Math.cos(angle));
    shelf.rotation.y = -angle;
    k.box(shelf, ink, 0, 1.48, 0, 1.64, 2.96, .42);
    for (let j = 0; j < 4; j++) {
      k.box(shelf, timber, 0, .14 + .7 * j, .19, 1.64, .09, .39);
      for (let i = 0; i < 8; i++) {
        const index = i + 2 * j + 3 * (s + 2);
        const h = .4 + .06 * (index % 4);
        k.box(shelf, palette[index % palette.length], -.65 + .185 * i, .19 + .7 * j + h / 2, .24, .16, h, .29);
      }
    }
    k.box(shelf, -gold, 0, 2.94, .27, 1.55, .055, .16);
  }
  k.cyl(p, ink, 0, .45, -.47, .73, .9, .54);
  k.cyl(p, -cyan, 0, .92, -.47, .87, .05);
  k.cyl(p, timber, 0, .99, -.47, 1.05, .1);
  manual(p, k, 0, 1.1, -.47);
  for (let i = -3; i <= 3; i++) {
    const x = i * .62;
    const y = 2 + .65 * Math.cos(i * .91) + .16 * (i % 2);
    const z = -1.58 + i * i * .13;
    const sheet = group(p, x, y, z);
    sheet.rotation.set(-.18, -.17 * i, -.13 * i);
    k.box(sheet, i ? porcelain : -cream, 0, 0, 0, .53, .75, .044);
    for (let line = 0; line < 4; line++) {
      k.box(sheet, line ? steel : red, 0, .23 - .13 * line, .025, line % 2 ? .28 : .39, .045, .018);
    }
    k.rod(p, -cyan, [0, 1.19, -.57], [x, y, z - .1], .012);
  }
  terminal(p, k, 2.54, 1.27);
}

function studio(p: Parent, k: Kit) {
  k.cyl(p, timber, 0, .12, -.97, 2.25, .24);
  k.box(p, ink, 0, 1.87, -2.15, 4.76, 3.21, .28, .12);
  k.box(p, teal, 0, 1.92, -1.98, 4.4, 2.77, .1);
  k.box(p, -red, 0, .62, -1.89, 4.12, .06, .04);
  // A waveform with a large play symbol marks the recording studio.
  for (let i = -10; i <= 10; i++) {
    if (Math.abs(i) < 4) continue;
    k.box(p, -cyan, .19 * i, 1.98, -1.91, .08, .24 + Math.abs(Math.sin(i * 1.9)), .05).name='meter';
  }
  k.cyl(p, red, 0, 1.98, -1.88, .72, .11).rotation.x = Math.PI / 2;
  k.cyl(p, -porcelain, .08, 1.98, -1.8, .39, .05, .39, 3).rotation.set(Math.PI / 2, Math.PI / 2, 0);
  for (const x of [-2.93, 2.93]) {
    const light = group(p, x, 0, -.94);
    light.rotation.y = x > 0 ? -.92 : .92;
    k.cyl(light, ink, 0, 1.43, 0, .055, 2.86);
    k.cyl(light, ink, 0, .07, 0, .42, .14);
    const head = group(light, 0, 2.89, 0);
    head.rotation.x = .33;
    k.box(head, ink, 0, 0, 0, .84, 1.09, .41, .05);
    k.box(head, -cream, 0, 0, .22, .73, .98, .05);
  }
  const camera = group(p, 2.82, 0, 1.79);
  camera.rotation.y = -1.85;
  for (let i = 0; i < 3; i++) {
    const angle = i * Math.PI * 2 / 3;
    k.rod(camera, ink, [.6 * Math.cos(angle), 0, .6 * Math.sin(angle)], [0, 1.39, 0], .049);
  }
  k.box(camera, ink, 0, 1.6, 0, .64, .52, .77, .08);
  k.cyl(camera, dark, 0, 1.61, .5, .23, .41).rotation.x = Math.PI / 2;
  k.ball(camera, -red, .3, 1.74, .32, .062);
  k.cyl(p, dark, -.78, .29, .82, .34, .08);
  k.cyl(p, dark, -.78, .95, .82, .04, 1.34);
  k.rod(p, steel, [-.78, 1.62, .82], [-.5, 1.46, 1.39], .046);
  k.ball(p, ink, -.5, 1.46, 1.39, .13, .14, .18);
  for (let i = 0; i < 5; i++) {
    const award = group(p, -3.01 + i * .41, 0, .44 + i * .44);
    k.cyl(award, ink, 0, .37, 0, .29, .74);
    k.cyl(award, gold, 0, 1, 0, .052, .5);
    k.cyl(award, gold, 0, 1.29, 0, .067, .31, .24, 10);
    k.cyl(award, -cream, 0, 1.46, 0, .24, .035);
  }
}

export function volkswagen(p: Parent, k: Kit, id: string) {
  if (id === "volkswagen") factory(p, k);
  if (id === "library") library(p, k);
  if (id === "leadership") studio(p, k);
}
