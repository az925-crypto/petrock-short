import * as THREE from 'three';
import {camAt} from '../src/engine/camera/camera';
import {TAKES} from '../src/videos/07_petrock/takes';
import {T} from '../src/engine/core/clock';
console.log('laugh cuma at', T('laugh','cuma'));
for (const t of TAKES) if (['laugh','buy','price','rich','manual'].includes(t.name)) console.log(t.name, t.keys.map(k=>({at:+k.at.toFixed(2), sub:k.sub, size:k.size, az:k.az, el:k.el, push:k.push, move:k.move, lead:k.lead, dur:k.dur})));
for (const rt of [30.5,30.9,31.1,31.5,31.9,32.0]) { const c = camAt(rt); console.log('rt',rt,'key',c.key,'cam',c.p.toArray().map(v=>+v.toFixed(2)),'anchor',c.anchor.toArray().map(v=>+v.toFixed(2)),'fov',+c.fov.toFixed(1)); }
