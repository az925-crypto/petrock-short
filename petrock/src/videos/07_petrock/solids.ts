// Solid set geometry for the framing checker. Boxes are [x0, x1, y0, y1, z0, z1, name]; floors are deliberately absent
// (the FLOOR gate checks people, not the set). These are the walls / large furniture the camera can hit or the set can
// hide a face behind, not every minor prop.
type Box = [number, number, number, number, number, number, string];
const B = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, n: string): Box => [x0, x1, y0, y1, z0, z1, n];

export const SOLIDS: Box[] = [
  // ---- studio (x = -36) ----
  B(-42.2, -29.8, 0, 5.4, -0.84, -0.6, 'studio back wall'),
  B(-36.75, -35.25, 0, 1.0, 4.38, 5.82, 'studio podium'),
  B(-34.5, -33.6, 0, 1.0, 5.55, 6.45, 'studio rock pedestal'),
  B(-41.55, -41.05, 0, 2.7, 0.75, 1.25, 'studio spot can L'),
  B(-30.55, -30.05, 0, 2.7, 0.75, 1.25, 'studio spot can R'),

  // ---- beach (x = 0) ----
  B(5.9, 10.5, 0, 2.5, 0.9, 1.1, 'shack back wall'),
  B(5.9, 6.1, 0, 2.5, 1.0, 3.5, 'shack side L'),
  B(10.3, 10.5, 0, 2.5, 1.0, 3.5, 'shack side R'),
  B(6.05, 10.35, 0, 0.9, 2.75, 3.65, 'shack counter'),
  B(-8.45, -7.55, 0, 3.2, 0.85, 1.95, 'palm trunk'),

  // ---- living room (x = 40) ----
  B(33.9, 46.1, 0, 3.4, -0.73, -0.51, 'living back wall'),
  B(33.89, 34.11, 0, 3.4, -0.7, 7.5, 'living side L'),
  B(45.89, 46.11, 0, 3.4, -0.7, 7.5, 'living side R'),
  B(35.7, 38.7, 0, 1.35, 0.77, 1.93, 'sofa'),
  B(42.95, 44.65, 0, 1.45, 0.6, 1.3, 'tv console'),
  B(38.6, 41.4, 0, 3.2, -0.46, 0.28, 'fireplace'),
  B(39.9, 42.1, 0, 0.45, 9.0, 10.0, 'coffee table'),
  B(44.42, 45.38, 0, 1.2, 2.55, 3.45, 'armchair'),

  // ---- garage (x = 62) ----
  B(55.9, 68.1, 0, 3.4, -0.73, -0.51, 'garage back wall'),
  B(55.89, 56.11, 0, 3.4, -0.7, 7.5, 'garage side L'),
  B(67.89, 68.11, 0, 3.4, -0.7, 7.5, 'garage side R'),
  B(60.0, 64.0, 0, 1.05, 0.35, 1.35, 'workbench'),
  B(56.9, 57.4, 0, 2.3, -0.3, 2.3, 'shelf L'),
  B(66.6, 67.1, 0, 2.3, -0.3, 2.3, 'shelf R'),
  B(60.8, 63.2, 0, 0.9, 5.07, 6.03, 'garage table'),
  B(58.66, 59.64, 0, 1.2, 2.3, 3.1, 'engine stand'),

  // ---- store (x = 86) ----
  B(79.9, 92.1, 0, 3.4, -0.73, -0.51, 'store back wall'),
  B(79.89, 80.11, 0, 3.4, -0.7, 7.5, 'store side L'),
  B(91.89, 92.11, 0, 3.4, -0.7, 7.5, 'store side R'),
  B(81.6, 90.4, 0, 2.9, -0.5, 0.0, 'store back shelves'),
  B(84.3, 87.7, 0, 0.95, 3.9, 4.8, 'store counter'),
  B(83.6, 85.1, 0, 0.8, 4.05, 4.95, 'display table'),
  B(89.55, 90.15, 0, 2.0, 3.0, 5.8, 'side gondola'),

  // ---- street (x = 110) ----
  B(102.9, 117.1, 0, 4.7, -0.5, 0.1, 'storefront'),
  B(98.2, 102.8, 0, 4.2, -0.5, 0.05, 'neighbour L'),
  B(117.2, 121.8, 0, 4.2, -0.5, 0.05, 'neighbour R'),
  B(115.45, 115.95, 0, 1.0, 1.2, 3.2, 'bench'),
  B(102.98, 103.22, 0, 3.2, 2.28, 2.52, 'lamp post'),
  B(116.65, 117.55, 0, 1.2, 2.55, 3.45, 'planter'),

  // ---- warehouse (x = 142) ----
  B(128.9, 155.1, 0, 5.2, -0.94, -0.7, 'warehouse back wall'),
  B(128.78, 129.02, 0, 5.2, -0.8, 11.8, 'warehouse side L'),
  B(154.98, 155.22, 0, 5.2, -0.8, 11.8, 'warehouse side R'),
  B(134.5, 149.5, 0, 1.15, 5.15, 6.05, 'conveyor'),
  B(131.82, 132.18, 0, 4.9, 1.42, 1.78, 'column L'),
  B(141.82, 142.18, 0, 4.9, 1.42, 1.78, 'column M'),
  B(151.82, 152.18, 0, 4.9, 1.42, 1.78, 'column R'),
  B(132.1, 133.1, 0, 3.5, 0.2, 1.1, 'stock stack L'),
  B(150.1, 151.1, 0, 3.5, 0.2, 1.1, 'stock stack R'),

  // ---- office (x = 176) ----
  B(169.5, 182.5, 0, 3.4, -0.73, -0.51, 'office back wall'),
  B(169.39, 169.61, 0, 3.4, -0.7, 7.5, 'office side L'),
  B(182.39, 182.61, 0, 3.4, -0.7, 7.5, 'office side R'),
  B(174.55, 177.85, 0, 0.85, 3.85, 5.25, 'office desk'),
  B(175.75, 176.65, 0, 1.65, 3.1, 4.0, 'office chair'),
  B(180.55, 181.75, 0, 1.0, 1.7, 2.3, 'bar cart'),
  B(178.75, 179.65, 0, 1.3, 5.5, 6.3, 'guest chair'),
  B(170.4, 171.3, 0, 2.4, 0.65, 1.15, 'credenza'),
];

// Logic gate: everything except the furniture the actors deliberately stand inside / sit at.
const LOGIC_SKIP = new Set(['shack counter', 'office desk', 'office chair']);
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => !LOGIC_SKIP.has(b[6]));

export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
