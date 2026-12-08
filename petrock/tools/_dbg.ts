import * as THREE from 'three';
import {camAt, applyCam, oldF, charPts} from '../src/engine/camera/camera';
import {stage, velocities} from '../src/engine/core/staging';
import {SOLIDS} from '../src/videos/07_petrock/solids';
const cam = new THREE.PerspectiveCamera(40, 9/16, 0.05, 80);
for (const fr of [1000, 1358, 928, 1640, 2250]) {
  const rt = fr/30, f = oldF(rt), st = stage(f), vel = velocities(f, st), c = camAt(rt); applyCam(cam, c);
  console.log('F', fr, 'shot', c.shot, 'key', c.key, 'cam', c.p.toArray().map(v=>+v.toFixed(2)), 'anchor', c.anchor.toArray().map(v=>+v.toFixed(2)));
  const sub = (c.setup.sub);
  for (const s of sub) {
    const who = s.includes(':') ? s.split(':')[1] : s;
    const i = st.people.findIndex(p=>p.who===who);
    if (i>=0) { const q = charPts(st.people[i], f, c.p, vel[i]); console.log(' ', who, 'pos', st.people[i].p, 'eyes', q.eyes.toArray().map(v=>+v.toFixed(2)), 'head', q.head.toArray().map(v=>+v.toFixed(2)), 'top', q.top.toArray().map(v=>+v.toFixed(2))); }
  }
  // brute force which boxes hit segment to each person's eyes
  for (const p of st.people) {
    const q = charPts(p, f, c.p, vel[p.who]);
    for (const v of [q.eyes, q.head, q.cheekL, q.cheekR]) {
      for (const b of SOLIDS) {
        // inline seg test
        const a=c.p; const d=v.clone().sub(a); const L=d.length(); let t0=0,t1=1-0.05/Math.max(L,1e-6);
        const A=[a.x,a.y,a.z], D=[d.x,d.y,d.z], lo=[b[0],b[2],b[4]], hi=[b[1],b[3],b[5]];
        let hit=true;
        for(let i=0;i<3;i++){ if(Math.abs(D[i])<1e-9){ if(A[i]<lo[i]||A[i]>hi[i]){hit=false;break;} continue;} let u=(lo[i]-A[i])/D[i], w=(hi[i]-A[i])/D[i]; if(u>w)[u,w]=[w,u]; t0=Math.max(t0,u); t1=Math.min(t1,w); if(t0>t1){hit=false;break;} }
        if (hit) { console.log('  HIT', p.who, '->', b[6], 'target', v.toArray().map(x=>+x.toFixed(2)), 'box', b.slice(0,6)); }
      }
    }
  }
}
