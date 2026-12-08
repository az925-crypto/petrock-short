// Look for 07_petrock: bright California day -> golden-hour triumph for the millionaire office, the product stage and
// the final beach. Interiors are open-top sets lit by the same sun; no practical-lit interior rig (it is anchored to a
// single room and this story cuts between six of them).
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [R.rich, 'golden'],
];

export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 0] as [number, number],
  pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number],
  lampPt: [0, 2.25, 0] as [number, number, number],
  cool: [0, 2.2, 0] as [number, number, number],
  warm: [0, 2.7, 0] as [number, number, number],
};

/** 0 = normal day / golden. The doubt beat gets a faint cool waft, never a night grade. */
export const MOOD = (f: number) => {
  const t = f / 30;
  if (t < R.doubt) return 0;
  if (t < R.doubt + 0.7) return ((t - R.doubt) / 0.7) * 0.14;
  if (t < R.boom - 0.25) return 0.14;
  if (t < R.boom + 0.25) return (1 - (t - (R.boom - 0.25)) / 0.5) * 0.14;
  return 0;
};
