/*
 * KAI V2.19 — The engraver's plate: the canonical mould (DESIGN_SYSTEM.md) drawn as a copper
 * line engraving. Pure geometry, no media: 2 × 4 square panels, each a low four-sided pyramid
 * divided by both diagonals; in every panel one diagonal half (two adjacent triangles) carries
 * fine parallel lines running parallel to the dividing diagonal; narrow V-grooves; a thin flat
 * rim; KAI on the lower triangle of the second panel from the top in the right column.
 *
 * The bar is modelled in its own units and projected by an axonometric camera (turned on the
 * table, seen from above at an angle), so the drawing reads as an object rather than a
 * diagram. The camera may turn a few degrees while the plate is drawn; every pose shares one
 * frame (`PLATE`), so the drawing never jumps inside its box.
 *
 * V2.20: the plate rests face-on and upright (`REST`), as the bar stands in the photograph, so
 * its KAI emboss is square to the screen and the closing camera can hand it to the KAI lockup.
 */

type P3 = readonly [number, number, number];
type P2 = readonly [number, number];

export type Pose = { turn: number; elevation: number };

export type Engraving = {
  // Outer contour of the slab: the rim's edge and the visible sides.
  contour: string[];
  // Shade lines along the two sides that face the viewer.
  sides: string[];
  // The panels' foot (the grooves between them), one path per panel.
  grooves: string[];
  // The two diagonals of every pyramid, one path per panel.
  ridges: string[];
  // The four facets of every pyramid as filled polygons, each with how much of the lamp it
  // catches (0 to 1), so the drawing reads as a sculpted object. Per panel.
  facets: { d: string; light: number }[][];
  // Fine parallel lines: per panel, one path per line, in cutting order.
  hatch: string[][];
  // The KAI emboss: an affine matrix that lays text on its facet, and the text size.
  emboss: { matrix: string; size: number };
};

export const PANEL = 100;
const GROOVE = 6;
const RIM = 8;
const THICK = 15;
const RISE = 11;
export const LINES = 15;
type Corner = 'tl' | 'tr' | 'br' | 'bl';
// Which half of each panel is lined, by the corner it surrounds (rows top to bottom, then
// columns left to right). The second panel from the top on the right carries KAI on its lower
// triangle, so its lined half is the upper right one, as on the canonical bar.
const LINED: readonly (readonly [Corner, Corner])[] = [
  ['bl', 'tr'],
  ['br', 'tr'],
  ['tl', 'bl'],
  ['tr', 'br'],
];

const W = 2 * PANEL + GROOVE + 2 * RIM;
const H = 4 * PANEL + 3 * GROOVE + 2 * RIM;

// The camera's travel while the plate is drawn (V2.20): from a raking view that shows the
// pyramids' relief, a few degrees off square, to the bar face-on and upright, as it stands in
// the closing photograph. Face-on, the KAI emboss reads square to the screen, so the closing
// lockup can take it over exactly.
export const FROM: Pose = { turn: -11, elevation: 58 };
export const REST: Pose = { turn: 0, elevation: 90 };

// One frame for every pose between FROM and REST, centred on the bar, so the drawing never
// jumps inside its box: the largest extent of the slab over the whole travel.
const extent = (() => {
  let x = 0;
  let y = 0;
  for (let i = 0; i <= 24; i++) {
    const { turn, elevation } = pose(i / 24);
    const tr = (turn * Math.PI) / 180;
    const el = (elevation * Math.PI) / 180;
    const mid = (THICK + RISE / 2) * Math.cos(el);
    for (const [u, v] of [
      [-W / 2, -H / 2],
      [W / 2, -H / 2],
      [W / 2, H / 2],
      [-W / 2, H / 2],
    ] as const) {
      const px = u * Math.cos(tr) - v * Math.sin(tr);
      const py = (u * Math.sin(tr) + v * Math.cos(tr)) * Math.sin(el);
      x = Math.max(x, Math.abs(px));
      for (const z of [0, THICK + RISE]) y = Math.max(y, Math.abs(py - z * Math.cos(el) + mid));
    }
  }
  return { x: Math.ceil(x + 6), y: Math.ceil(y + 6) };
})();
const HALF_W = extent.x;
const HALF_H = extent.y;
export const PLATE = { width: HALF_W * 2, height: HALF_H * 2 } as const;

export function pose(t: number): Pose {
  const k = Math.min(1, Math.max(0, t));
  return {
    turn: FROM.turn + (REST.turn - FROM.turn) * k,
    elevation: FROM.elevation + (REST.elevation - FROM.elevation) * k,
  };
}

export function engraveMould({ turn, elevation }: Pose = REST): Engraving {
  const tr = (turn * Math.PI) / 180;
  const el = (elevation * Math.PI) / 180;
  const cos = Math.cos(tr);
  const sin = Math.sin(tr);
  const se = Math.sin(el);
  const ce = Math.cos(el);
  // Centred on the bar's mid-height, so the frame holds it at every pose.
  const mid = (THICK + RISE / 2) * ce;
  const at = (point: P3): P2 => {
    const u = point[0] - W / 2;
    const v = point[1] - H / 2;
    const x = u * cos - v * sin;
    const y = u * sin + v * cos;
    return [x + HALF_W, y * se - point[2] * ce + mid + HALF_H];
  };
  const fmt = (p: P2) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
  const line = (...points: P3[]) =>
    points.map((point, i) => `${i ? 'L' : 'M'}${fmt(at(point))}`).join('');

  const top = THICK;
  const contour = [
    // The rim's top edge all round, then the foot and edges of the two sides facing us.
    line([0, 0, top], [W, 0, top], [W, H, top], [0, H, top], [0, 0, top]),
    line([W, 0, top], [W, 0, 0], [W, H, 0], [0, H, 0], [0, H, top]),
    line([W, H, top], [W, H, 0]),
  ];

  const sides: string[] = [];
  for (let i = 1; i <= 3; i++) {
    const z = (THICK * i) / 4;
    sides.push(line([W, 0, z], [W, H, z], [0, H, z]));
  }

  const grooves: string[] = [];
  const ridges: string[] = [];
  const hatch: string[][] = [];
  const facets: { d: string; light: number }[][] = [];
  // The lamp is fixed in the room, so the facets' light changes as the camera turns: from
  // the left, a little behind the bar and above it (world axes: x right, y toward the
  // viewer, z up).
  const lamp = [-0.55, -0.5, 0.67] as const;
  const lit = (a: P3, b: P3, c: P3) => {
    const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    let n = [
      e1[1]! * e2[2]! - e1[2]! * e2[1]!,
      e1[2]! * e2[0]! - e1[0]! * e2[2]!,
      e1[0]! * e2[1]! - e1[1]! * e2[0]!,
    ];
    if (n[2]! < 0) n = n.map((k) => -k);
    const len = Math.hypot(n[0]!, n[1]!, n[2]!) || 1;
    // Model to world: the camera's turn about the vertical.
    const wx = (n[0]! * cos - n[1]! * sin) / len;
    const wy = (n[0]! * sin + n[1]! * cos) / len;
    const wz = n[2]! / len;
    const k = Math.hypot(...lamp);
    return Math.max(0, (wx * lamp[0] + wy * lamp[1] + wz * lamp[2]) / k);
  };
  let emboss = { matrix: '', size: 0 };

  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 2; col++) {
      const u0 = RIM + col * (PANEL + GROOVE);
      const v0 = RIM + row * (PANEL + GROOVE);
      const A: P3 = [u0, v0, top];
      const B: P3 = [u0 + PANEL, v0, top];
      const C: P3 = [u0 + PANEL, v0 + PANEL, top];
      const D: P3 = [u0, v0 + PANEL, top];
      const O: P3 = [u0 + PANEL / 2, v0 + PANEL / 2, top + RISE];
      grooves.push(line(A, B, C, D, A));
      facets.push(
        [
          [A, B],
          [B, C],
          [C, D],
          [D, A],
        ].map(([p, q]) => ({ d: line(p!, q!, O) + 'Z', light: lit(p!, q!, O) })),
      );
      ridges.push(line(A, O, C) + line(B, O, D));

      // The lined half surrounds one corner; its dividing diagonal joins the two corners
      // beside it. Lines run parallel to that diagonal, from it toward the corner, each
      // crossing the ridge between the half's two facets at the pyramid's height there.
      const corner = LINED[row]![col]!;
      const [K, E1, E2] =
        corner === 'tl'
          ? [A, D, B]
          : corner === 'tr'
            ? [B, A, C]
            : corner === 'br'
              ? [C, B, D]
              : [D, C, A];
      const strokes: string[] = [];
      for (let i = 1; i <= LINES; i++) {
        const t = i / (LINES + 1);
        const p1: P3 = [E1[0] + t * (K[0] - E1[0]), E1[1] + t * (K[1] - E1[1]), top];
        const p2: P3 = [E2[0] + t * (K[0] - E2[0]), E2[1] + t * (K[1] - E2[1]), top];
        const m: P3 = [O[0] + t * (K[0] - O[0]), O[1] + t * (K[1] - O[1]), top + RISE * (1 - t)];
        // Alternate the cutting direction, as a burin works back and forth.
        strokes.push(i % 2 ? line(p1, m, p2) : line(p2, m, p1));
      }
      hatch.push(strokes);

      if (row === 1 && col === 1) {
        // The lower triangle's facet falls from the apex to the panel's lower edge. Text is
        // laid on it with an affine map: x along that edge, y down the slope.
        const centre: P3 = [O[0], O[1] + PANEL * 0.3, top + RISE * 0.4];
        const origin = at(centre);
        const ux = at([centre[0] + 1, centre[1], centre[2]]);
        const vy = at([centre[0], centre[1] + 1, centre[2] - (2 * RISE) / PANEL]);
        const m = [ux[0] - origin[0], ux[1] - origin[1], vy[0] - origin[0], vy[1] - origin[1]];
        emboss = {
          matrix: `matrix(${[...m, ...origin].map((n) => n.toFixed(4)).join(' ')})`,
          size: PANEL * 0.17,
        };
      }
    }
  }

  return { contour, sides, grooves, ridges, facets, hatch, emboss };
}
