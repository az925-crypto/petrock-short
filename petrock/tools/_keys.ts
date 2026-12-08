import {TAKES} from '../src/videos/07_petrock/takes';
for (const t of TAKES) console.log(t.name.padEnd(9), t.keys.map(k=>`${k.at.toFixed(2)}s@f${Math.round(k.at*30)}`).join('  '));
