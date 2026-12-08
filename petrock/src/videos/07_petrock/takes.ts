// Camera TAKES for 07_petrock: one continuous take per beat, keyed on the spoken words. The camera stays inside the
// active open-front set (or just outside it) and every cut lands on a beat boundary so the 16 dioramas read as a single
// story. Subject names / props match stage.ts and layout.ts.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {BEACH, GARAGE, LIVING, OFFICE, STORE, STUDIO, WAREHOUSE} from './layout';

export const PROPS: Props = {
  boxHero: [[STUDIO.boxHero[0], 1.3, STUDIO.boxHero[2]], [0.46, 0.36, 0.36]],
  studioPrice: [[STUDIO.price[0], 1.1, STUDIO.price[2]], [0.52, 0.4, 0.1]],
  ideaRock: [LIVING.ideaRock, [0.24, 0.14, 0.2]],
  trickRock: [LIVING.trickRock, [0.24, 0.14, 0.2]],
  boxG: [[GARAGE.boxHero[0], 1.05, GARAGE.boxHero[2]], [0.55, 0.42, 0.42]],
  manual: [[GARAGE.manualHero[0], 1.12, GARAGE.manualHero[2]], [0.22, 0.26, 0.16]],
  storePrice: [[STORE.priceTag[0], STORE.priceTag[1], STORE.priceTag[2]], [0.5, 0.38, 0.1]],
  penny: [[BEACH.penny[0], BEACH.penny[1], BEACH.penny[2]], 0.1],
  conveyor: [[WAREHOUSE.conveyor[0], 1.0, WAREHOUSE.conveyor[2]], [7, 0.55, 0.65]],
  countSign: [[WAREHOUSE.countSign[0], 1.35, WAREHOUSE.countSign[2]], [1.15, 0.9, 0.15]],
  endBox: [[BEACH.endBox[0], BEACH.endBox[1] + 0.1, BEACH.endBox[2]], [0.5, 0.42, 0.4]],
  endSign: [[BEACH.endSign[0], 1.5, BEACH.endSign[2]], [1.15, 0.65, 0.12]],
  desk: [[OFFICE.desk[0], 0.74, OFFICE.desk[2]], [1.7, 0.42, 0.72]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Product-stage hook: Gary beside the pedestal, then a push on the pitch.',
    keys: [
      K(R.hook, ['gary', 'prop:boxHero'], 'FS', 12, 6, 44, {push: 1.06}),
      K(T('hook', 'batu'), 'gary', 'MS', 2, 4, 40, {move: 'dolly', lead: 0.22, dur: 0.62, push: 1.06}),
    ],
  },
  {
    name: 'complain',
    why: 'The friends complain about pet care; Gary listens, arms crossed.',
    keys: [
      K(R.complain, ['friend1', 'gary'], 'FS', -14, 6, 44, {push: 1.05}),
      K(T('complain', 'hewan'), 'friend1', 'MS', 12, 3, 40, {move: 'arc', lead: 0.24, dur: 0.72, push: 1.06}),
    ],
  },
  {
    name: 'joke',
    why: 'The three chores, played as a tired pantomime toward the pet stations.',
    keys: [
      K(R.joke, ['friend1', 'friend2'], 'FS', -10, 9, 44, {push: 1.06}),
      K(T('joke', 'setiap'), 'gary', 'MS', 10, 3, 40, {move: 'dolly', lead: 0.22, dur: 0.68, push: 1.06}),
    ],
  },
  {
    name: 'idea',
    why: 'Gary turns the complaint into the rock pitch at the demo table.',
    keys: [
      K(R.idea, ['gary', 'friend1'], 'FS', 8, 7, 44, {push: 1.05}),
      K(T('idea', 'batu'), 'prop:ideaRock', 'CU', -10, 16, 36, {move: 'dolly', lead: 0.2, dur: 0.6, push: 1.08}),
    ],
  },
  {
    name: 'laugh',
    why: 'Friends crack up; Gary stays smug because he means it.',
    keys: [
      K(R.laugh, 'friend1', 'MS', -12, 4, 40, {push: 1.06}),
      K(T('laugh', 'cuma'), 'gary', 'MS', 12, 3, 40, {move: 'arc', lead: 0.22, dur: 0.72, push: 1.05}),
    ],
  },
  {
    name: 'buy',
    why: 'Beach shack: a penny per stone, then the penny insert.',
    keys: [
      K(R.buy, ['gary', 'vendor'], 'FS', -18, 6, 46, {push: 1.0}),
      K(T('buy', 'sen'), 'prop:penny', 'CU', 8, 20, 36, {move: 'dolly', lead: 0.2, dur: 0.62, push: 1.1}),
    ],
  },
  {
    name: 'box',
    why: 'Garage workshop: the box with air holes and straw.',
    keys: [
      K(R.box, ['gary', 'prop:boxG'], 'FS', 14, 6, 42, {push: 1.05}),
      K(T('box', 'berlubang'), 'prop:boxG', 'CU', -12, 18, 36, {move: 'dolly', lead: 0.2, dur: 0.6, push: 1.08}),
    ],
  },
  {
    name: 'manual',
    why: 'Same bench: the 36-page training manual.',
    keys: [
      K(R.manual, ['gary', 'prop:manual'], 'FS', 10, 6, 42, {push: 1.05}),
      K(T('manual', 'halaman'), 'prop:manual', 'CU', 50, 16, 36, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.08}),
    ],
  },
  {
    name: 'trick',
    why: 'Sit, stay, play dead - the rock never moves.',
    keys: [
      K(R.trick, ['gary', 'prop:trickRock'], 'FS', -8, 8, 44, {push: 1.05}),
      K(T('trick', 'mati'), 'prop:trickRock', 'CU', 6, 12, 36, {move: 'dolly', lead: 0.2, dur: 0.62, push: 1.1}),
    ],
  },
  {
    name: 'price',
    why: 'Store counter: the $3.95 pitch to the customer.',
    keys: [
      K(R.price, ['gary', 'friend2'], 'FS', 38, 8, 44, {push: 1.05}),
      K(T('price', 'empat'), 'prop:storePrice', 'CU', 10, 12, 36, {move: 'dolly', lead: 0.2, dur: 0.62, push: 1.08}),
    ],
  },
  {
    name: 'doubt',
    why: 'Sidewalk skeptics, then a pan to the queue nobody expected.',
    keys: [
      K(R.doubt, ['friend1', 'friend2'], 'FS', -16, 5, 44, {push: 1.06}),
      K(T('doubt', 'ternyata'), ['youngwoman', 'baker'], 'MS', -12, 4, 40, {move: 'pan', lead: 0.2, dur: 0.9, push: 1.04}),
    ],
  },
  {
    name: 'boom',
    why: 'Warehouse: Gary walks the line while the belt runs.',
    keys: [
      K(R.boom, 'gary', 'FS', -16, 6, 44, {push: 1.04, track: 12}),
      K(T('boom', 'penjualannya'), 'gary', 'MS', 12, 3, 40, {move: 'arc', lead: 0.22, dur: 0.72, push: 1.06}),
    ],
  },
  {
    name: 'million',
    why: 'The count sign and the millionaire grin.',
    keys: [
      K(R.million, ['gary', 'prop:countSign'], 'FS', 10, 6, 44, {push: 1.05}),
      K(T('million', 'habis'), 'gary', 'MS', -12, 4, 38, {move: 'arc', lead: 0.22, dur: 0.68, push: 1.08}),
    ],
  },
  {
    name: 'rich',
    why: 'Executive office: the millionaire at his desk.',
    keys: [
      K(R.rich, 'garyrich', 'WS', 8, 7, 44, {push: 1.04}),
      K(T('rich', 'miliarder'), 'garyrich', 'MS', -8, 4, 38, {move: 'dolly', lead: 0.22, dur: 0.7, push: 1.08}),
    ],
  },
  {
    name: 'secret',
    why: 'Back to the product stage: the rock is ordinary, the packaging is the joke.',
    keys: [
      K(R.secret, ['garyrich', 'friend1'], 'FS', -10, 6, 46, {push: 1.04}),
      K(T('secret', 'kemasan'), ['garyrich', 'prop:boxHero'], 'MS', 10, 4, 40, {move: 'arc', lead: 0.22, dur: 0.72, push: 1.06}),
    ],
  },
  {
    name: 'end',
    why: 'Sunset beach closer: box in hand, sign behind, slow pull out.',
    keys: [
      K(R.end, ['garyrich', 'prop:endBox'], 'FS', -7, 5, 46, {push: 1.03}),
      K(T('end', 'membungkus'), ['garyrich', 'prop:endSign'], 'WS', 10, 6, 44, {move: 'dolly', lead: 0.25, dur: 1.1, push: 1.06}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
