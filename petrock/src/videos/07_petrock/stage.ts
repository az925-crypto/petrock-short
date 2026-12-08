// Staging for 07_petrock: 16 beats, one 1975 California environment per beat. Everything is a pure function of the
// staging frame; the set components read the same layout constants so actors and furniture never drift apart.
import {cl, ease, shotAt, TOTAL, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import {BEACH, GARAGE, LIVING, OFFICE, STORE, STREET, STUDIO, WAREHOUSE, type Env} from './layout';
export {TOTAL, shotAt};

export type Stage = {
  people: PersonP[];
  carts: [];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
  env: Env;
};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf;
  const P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  const things: Things = {};
  let env: Env = 'studio';

  switch (s.name) {
    // ------------------------------------------------------------------ hook: the pitch
    case 'hook': {
      env = 'studio';
      P.push({
        who: 'gary', p: STUDIO.gary, gaze: 'cam', talk: true,
        ...seq(lf, [
          [0, 'present', 'proud'],
          [W('hook', 'batu'), 'point', 'smug'],
          [W('hook', 'kotak'), 'present', 'proud'],
          [W('hook', 'empat'), 'present', 'smug'],
          [W('hook', 'miliarder'), 'flex', 'grin'],
        ]),
      });
      break;
    }

    // ------------------------------------------------------------------ complain: the friends
    case 'complain': {
      env = 'living';
      P.push(
        {who: 'friend1', p: LIVING.friend1Complain, gaze: [LIVING.friend2Complain[0], 1.15, LIVING.friend2Complain[2]], talk: true,
          ...seq(lf, [[0, 'talk', 'tired'], [W('complain', 'ribetnya'), 'tired', 'worried']])},
        {who: 'friend2', p: LIVING.friend2Complain, gaze: [LIVING.friend1Complain[0], 1.15, LIVING.friend1Complain[2]],
          ...seq(lf, [[0, 'cross', 'tired'], [W('complain', 'hewan'), 'shrug', 'worried']])},
        {who: 'gary', p: LIVING.garyComplain, gaze: [LIVING.friend1Complain[0], 1.15, LIVING.friend1Complain[2]],
          ...seq(lf, [[0, 'cross', 'neutral'], [W('complain', 'merawat'), 'think', 'worried']])},
      );
      break;
    }

    // ------------------------------------------------------------------ joke: three chores
    case 'joke': {
      env = 'living';
      P.push(
        {who: 'friend1', p: [37.25, 0, 4.85], gaze: [36.75, 0.4, 7.4], talk: true,
          ...seq(lf, [[0, 'tired', 'tired'], [W('joke', 'dimandikan'), 'slump', 'sad']])},
        {who: 'friend2', p: [40.05, 0, 4.8], gaze: [40.0, 0.5, 7.4],
          ...seq(lf, [[0, 'tired', 'tired'], [W('joke', 'dibersihkan'), 'cross', 'worried']])},
        {who: 'gary', p: [42.55, 0, 4.95], gaze: [43.25, 0.4, 7.4],
          ...seq(lf, [[0, 'cross', 'worried'], [W('joke', 'setiap'), 'shrug', 'tired']])},
      );
      break;
    }

    // ------------------------------------------------------------------ idea: the rock pitch
    case 'idea': {
      env = 'living';
      P.push(
        {who: 'gary', p: LIVING.garyFront, gaze: 'cam', talk: true,
          ...seq(lf, [[0, 'talk', 'smirk'], [W('idea', 'Hewan'), 'present', 'proud'], [W('idea', 'batu'), 'point', 'grin']])},
        {who: 'friend1', p: LIVING.friend1Front, gaze: [LIVING.garyFront[0], 1.2, LIVING.garyFront[2]],
          ...seq(lf, [[0, 'cross', 'smirk'], [W('idea', 'Hewan'), 'shrug', 'worried']])},
        {who: 'friend2', p: LIVING.friend2Front, gaze: [LIVING.ideaRock[0], LIVING.ideaRock[1] + 0.2, LIVING.ideaRock[2]],
          ...seq(lf, [[0, 'idle', 'neutral'], [W('idea', 'batu'), 'point', 'surprised']])},
      );
      break;
    }

    // ------------------------------------------------------------------ laugh: it's a joke
    case 'laugh': {
      env = 'living';
      P.push(
        {who: 'gary', p: LIVING.garyFront, gaze: 'cam',
          ...seq(lf, [[0, 'proud', 'smug'], [W('laugh', 'lelucon'), 'cross', 'smug']])},
        {who: 'friend1', p: LIVING.friend1Front, gaze: [LIVING.garyFront[0], 1.2, LIVING.garyFront[2]],
          ...seq(lf, [[0, 'bounce', 'grin'], [W('laugh', 'mengira'), 'cheer', 'happy']])},
        {who: 'friend2', p: LIVING.friend2Front, gaze: [LIVING.garyFront[0], 1.2, LIVING.garyFront[2]],
          ...seq(lf, [[0, 'bounce', 'grin'], [W('laugh', 'cuma'), 'shrug', 'happy']])},
      );
      break;
    }

    // ------------------------------------------------------------------ buy: one cent a stone
    case 'buy': {
      env = 'beach';
      P.push(
        {who: 'gary', p: BEACH.garyBuy, gaze: [BEACH.rockCrate[0], 0.65, BEACH.rockCrate[2]],
          ...seq(lf, [[0, 'point', 'neutral'], [W('buy', 'membeli'), 'present', 'happy'], [W('buy', 'sen'), 'point', 'smirk']])},
        {who: 'vendor', p: BEACH.vendor, gaze: [BEACH.garyBuy[0], 1.2, BEACH.garyBuy[2]], talk: true,
          ...seq(lf, [[0, 'present', 'happy'], [W('buy', 'sen'), 'shrug', 'smug']])},
      );
      break;
    }

    // ------------------------------------------------------------------ box: air holes + straw
    case 'box': {
      env = 'garage';
      P.push({
        who: 'gary', p: GARAGE.gary, gaze: [GARAGE.boxHero[0], GARAGE.boxHero[1] + 0.2, GARAGE.boxHero[2]], talk: true,
        ...seq(lf, [
          [0, 'present', 'proud'],
          [W('box', 'berlubang'), 'point', 'smirk'],
          [W('box', 'alas'), 'point', 'happy'],
          [W('box', 'persis'), 'cross', 'proud'],
        ]),
      });
      break;
    }

    // ------------------------------------------------------------------ manual: 36 pages
    case 'manual': {
      env = 'garage';
      P.push({
        who: 'gary', p: GARAGE.gary, gaze: [GARAGE.manualHero[0], GARAGE.manualHero[1] + 0.15, GARAGE.manualHero[2]], talk: true,
        ...seq(lf, [
          [0, 'present', 'proud'],
          [W('manual', 'selipkan'), 'point', 'smirk'],
          [W('manual', 'halaman'), 'present', 'proud'],
        ]),
      });
      break;
    }

    // ------------------------------------------------------------------ trick: sit, stay, play dead
    case 'trick': {
      env = 'living';
      P.push(
        {who: 'gary', p: LIVING.garyTrick, gaze: [LIVING.trickRock[0], LIVING.trickRock[1], LIVING.trickRock[2]], talk: true,
          ...seq(lf, [[0, 'point', 'smug'], [W('trick', 'duduk'), 'point', 'proud'], [W('trick', 'mati'), 'cross', 'smug'], [W('trick', 'berhasil'), 'present', 'grin']])},
        {who: 'friend1', p: LIVING.friend1Trick, gaze: [LIVING.trickRock[0], LIVING.trickRock[1], LIVING.trickRock[2]],
          ...seq(lf, [[0, 'idle', 'smirk'], [W('trick', 'mati'), 'shrug', 'shock'], [W('trick', 'berhasil'), 'cheer', 'happy']])},
        {who: 'friend2', p: LIVING.friend2Trick, gaze: [LIVING.trickRock[0], LIVING.trickRock[1], LIVING.trickRock[2]],
          ...seq(lf, [[0, 'idle', 'neutral'], [W('trick', 'mati'), 'point', 'surprised'], [W('trick', 'berhasil'), 'cheer', 'grin']])},
      );
      break;
    }

    // ------------------------------------------------------------------ price: $3.95
    case 'price': {
      env = 'store';
      P.push(
        {who: 'gary', p: STORE.gary, gaze: [STORE.customer[0], 1.3, STORE.customer[2]], talk: true,
          ...seq(lf, [[0, 'present', 'proud'], [W('price', 'empat'), 'point', 'smug'], [W('price', 'kotak'), 'present', 'grin']])},
        {who: 'friend2', p: STORE.customer, gaze: [STORE.priceTag[0], STORE.priceTag[1], STORE.priceTag[2]],
          ...seq(lf, [[0, 'idle', 'neutral'], [W('price', 'empat'), 'shrug', 'shock'], [W('price', 'kotak'), 'point', 'surprised']])},
        {who: 'youngwoman', p: STORE.bgShopper, gaze: [STORE.display[0], 1.0, STORE.display[2]], act: 'idle', expr: 'happy'},
      );
      break;
    }

    // ------------------------------------------------------------------ doubt: nobody will buy a rock
    case 'doubt': {
      env = 'street';
      P.push(
        {who: 'friend1', p: STREET.skeptic1, gaze: [STREET.sign[0], STREET.sign[1], STREET.sign[2]],
          ...seq(lf, [[0, 'cross', 'smug'], [W('doubt', 'ternyata'), 'lookSide', 'surprised']])},
        {who: 'friend2', p: STREET.skeptic2, gaze: [STREET.sign[0], STREET.sign[1], STREET.sign[2]], talk: true,
          ...seq(lf, [[0, 'talk', 'smirk'], [W('doubt', 'gila'), 'shrug', 'smug'], [W('doubt', 'ternyata'), 'lookSide', 'shock']])},
        {who: 'youngwoman', p: STREET.queue1, gaze: [STREET.door[0], 1.2, STREET.door[2]], bg: true, act: 'idle', expr: 'happy'},
        {who: 'baker', p: STREET.queue2, gaze: [STREET.door[0], 1.2, STREET.door[2]], bg: true, act: 'idle', expr: 'neutral'},
        {who: 'teacher', p: STREET.queue3, gaze: [STREET.door[0], 1.2, STREET.door[2]], bg: true, act: 'cross', expr: 'happy'},
      );
      break;
    }

    // ------------------------------------------------------------------ boom: 10,000 a day
    case 'boom': {
      env = 'warehouse';
      const walk = ease(cl(lf / 110));
      P.push(
        {who: 'gary', p: [WAREHOUSE.garyBoom[0] - 2.4 + walk * 4.4, 0, WAREHOUSE.garyBoom[2]], gaze: [142, 1.2, 5.6],
          ...seq(lf, [[0, 'walk', 'proud'], [W('boom', 'penjualannya'), 'present', 'grin']])},
        {who: 'mechanic', p: WAREHOUSE.workerL, gaze: [136, 1.0, 5.6], act: 'pull', expr: 'tired'},
        {who: 'man', p: WAREHOUSE.workerR, gaze: [148, 1.0, 5.6], act: 'bounce', expr: 'happy'},
      );
      break;
    }

    // ------------------------------------------------------------------ million: 1,500,000
    case 'million': {
      env = 'warehouse';
      P.push(
        {who: 'gary', p: WAREHOUSE.garyMillion, gaze: [WAREHOUSE.countSign[0], 1.9, WAREHOUSE.countSign[2]],
          ...seq(lf, [[0, 'present', 'proud'], [W('million', 'habis'), 'cheer', 'grin']])},
        {who: 'mechanic', p: [138.0, 0, 3.7], gaze: [139.5, 0.8, 3.0], act: 'pull', expr: 'tired'},
        {who: 'man', p: [149.6, 0, 3.7], gaze: [147.15, 1.2, 7.7], act: 'cheer', expr: 'happy'},
      );
      break;
    }

    // ------------------------------------------------------------------ rich: the millionaire
    case 'rich': {
      env = 'office';
      P.push({
        who: 'garyrich', p: OFFICE.gary, sit: true, gaze: 'cam', talk: false,
        ...seq(lf, [
          [0, 'proud', 'smug'],
          [W('rich', 'jutaan'), 'present', 'proud'],
          [W('rich', 'miliarder'), 'cheer', 'grin'],
          [W('rich', 'mendadak'), 'flex', 'grin'],
        ]),
      });
      break;
    }

    // ------------------------------------------------------------------ secret: the packaging
    case 'secret': {
      env = 'studio';
      P.push(
        {who: 'garyrich', p: STUDIO.garySecret, gaze: 'cam', talk: true,
          ...seq(lf, [[0, 'present', 'proud'], [W('secret', 'batunya'), 'point', 'smug'], [W('secret', 'kemasan'), 'present', 'proud'], [W('secret', 'tertawa'), 'present', 'grin']])},
        {who: 'friend1', p: STUDIO.friendL, gaze: [STUDIO.rock[0], 1.1, STUDIO.rock[2]],
          ...seq(lf, [[0, 'idle', 'neutral'], [W('secret', 'lelucon'), 'bounce', 'happy']])},
        {who: 'friend2', p: STUDIO.friendR, gaze: [STUDIO.garySecret[0], 1.25, STUDIO.garySecret[2]],
          ...seq(lf, [[0, 'idle', 'neutral'], [W('secret', 'tertawa'), 'cheer', 'grin']])},
      );
      break;
    }

    // ------------------------------------------------------------------ end: the story
    case 'end': {
      env = 'beach';
      P.push({
        who: 'garyrich', p: BEACH.garyEnd, gaze: [BEACH.endBox[0], BEACH.endBox[1] + 0.2, BEACH.endBox[2]], talk: true,
        ...seq(lf, [
          [0, 'present', 'proud'],
          [W('end', 'kamu'), 'point', 'happy'],
          [W('end', 'membungkus'), 'present', 'grin'],
        ]),
      });
      break;
    }
  }

  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things, clock: 13.5, nStoryCars: K.length, env};
}
