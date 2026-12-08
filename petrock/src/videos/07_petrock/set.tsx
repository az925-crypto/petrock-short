// Set for 07_petrock: eight custom 1975 California dioramas, one active per beat. The stage picks the environment;
// this file only maps it to a set component. Props carry the voice master.
import React from 'react';
import * as THREE from 'three';
import {shotAt} from '../../engine/core/clock';
import type {Tod} from '../../engine/look/look';
import {useMats, Studio, Beach, Living, Garage, Store, Street, Warehouse, Office, type Mats} from './props';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: 'petrock/master.mp3',
  bed: null,
};

export const useSetData = () => useMats();

type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => {
  const shot = shotAt(f).name;
  return (
    <>
      {st.env === 'studio' && <Studio m={d} f={f} tod={tod} secret={shot === 'secret'} />}
      {st.env === 'beach' && <Beach m={d} f={f} tod={tod} mode={shot === 'end' ? 'end' : 'buy'} />}
      {st.env === 'living' && <Living m={d} f={f} shot={shot} />}
      {st.env === 'garage' && <Garage m={d} f={f} shot={shot} />}
      {st.env === 'store' && <Store m={d} f={f} shot={shot} />}
      {st.env === 'street' && <Street m={d} f={f} shot={shot} />}
      {st.env === 'warehouse' && <Warehouse m={d} f={f} shot={shot} />}
      {st.env === 'office' && <Office m={d} f={f} shot={shot} />}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
