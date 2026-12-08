// Shared coordinates for 07_petrock (1975 California). One open-top set per environment, spaced far apart on the
// ground so the sun shadow camera only ever covers the active location. Stage, camera takes and set dressing all read
// from here, so a moved pedestal never drifts out of its camera key.
import type {V3} from '../../engine/core/clock';

export type Env = 'studio' | 'beach' | 'living' | 'garage' | 'store' | 'street' | 'warehouse' | 'office';

/** studio / product stage (hook + secret) */
export const STUDIO = {
  cx: -36, backZ: -0.8, w: 12, frontZ: 16,
  podium: [-36, 0, 5.1] as V3,
  boxHero: [-36, 0.95, 5.1] as V3,          // box base on the podium
  price: [-34.15, 0, 6.05] as V3,
  gary: [-37.45, 0, 6.5] as V3,
  garySecret: [-37.3, 0, 6.35] as V3,
  rockPed: [-34.05, 0, 6.0] as V3,          // small side pedestal for the plain rock
  rock: [-34.05, 0.98, 6.0] as V3,
  friendL: [-39.75, 0, 7.35] as V3,
  friendR: [-32.85, 0, 7.35] as V3,
  sign: [-36, 3.55, -0.55] as V3,
};

/** beach (buy + end) */
export const BEACH = {
  cx: 0, backZ: -28, frontZ: 18, sandW: 44, sandD: 34,
  shack: [8.2, 0, 2.3] as V3,
  shackCounter: [8.2, 0, 3.35] as V3,
  vendor: [8.0, 0, 2.6] as V3,
  garyBuy: [3.6, 0, 6.5] as V3,
  rockCrate: [6.55, 0, 4.9] as V3,
  penny: [7.15, 1.02, 3.75] as V3,
  garyEnd: [0.2, 0, 6.5] as V3,
  endCrate: [1.5, 0, 5.9] as V3,
  endBox: [1.5, 0.78, 5.9] as V3,
  endSign: [-1.95, 0, 4.7] as V3,
};

/** 1975 living room (complain + joke + idea + laugh + trick) */
export const LIVING = {
  cx: 40, backZ: -0.7, w: 12, frontZ: 16,
  fireplace: [40, 0, -0.1] as V3,
  sofa: [37.2, 0, 1.35] as V3,
  tv: [43.8, 0, 0.95] as V3,
  sideTable: [35.15, 0, 3.4] as V3,
  armchair: [44.9, 0, 3.0] as V3,
  coffee: [41.0, 0, 9.5] as V3,
  demo: [40.5, 0, 6.25] as V3,              // low demo/training table
  demoTop: 0.82,
  ideaRock: [40.5, 0.98, 6.25] as V3,
  trickRock: [40.5, 0.96, 6.25] as V3,
  bowl: [36.75, 0, 7.4] as V3,
  tub: [40.0, 0, 7.4] as V3,
  litter: [43.25, 0, 7.4] as V3,
  garyComplain: [42.45, 0, 6.45] as V3,
  friend1Complain: [39.15, 0, 6.45] as V3,
  friend2Complain: [44.55, 0, 6.75] as V3,
  garyFront: [40.5, 0, 5.25] as V3,         // behind the demo table, facing camera
  friend1Front: [37.65, 0, 5.75] as V3,
  friend2Front: [43.3, 0, 5.75] as V3,
  garyTrick: [40.5, 0, 5.3] as V3,
  friend1Trick: [37.6, 0, 5.95] as V3,
  friend2Trick: [43.35, 0, 5.95] as V3,
};

/** garage workshop (box + manual) */
export const GARAGE = {
  cx: 62, backZ: -0.7, w: 12, frontZ: 16,
  bench: [62, 0, 0.85] as V3,
  table: [62, 0, 5.55] as V3,
  tableTop: 0.86,
  boxHero: [62, 0.86, 5.45] as V3,
  manualHero: [61.55, 0.88, 5.62] as V3,
  gary: [60.55, 0, 7.1] as V3,
  shelfL: [57.15, 0, 1.0] as V3,
  shelfR: [66.85, 0, 1.0] as V3,
  flats: [59.15, 0, 2.7] as V3,
};

/** toy store interior (price) */
export const STORE = {
  cx: 86, backZ: -0.7, w: 12, frontZ: 16,
  counter: [86, 0, 4.35] as V3,
  gary: [86.45, 0, 3.3] as V3,
  customer: [85.65, 0, 6.75] as V3,
  bgShopper: [89.25, 0, 6.05] as V3,
  priceTag: [86.75, 1.18, 4.02] as V3,
  priceBox: [85.55, 1.02, 4.55] as V3,
  display: [84.35, 1.02, 4.5] as V3,
};

/** storefront + sidewalk (doubt) */
export const STREET = {
  cx: 110, backZ: -0.6, w: 16, frontZ: 18,
  sign: [110, 3.55, 0.2] as V3,
  window: [107.55, 1.8, 0.55] as V3,
  door: [112.7, 1.25, 0.55] as V3,
  skeptic1: [108.55, 0, 7.05] as V3,
  skeptic2: [110.75, 0, 7.25] as V3,
  queue1: [112.75, 0, 6.0] as V3,
  queue2: [113.8, 0, 6.3] as V3,
  queue3: [114.85, 0, 6.6] as V3,
  bench: [115.7, 0, 2.2] as V3,
  lamp: [103.1, 0, 2.4] as V3,
  planter: [117.1, 0, 3.0] as V3,
};

/** warehouse (boom + million) */
export const WAREHOUSE = {
  cx: 142, backZ: -0.9, w: 26, frontZ: 20,
  conveyor: [142, 0, 5.6] as V3,
  beltTop: 0.95,
  tableL: [135, 0, 2.55] as V3,
  tableR: [149, 0, 2.55] as V3,
  daySign: [137, 4.35, -0.55] as V3,
  oneBox: [133.6, 1.02, 7.05] as V3,
  oneCrate: [133.6, 0, 7.05] as V3,
  pallet: [138.6, 0, 7.0] as V3,
  countSign: [144.6, 0, 7.05] as V3,
  garyBoom: [137.5, 0, 8.1] as V3,
  workerL: [135.0, 0, 3.75] as V3,
  workerR: [149.0, 0, 3.75] as V3,
  garyMillion: [147.15, 0, 7.7] as V3,
  stackL: [132.6, 0, 0.65] as V3,
  stackR: [150.6, 0, 0.65] as V3,
};

/** executive office (rich) */
export const OFFICE = {
  cx: 176, backZ: -0.7, w: 13, frontZ: 16,
  desk: [176.2, 0, 4.55] as V3,
  deskTop: 0.78,
  chair: [176.2, 0, 3.55] as V3,
  gary: [176.2, 0, 4.02] as V3,
  guestL: [174.3, 0, 6.7] as V3,
  guestR: [178.25, 0, 6.7] as V3,
  bar: [181.15, 0, 2.0] as V3,
  newspaper: [176.7, 0.86, 4.85] as V3,
  money: [175.15, 1.0, 4.45] as V3,
  window: [173.45, 2.35, -0.55] as V3,
  clock: [179.6, 2.75, -0.55] as V3,
  plant: [181.4, 0, 4.0] as V3,
  floorPile: [174.4, 0, 5.55] as V3,
};
