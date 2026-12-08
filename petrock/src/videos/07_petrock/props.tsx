// Custom 1975 California sets & hero props for 07_petrock (Pet Rock / Gary Dahl).
// Every environment is a complete open-top diorama: ground, back wall, side wings, hero furniture and signage.
// Style follows the kit: MeshToon + LOOK palette, procedural canvas paint, chunky simple volumes, ink pass on top.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {LOOK_RAMP as ramp, LOOK_SKY, lookToon, type Tod} from '../../engine/look/look';
import {drawWood, drawBrick, drawTiles, drawSidewalk, drawPegboard, drawPlaque, drawBulb, drawSky} from '../../engine/look/draw';
import {shotAt, type V3} from '../../engine/core/clock';
import {BEACH, GARAGE, LIVING, OFFICE, STORE, STREET, STUDIO, WAREHOUSE} from './layout';

const INK = '#241726';
const FONT = '"Archivo Black", Impact, sans-serif';
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
};

// ---------- procedural textures ----------
const skyTex = (tod: Tod) => {
  const SK = tod === 'golden' ? LOOK_SKY.golden : LOOK_SKY.day;
  const c = cv(1024, 512), g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 512);
  SK.stops.forEach(([k, col]) => gr.addColorStop(k, col));
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 512);
  if (SK.glow) { const gl = g.createLinearGradient(0, 512 * (SK.glow[0] - 0.25), 0, 512 * (SK.glow[0] + 0.05)); gl.addColorStop(0, 'rgba(0,0,0,0)'); gl.addColorStop(0.8, SK.glow[1]); gl.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gl; g.fillRect(0, 0, 1024, 512); }
  let s = 29; const rnd = () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
  for (let i = 0; i < 14; i++) {
    const x = rnd() * 1024, y = 55 + rnd() * 150, sc = 0.55 + rnd() * 1.1;
    g.fillStyle = SK.cloud;
    for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(x + k * 30 * sc, y - Math.sin((k / 4) * Math.PI) * 14 * sc, 38 * sc, 21 * sc, 0, 0, 7); g.fill(); }
    g.fillStyle = SK.cloudShade; g.fillRect(x - 30 * sc, y + 7 * sc, 190 * sc, 8 * sc);
  }
  return tex(c);
};
const sandTex = () => {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.fillStyle = '#efd6a2'; g.fillRect(0, 0, 512, 512);
  let s = 73; const rnd = () => ((s = (s * 16807 + 17) % 2147483647) / 2147483647);
  g.strokeStyle = 'rgba(186,142,84,0.25)'; g.lineWidth = 5;
  for (let y = 16; y < 512; y += 34) { g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= 512; x += 64) g.quadraticCurveTo(x + 32, y + ((x / 64) % 2 ? 7 : -7), x + 64, y); g.stroke(); }
  for (let i = 0; i < 260; i++) { g.fillStyle = i % 3 === 0 ? 'rgba(255,248,224,0.45)' : 'rgba(154,114,64,0.28)'; g.beginPath(); g.arc(rnd() * 512, rnd() * 512, 1.5 + rnd() * 3, 0, 7); g.fill(); }
  const t = tex(c, true); t.repeat.set(8, 8); return t;
};
const waterTex = () => {
  const c = cv(512, 512), g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#1c6e8e'); gr.addColorStop(0.5, '#2f8fae'); gr.addColorStop(1, '#1c6e8e');
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  let s = 41; const rnd = () => ((s = (s * 16807 + 13) % 2147483647) / 2147483647);
  for (let i = 0; i < 90; i++) { const x = rnd() * 512, y = rnd() * 512, w = 40 + rnd() * 100; g.fillStyle = i % 3 === 0 ? 'rgba(220,248,255,0.22)' : 'rgba(14,68,94,0.25)'; g.beginPath(); g.ellipse(x, y, w * 0.5, 4 + rnd() * 5, 0, 0, 7); g.fill(); }
  const t = tex(c, true); t.repeat.set(10, 10); return t;
};
const shagTex = () => {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.fillStyle = '#c47a2e'; g.fillRect(0, 0, 256, 256);
  let s = 11; const rnd = () => ((s = (s * 16807 + 7) % 2147483647) / 2147483647);
  for (let i = 0; i < 2600; i++) { const x = rnd() * 256, y = rnd() * 256, a = rnd() * 6.28; g.strokeStyle = i % 4 === 0 ? 'rgba(255,214,140,.35)' : 'rgba(90,42,14,.3)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 6, y + Math.sin(a) * 6); g.stroke(); }
  const t = tex(c, true); t.repeat.set(6, 7); return t;
};
const panelTex = () => {
  const base = drawWood('#9a6538', {planks: 3, vertical: true, seed: 8, dark: 0.12});
  base.repeat.set(5, 1); return base;
};
const cardboardTex = () => {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.fillStyle = '#b98a55'; g.fillRect(0, 0, 256, 256);
  let s = 7; const rnd = () => ((s = (s * 16807 + 3) % 2147483647) / 2147483647);
  for (let i = 0; i < 60; i++) { g.strokeStyle = `rgba(90,54,22,${0.05 + rnd() * 0.08})`; g.lineWidth = 1 + rnd(); g.beginPath(); const y = rnd() * 256; g.moveTo(0, y); g.lineTo(256, y + rnd() * 8 - 4); g.stroke(); }
  g.strokeStyle = 'rgba(90,54,22,.35)'; g.lineWidth = 3; g.strokeRect(3, 3, 250, 250);
  return tex(c);
};
const boxLabelTex = () => {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.fillStyle = '#e8d3a4'; g.fillRect(0, 0, 512, 512);
  g.fillStyle = '#b23a22'; g.fillRect(0, 0, 512, 108);
  g.fillStyle = '#f6ecd2'; g.textAlign = 'center'; g.fillText('', 256, 0);
  g.font = `900 58px ${FONT}`; g.fillText('PET ROCK', 256, 76);
  g.fillStyle = INK; g.font = `900 27px ${FONT}`; g.fillText('THE PET THAT NEVER NEEDS FEEDING', 256, 148);
  // rock illustration
  g.save(); g.translate(256, 286); g.beginPath();
  g.moveTo(-116, 24); g.lineTo(-84, -52); g.lineTo(-20, -92); g.lineTo(62, -76); g.lineTo(118, -8); g.lineTo(96, 62); g.lineTo(22, 96); g.lineTo(-62, 82); g.closePath();
  g.fillStyle = '#8d8d86'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.moveTo(-76, -26); g.lineTo(-10, -46); g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 7; g.stroke(); g.restore();
  g.fillStyle = INK; g.font = `900 24px ${FONT}`; g.fillText('WITH 36-PAGE TRAINING MANUAL', 256, 424);
  g.fillStyle = '#b23a22'; g.font = `900 60px ${FONT}`; g.fillText('$3.95', 256, 488);
  return tex(c);
};
const manualTex = () => {
  const c = cv(320, 420), g = c.getContext('2d')!;
  g.fillStyle = '#f2e3c0'; g.fillRect(0, 0, 320, 420);
  g.fillStyle = '#b23a22'; g.fillRect(0, 0, 320, 92);
  g.fillStyle = '#f6ecd2'; g.textAlign = 'center'; g.font = `900 40px ${FONT}`; g.fillText('PET ROCK', 160, 62);
  g.fillStyle = INK; g.font = `900 23px ${FONT}`; g.fillText('OFFICIAL TRAINING MANUAL', 160, 128);
  g.save(); g.translate(160, 236); g.beginPath(); g.moveTo(-72, 18); g.lineTo(-48, -36); g.lineTo(6, -58); g.lineTo(62, -24); g.lineTo(52, 40); g.lineTo(-30, 58); g.closePath(); g.fillStyle = '#8d8d86'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); g.restore();
  g.fillStyle = INK; g.font = `900 16px ${FONT}`; g.fillText('SIT  ·  STAY  ·  PLAY DEAD', 160, 352); g.fillText('36 PAGES OF EXPERT ADVICE', 160, 380);
  g.lineWidth = 5; g.strokeStyle = INK; g.strokeRect(3, 3, 314, 414);
  return tex(c);
};
const priceTagTex = () => {
  const c = cv(512, 384), g = c.getContext('2d')!;
  g.fillStyle = '#f6ecd2'; g.fillRect(0, 0, 512, 384);
  g.fillStyle = '#b23a22'; g.fillRect(0, 0, 512, 74);
  g.fillStyle = '#f6ecd2'; g.textAlign = 'center'; g.font = `900 44px ${FONT}`; g.fillText('PET ROCK', 256, 54);
  g.fillStyle = INK; g.font = `900 132px ${FONT}`; g.fillText('$3.95', 256, 230);
  g.fillStyle = '#b23a22'; g.font = `900 30px ${FONT}`; g.fillText('TAX NOT INCLUDED', 256, 292);
  g.fillStyle = INK; g.font = `900 22px ${FONT}`; g.fillText('BATU ASLI CALIFORNIA', 256, 338);
  g.lineWidth = 8; g.strokeStyle = INK; g.strokeRect(4, 4, 504, 376);
  return tex(c);
};
const statSignTex = (top: string, num: string, sub: string) => {
  const c = cv(512, 384), g = c.getContext('2d')!;
  g.fillStyle = '#2f3a3a'; g.fillRect(0, 0, 512, 384);
  g.fillStyle = '#f2c23a'; g.fillRect(0, 0, 512, 66);
  g.fillStyle = INK; g.textAlign = 'center'; g.font = `900 34px ${FONT}`; g.fillText(top, 256, 48);
  g.fillStyle = '#f6ecd2'; g.font = `900 96px ${FONT}`; g.fillText(num, 256, 196);
  g.fillStyle = '#f2c23a'; g.font = `900 34px ${FONT}`; g.fillText(sub, 256, 268);
  g.fillStyle = '#8fae9c'; g.font = `900 20px ${FONT}`; g.fillText('PET ROCK INTERNATIONAL · 1975', 256, 338);
  g.lineWidth = 7; g.strokeStyle = '#f2c23a'; g.strokeRect(4, 4, 504, 376);
  return tex(c);
};
const newspaperTex = () => {
  const c = cv(512, 384), g = c.getContext('2d')!;
  g.fillStyle = '#efe6d0'; g.fillRect(0, 0, 512, 384);
  g.fillStyle = INK; g.textAlign = 'center'; g.font = `900 24px ${FONT}`; g.fillText('THE CALIFORNIA POST', 256, 32);
  g.fillRect(20, 44, 472, 4);
  g.font = `900 56px ${FONT}`; g.fillText('PET ROCK', 256, 108); g.fillText('CRAZE!', 256, 162);
  g.font = `900 18px ${FONT}`; g.fillText('NATION GOES CRAZY FOR A ROCK IN A BOX', 256, 194);
  g.fillStyle = '#8d8d86'; g.fillRect(28, 212, 190, 130); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(28, 212, 190, 130);
  g.fillStyle = '#9a917c'; for (let r = 0; r < 9; r++) g.fillRect(238, 216 + r * 15, 246, 7);
  g.fillStyle = '#b23a22'; g.font = `900 22px ${FONT}`; g.fillText('$3.95 · MILLIONS SOLD', 256, 366);
  return tex(c);
};
const cityTex = () => {
  const c = cv(512, 512), g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#6f74c0'); gr.addColorStop(0.55, '#e08a84'); gr.addColorStop(1, '#ffc884');
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  let s = 5; const rnd = () => ((s = (s * 16807 + 9) % 2147483647) / 2147483647);
  for (let layer = 0; layer < 2; layer++) {
    const base = layer ? '#5a4a68' : '#7a6078', top = layer ? 130 : 210;
    for (let x = 0; x < 512; x += layer ? 28 : 42) {
      const h = 60 + rnd() * (layer ? 150 : 120); g.fillStyle = base; g.fillRect(x, 512 - top - h, (layer ? 26 : 40) + 4, h + top);
      if (layer) { g.fillStyle = 'rgba(255,220,140,.55)'; for (let wy = 0; wy < h - 20; wy += 18) for (let wx = 0; wx < 18; wx += 9) if (rnd() > 0.45) g.fillRect(x + 4 + wx, 512 - top - h + 12 + wy, 4, 7); }
    }
  }
  g.fillStyle = 'rgba(255,240,190,.5)'; g.fillRect(0, 330, 512, 4);
  return tex(c);
};
const posterTex = (l1: string, l2: string, bg: string) => {
  const c = cv(384, 512), g = c.getContext('2d')!;
  g.fillStyle = bg; g.fillRect(0, 0, 384, 512);
  g.fillStyle = '#f6ecd2'; g.textAlign = 'center'; g.font = `900 52px ${FONT}`; g.fillText(l1, 192, 92);
  g.save(); g.translate(192, 246); g.beginPath(); g.moveTo(-88, 20); g.lineTo(-62, -42); g.lineTo(0, -74); g.lineTo(66, -52); g.lineTo(96, 10); g.lineTo(70, 62); g.lineTo(-18, 80); g.lineTo(-74, 54); g.closePath(); g.fillStyle = '#8d8d86'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.restore();
  g.fillStyle = '#f2c23a'; g.font = `900 38px ${FONT}`; g.fillText(l2, 192, 398);
  g.fillStyle = '#f6ecd2'; g.font = `900 24px ${FONT}`; g.fillText('A PET YOU CAN KEEP', 192, 446); g.fillText('IN YOUR POCKET!', 192, 476);
  return tex(c);
};

// ---------- geometry ----------
const boxG = new THREE.BoxGeometry(1, 1, 1);
const planeG = new THREE.PlaneGeometry(1, 1);
const cylG = new THREE.CylinderGeometry(1, 1, 1, 14);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 18);
const sphG = new THREE.SphereGeometry(1, 12, 9);
const circG = new THREE.CircleGeometry(1, 24);
const coneG = new THREE.CylinderGeometry(0.32, 1, 1, 18, 1, true);
const rockG = new THREE.IcosahedronGeometry(1, 1);
const _m4 = new THREE.Matrix4(), _q4 = new THREE.Quaternion(), _e4 = new THREE.Euler();
const place = (g: THREE.BufferGeometry, p: V3, s: V3, r: V3 = [0, 0, 0]) => { const c = g.clone(); _m4.compose(new THREE.Vector3(...p), _q4.setFromEuler(_e4.set(r[0], r[1], r[2])), new THREE.Vector3(...s)); c.applyMatrix4(_m4); return c; };

type BoxP = {m: THREE.Material; p: V3; s: V3; r?: V3; noSh?: boolean; noRc?: boolean; g?: THREE.BufferGeometry};
const Bx: React.FC<BoxP> = ({m, p, s, r = [0, 0, 0], noSh, noRc, g = boxG}) => (
  <mesh geometry={g} material={m} position={p} rotation={r} scale={s} castShadow={!noSh} receiveShadow={!noRc} />
);
const Pl: React.FC<{m: THREE.Material; p: V3; s: [number, number] | number; r?: V3; ds?: boolean}> = ({m, p, s, r = [0, 0, 0], ds = false}) => (
  <mesh geometry={planeG} material={m} position={p} rotation={r} scale={typeof s === 'number' ? [s, s, 1] : [s[0], s[1], 1]} />
);

// ---------- materials ----------
function useMats() {
  return useMemo(() => {
    const toon = lookToon;
    const woodT = drawWood('#a87446', {planks: 5, seed: 8}); woodT.repeat.set(3, 3);
    const woodDT = drawWood('#6e3b22', {planks: 4, seed: 12}); woodDT.repeat.set(2, 2);
    const woodLT = drawWood('#c9945a', {planks: 4, seed: 4}); woodLT.repeat.set(3, 2);
    const panel = panelTex();
    const card = cardboardTex(); card.repeat.set(2, 2);
    const sand = sandTex();
    const shag = shagTex();
    const wallTile = drawTiles(); wallTile.repeat.set(5, 10);
    const walkTex = drawSidewalk(); walkTex.repeat.set(6, 8);
    const peg = drawPegboard(); peg.repeat.set(2, 1);
    const brick = drawBrick('#a8502e', '#d8c9a8'); brick.repeat.set(3, 1.6);
    const label = boxLabelTex();
    const manual = manualTex();
    const price = priceTagTex();
    const news = newspaperTex();
    const skyDay = skyTex('day'), skyGold = skyTex('golden');
    return {
      // ground / walls
      floorWood: toon({map: woodT}), wood: toon({map: woodT}), woodD: toon({map: woodDT}), woodL: toon({map: woodLT}), panel: toon({map: panel}),
      wallCream: toon({color: '#e8c49a'}), wallTeal: toon({color: '#4f9a92'}), wallOlive: toon({color: '#7f8a4a'}),
      shag: toon({map: shag}), tile: toon({map: wallTile}), sidewalk: toon({map: walkTex}), asphalt: toon({color: '#5c5e6c'}),
      brick: toon({map: brick}), peg: toon({map: peg}), concrete: toon({color: '#9a968a'}), shopFloor: toon({color: '#d9c9a8'}),
      skyDay: new THREE.MeshBasicMaterial({map: skyDay, side: THREE.BackSide, fog: false}),
      skyGold: new THREE.MeshBasicMaterial({map: skyGold, side: THREE.BackSide, fog: false}),
      skyCapDay: new THREE.MeshBasicMaterial({color: LOOK_SKY.day.cap, side: THREE.DoubleSide, fog: false}),
      skyCapGold: new THREE.MeshBasicMaterial({color: LOOK_SKY.golden.cap, side: THREE.DoubleSide, fog: false}),
      city: new THREE.MeshBasicMaterial({map: cityTex()}),
      sand: toon({map: sand}), water: toon({map: waterTex()}), foam: toon({color: '#eaf7fb'}), wetSand: toon({color: '#c9a86c'}),
      // structure / furniture
      cream: toon({color: '#f4ecd2'}), white: toon({color: '#fbf7ea'}), paper: toon({color: '#efe6d0'}),
      red: toon({color: '#c8432a'}), orange: toon({color: '#d97a2e'}), mustard: toon({color: '#e0a83a'}),
      teal: toon({color: '#2f7e7a'}), turquoise: toon({color: '#4fb4a8'}), green: toon({color: '#4a7a3a'}),
      brown: toon({color: '#6a4830'}), chocolate: toon({color: '#4a2e1e'}), leather: toon({color: '#7a3e22'}),
      iron: toon({color: '#34303a'}), metal: toon({color: '#7a8088'}), chrome: toon({color: '#c9ccd0'}),
      brass: toon({color: '#cfa042', emissive: '#2a1a05'}),
      terracotta: toon({color: '#c46a3a'}), gold: toon({color: '#e5b23a', emissive: '#3a2406'}),
      rock: toon({color: '#8d8d86'}), rockD: toon({color: '#6f7069'}), stone: toon({color: '#b8b0a0'}),
      cardboard: toon({map: card}), tape: toon({color: '#c9a86a'}), straw: toon({color: '#e8c464'}),
      glass: new THREE.MeshBasicMaterial({color: '#dff4ff', transparent: true, opacity: 0.4, depthWrite: false, side: THREE.DoubleSide}),
      lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.55, 0.85)}),
      screen: new THREE.MeshBasicMaterial({color: '#9fc4c8'}),
      bulb: new THREE.MeshBasicMaterial({map: drawBulb(), transparent: true, alphaTest: 0.4, side: THREE.DoubleSide, color: new THREE.Color(1.7, 1.5, 0.9)}),
      // printed
      boxLabel: new THREE.MeshToonMaterial({gradientMap: ramp, map: label}), manual: new THREE.MeshToonMaterial({gradientMap: ramp, map: manual}),
      price: new THREE.MeshToonMaterial({gradientMap: ramp, map: price}), news: new THREE.MeshToonMaterial({gradientMap: ramp, map: news}),
      storeSign: new THREE.MeshToonMaterial({gradientMap: ramp, map: drawPlaque([['PET ROCK', 2.2, '#f6e7b4'], ['ONLY $3.95', 1.1, '#f2c23a']], {w: 1024, h: 320, bg: '#b23a22', border: '#f2c23a', inner: '#f6e7b4', rivets: true})}),
      beachSign: new THREE.MeshToonMaterial({gradientMap: ramp, map: drawPlaque([['BATU PANTAI', 1.8, '#f6e7b4'], ['PILIH SENDIRI · 1 SEN', 0.9, '#f2c23a']], {w: 1024, h: 384, bg: '#2f6e64', border: '#f2c23a', inner: '#f6e7b4'})}),
      endSign: new THREE.MeshToonMaterial({gradientMap: ramp, map: drawPlaque([['PET ROCK', 2.0, '#f6e7b4'], ['SATU-SATUNYA HEWAN', 0.8, '#f2c23a'], ['YANG TIDAK PERNAH MATI', 0.8, '#f2c23a']], {w: 1024, h: 512, bg: '#b23a22', border: '#f6e7b4', inner: '#f2c23a'})}),
      daySign: new THREE.MeshToonMaterial({gradientMap: ramp, map: statSignTex('PENJUALAN', '10.000', 'KOTAK / HARI')}),
      countSign: new THREE.MeshToonMaterial({gradientMap: ramp, map: statSignTex('TOTAL TERJUAL', '1.500.000', 'BATU KECIL')}),
      poster1: new THREE.MeshToonMaterial({gradientMap: ramp, map: posterTex('PET ROCK', 'AS SEEN ON TV', '#b23a22')}),
      poster2: new THREE.MeshToonMaterial({gradientMap: ramp, map: posterTex('BATU AJAIB', '$3.95', '#2f6e64')}),
      open: new THREE.MeshToonMaterial({gradientMap: ramp, map: drawPlaque([['BUKA', 1.1, '#f6e7b4'], ['9 - 9', 0.7, '#f2c23a']], {w: 512, h: 320, bg: '#b23a22', border: '#f6e7b4'})}),
      sold: new THREE.MeshToonMaterial({gradientMap: ramp, map: drawPlaque([['PET ROCK', 1.6, '#f6e7b4'], ['TERJUAL', 1.2, '#f2c23a']], {w: 512, h: 320, bg: '#2f3a3a', border: '#f2c23a'})}),
    };
  }, []);
}
export type Mats = ReturnType<typeof useMats>;
export {useMats};

// ---------- hero props ----------
export const Rock: React.FC<{m: Mats; p: V3; sc?: number; ry?: number; flat?: boolean}> = ({m, p, sc = 1, ry = 0, flat}) => (
  <mesh geometry={rockG} material={m.rock} position={p} rotation={[0.16, ry, 0.08]} scale={[0.24 * sc, (flat ? 0.12 : 0.17) * sc, 0.18 * sc]} castShadow receiveShadow />
);
export const PetBox: React.FC<{m: Mats; p: V3; ry?: number; sc?: number; open?: boolean; straw?: boolean; rock?: boolean; noLabel?: boolean}> = ({m, p, ry = 0, sc = 1, open, straw, rock, noLabel}) => (
  <group position={p} rotation={[0, ry, 0]} scale={sc}>
    <mesh geometry={boxG} material={m.cardboard} position={[0, 0.26, 0]} scale={[0.8, 0.52, 0.6]} castShadow receiveShadow />
    {!noLabel && <Pl m={m.boxLabel} p={[0, 0.28, 0.303]} s={[0.62, 0.42]} />}
    {!noLabel && <Pl m={m.boxLabel} p={[0, 0.28, -0.303]} s={[0.62, 0.42]} r={[0, Math.PI, 0]} />}
    <Bx m={m.tape} p={[0, 0.53, 0]} s={[0.16, 0.012, 0.61]} noSh />
    {/* air holes on the short sides */}
    {[-0.18, 0, 0.18].map((z, i) => <React.Fragment key={i}>
      <Bx m={m.rockD} p={[0.402, 0.36, z]} s={[0.012, 0.035, 0.035]} noSh />
      <Bx m={m.rockD} p={[-0.402, 0.36, z]} s={[0.012, 0.035, 0.035]} noSh />
    </React.Fragment>)}
    {open && <>
      {[-1, 1].map((s) => <Bx key={s} m={m.cardboard} p={[s * 0.21, 0.60, 0]} s={[0.4, 0.02, 0.62]} r={[0, 0, s * 0.55]} />)}
      <Bx m={m.straw} p={[0, 0.5, 0]} s={[0.66, 0.06, 0.48]} noSh />
      {straw && [-0.24, -0.08, 0.1, 0.25].map((x, i) => <Bx key={i} m={m.straw} p={[x, 0.55, 0.08 + (i % 2) * 0.06]} s={[0.18, 0.018, 0.026]} r={[0, i - 1.5, 0.2 * (i % 2 ? 1 : -1)]} noSh />)}
      {rock && <Rock m={m} p={[0, 0.58, 0.02]} sc={0.9} />}
    </>}
  </group>
);
export const Manual: React.FC<{m: Mats; p: V3; ry?: number; sc?: number; lying?: boolean}> = ({m, p, ry = 0, sc = 1, lying}) => (
  <group position={p} rotation={[0, ry, 0]} scale={sc}>
    {lying ? <>
      <Bx m={m.cream} p={[0, 0.02, 0]} s={[0.3, 0.04, 0.4]} />
      <Pl m={m.manual} p={[0, 0.041, 0]} s={[0.28, 0.37]} r={[-Math.PI / 2, 0, 0]} />
    </> : <>
      <Bx m={m.cream} p={[0, 0.2, 0]} s={[0.3, 0.4, 0.04]} />
      <Pl m={m.manual} p={[0, 0.2, 0.021]} s={[0.27, 0.37]} />
    </>}
  </group>
);
export const Sign: React.FC<{m: Mats; p: V3; mat: THREE.Material; w?: number; h?: number; ry?: number; post?: number; y?: number}> = ({m, p, mat, w = 1.6, h = 0.7, ry = 0, post = 1, y = 1.4}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <Bx m={m.woodD} p={[0, y + 0.08, 0]} s={[w + 0.1, h + 0.1, 0.08]} />
    <Pl m={mat} p={[0, y + 0.08, 0.045]} s={[w, h]} />
    <Pl m={mat} p={[0, y + 0.08, -0.045]} s={[w, h]} r={[0, Math.PI, 0]} />
    {post > 0 && [-w * 0.36, w * 0.36].map((x, i) => <Bx key={i} m={m.iron} p={[x, (y + 0.08) / 2, 0]} s={[0.06, y + 0.08, 0.06]} />)}
  </group>
);
const LampPost: React.FC<{m: Mats; p: V3; h?: number}> = ({m, p, h = 3.1}) => (
  <group position={p}>
    <Bx m={m.iron} p={[0, h / 2, 0]} s={[0.08, h, 0.08]} />
    <Bx m={m.iron} p={[0, h + 0.05, 0]} s={[0.5, 0.08, 0.08]} />
    <Bx m={m.lamp} p={[0, h - 0.05, 0]} s={[0.22, 0.28, 0.22]} noSh />
  </group>
);
const Palm: React.FC<{m: Mats; p: V3; sc?: number; f?: number}> = ({m, p, sc = 1, f = 0}) => {
  const sway = Math.sin(f * 0.04 + p[0]) * 0.05;
  return (
    <group position={p} scale={sc}>
      {[[0.04, 0.4, 0.17, -0.08], [0.16, 1.1, 0.14, -0.16], [0.34, 1.75, 0.11, -0.2], [0.52, 2.35, 0.09, -0.14]].map(([x, y, r, rz], i) => (
        <Bx key={i} m={m.brown} g={cyl16} p={[x, y, 0]} s={[r, 0.72, r]} r={[0, 0, rz]} />
      ))}
      {Array.from({length: 7}, (_, i) => { const a = (i / 7) * Math.PI * 2 + sway; return (
        <group key={i} position={[0.58, 2.72, 0]} rotation={[0, a, 0]}>
          <Bx m={m.green} p={[0.55, -0.08, 0]} s={[1.1, 0.05, 0.28]} r={[0, 0, -0.26 - (i % 2) * 0.12]} />
        </group>); })}
      {[0.1, -0.12].map((x, i) => <mesh key={i} geometry={sphG} material={m.brown} position={[0.55 + x, 2.62, 0.08 * i]} scale={0.11} />)}
    </group>
  );
};

// ---------- 1. STUDIO: 1975 TV product stage ----------
export const Studio: React.FC<{m: Mats; f: number; tod: Tod; secret: boolean}> = ({m, f, tod, secret}) => (
  <group>
    <Pl m={m.teal} p={[STUDIO.cx, 0, 7.5]} s={[18, 20]} r={[-Math.PI / 2, 0, 0]} />
    <Pl m={m.shag} p={[STUDIO.cx, 0.012, 6.4]} s={[7.2, 5.6]} r={[-Math.PI / 2, 0, 0]} />
    <Bx m={m.orange} p={[STUDIO.cx, 2.6, -0.72]} s={[12.4, 5.4, 0.24]} />
    {[-4.4, -2.9, 2.9, 4.4].map((x, i) => <Bx key={i} m={m.red} p={[STUDIO.cx + x, 2.6, -0.56]} s={[0.55, 5.3, 0.1]} />)}
    <Bx m={m.mustard} p={[STUDIO.cx, 3.05, -0.52]} s={[5.6, 0.1, 0.12]} />
    <Pl m={m.storeSign} p={[STUDIO.cx, 4.0, -0.46]} s={[4.4, 1.38]} />
    {/* sunburst behind the pedestal */}
    {Array.from({length: 14}, (_, i) => { const a = (i / 14) * Math.PI * 2; return <Bx key={i} m={m.gold} p={[STUDIO.cx + Math.cos(a) * 1.9, 2.15 + Math.sin(a) * 1.9, -0.4]} s={[0.52, 0.1, 0.08]} r={[0, 0, a]} noSh />; })}
    <mesh geometry={circG} material={m.mustard} position={[STUDIO.cx, 2.15, -0.38]} scale={1.25} />
    {/* podium + hero box */}
    <Bx m={m.woodD} g={cylG} p={[STUDIO.cx, 0.47, 5.1]} s={[0.72, 0.94, 0.72]} />
    <Bx m={m.gold} g={cylG} p={[STUDIO.cx, 0.95, 5.1]} s={[0.8, 0.07, 0.8]} />
    <Pl m={m.teal} p={[STUDIO.cx, 0.5, 5.82]} s={[0.8, 0.8]} />
    <PetBox m={m} p={[STUDIO.cx, 0.99, 5.1]} sc={1.14} open={false} />
    {/* side rock pedestal */}
    <Bx m={m.woodD} g={cylG} p={[STUDIO.rockPed[0], 0.48, STUDIO.rockPed[2]]} s={[0.42, 0.96, 0.42]} />
    <Bx m={m.gold} g={cylG} p={[STUDIO.rockPed[0], 0.97, STUDIO.rockPed[2]]} s={[0.48, 0.06, 0.48]} />
    <Rock m={m} p={[STUDIO.rockPed[0], 1.08, STUDIO.rockPed[2]]} sc={1.3} />
    {/* price easel */}
    <Sign m={m} p={[STUDIO.price[0], 0, STUDIO.price[2]]} mat={m.price} w={1.0} h={0.75} ry={-0.25} post={0} y={0.78} />
    <Bx m={m.iron} p={[STUDIO.price[0], 0.36, STUDIO.price[2]]} s={[0.06, 0.72, 0.06]} />
    {/* side spot cans */}
    {[-5.3, 5.3].map((x, i) => <group key={i} position={[STUDIO.cx + x, 0, 1.0]}>
      <Bx m={m.iron} p={[0, 0.1, 0]} s={[0.5, 0.2, 0.5]} />
      <Bx m={m.iron} g={cylG} p={[0, 1.3, 0]} s={[0.16, 2.4, 0.16]} />
      <Bx m={m.iron} g={cylG} p={[0, 2.55, 0]} s={[0.28, 0.4, 0.28]} r={[0.4, 0, 0]} />
      <Bx m={m.lamp} g={cylG} p={[0, 2.55, 0.2]} s={[0.22, 0.03, 0.22]} r={[0.4, 0, 0]} noSh />
    </group>)}
    {secret && <Pl m={m.poster1} p={[STUDIO.cx - 4.9, 2.1, -0.44]} s={[1.5, 2.0]} />}
    {secret && <Pl m={m.poster2} p={[STUDIO.cx + 4.9, 2.1, -0.44]} s={[1.5, 2.0]} />}
  </group>
);

// ---------- 2. BEACH: 1975 California strand + rock shack ----------
export const Beach: React.FC<{m: Mats; f: number; tod: Tod; mode: 'buy' | 'end'}> = ({m, f, tod, mode}) => (
  <group>
    <mesh geometry={planeG} material={m.sand} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 2]} scale={[64, 52, 1]} receiveShadow />
    <mesh geometry={planeG} material={m.water} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, -18]} scale={[100, 32, 1]} />
    <Bx m={m.wetSand} p={[0, -0.04, -5.4]} s={[60, 0.08, 2.2]} noSh />
    {[-7.8, -6.2, -4.9].map((z, i) => <Bx key={i} m={m.foam} p={[Math.sin(f * 0.04 + i) * 1.4, -0.02, z]} s={[26 - i * 4, 0.03, 0.22 + i * 0.08]} noSh />)}
    {/* sky dome + horizon */}
    <mesh material={tod === 'golden' ? m.skyGold : m.skyDay} position={[0, 10, 0]}><cylinderGeometry args={[70, 70, 80, 24, 1, true]} /></mesh>
    <mesh material={tod === 'golden' ? m.skyCapGold : m.skyCapDay} position={[0, 50, 0]} rotation={[Math.PI / 2, 0, 0]}><circleGeometry args={[70, 24]} /></mesh>
    {[[-22, -30, 9, 3.8], [17, -32, 12, 4.8]].map(([x, z, r, h], i) => <mesh key={i} geometry={sphG} material={m.rockD} position={[x, -0.4, z]} scale={[r, h, r * 0.5]} />)}
    {/* beach shack */}
    <group position={[BEACH.shack[0], 0, BEACH.shack[2]]}>
      <Bx m={m.woodL} p={[0, 1.25, -1.3]} s={[4.6, 2.5, 0.18]} />
      <Bx m={m.wood} p={[-2.2, 1.25, -0.1]} s={[0.16, 2.5, 2.6]} />
      <Bx m={m.wood} p={[2.2, 1.25, -0.1]} s={[0.16, 2.5, 2.6]} />
      {[-2, 0, 2].map((x, i) => <Bx key={i} m={m.woodD} p={[x, 2.62, -0.25]} s={[0.16, 0.24, 2.9]} />)}
      <Bx m={m.woodD} p={[0, 2.85, 0.9]} s={[5.0, 0.16, 0.18]} />
      <Bx m={m.mustard} p={[0, 2.62, 0.5]} s={[4.8, 0.1, 2.6]} r={[0.18, 0, 0]} />
      <Sign m={m} p={[0, 0, 1.2]} mat={m.beachSign} w={2.7} h={0.9} y={2.9} post={0} />
      <Bx m={m.woodL} p={[0, 0.76, 0.9]} s={[4.3, 0.12, 0.9]} />
      <Bx m={m.wood} p={[0, 0.38, 0.9]} s={[4.3, 0.76, 0.8]} />
      <Bx m={m.cream} p={[0, 0.83, 0.9]} s={[4.4, 0.06, 0.98]} />
      {[-1.9, 1.9].map((x) => <Bx key={x} m={m.woodD} p={[x, 1.9, 1.3]} s={[0.14, 1.9, 0.14]} />)}
      <Bx m={m.iron} p={[0, 2.98, 1.32]} s={[4.5, 0.05, 0.05]} />
      {[-1.7, -0.6, 0.5, 1.6].map((x, i) => <mesh key={i} geometry={sphG} material={m.white} position={[x, 1.02, 0.65]} scale={0.09} />)}
      {/* hanging pennants */}
      {Array.from({length: 7}, (_, i) => <Bx key={i} m={i % 2 ? m.red : m.cream} p={[-1.8 + i * 0.6, 2.78, 1.3]} s={[0.1, 0.02, 0.3]} r={[0, 0, 0.5]} noSh />)}
    </group>
    <Palm m={m} p={[-7.2, 0, 1.4]} sc={1.15} f={f} />
    <Palm m={m} p={[-8.6, 0, 5.8]} sc={0.9} f={f + 30} />
    {/* umbrella + blanket */}
    <group position={[-4.4, 0, 7.6]}>
      <Bx m={m.iron} p={[0, 1.1, 0]} s={[0.05, 2.2, 0.05]} />
      <Bx m={m.red} g={coneG} p={[0, 2.15, 0]} s={[2.2, 0.55, 2.2]} noRc />
      <Pl m={m.cream} p={[0.7, 0.01, 0.3]} s={[2.0, 1.5]} r={[-Math.PI / 2, 0, 0.2]} />
    </group>
    <Rock m={m} p={[-2.6, 0.16, 8.1]} sc={1.1} />
    <Rock m={m} p={[-1.9, 0.12, 8.5]} sc={0.7} flat />
    {/* crate of beach rocks in front of the counter */}
    <group position={[BEACH.rockCrate[0], 0, BEACH.rockCrate[2]]}>
      <Bx m={m.wood} p={[0, 0.26, 0]} s={[0.9, 0.52, 0.7]} />
      {[-0.28, -0.1, 0.1, 0.28].map((x, i) => <Rock key={i} m={m} p={[x, 0.58, (i % 2) * 0.16 - 0.08]} sc={0.62} flat />)}
      <Pl m={m.beachSign} p={[0, 0.36, 0.36]} s={[0.55, 0.24]} />
    </group>
    <Bx m={m.brass} g={cylG} p={[BEACH.penny[0], BEACH.penny[1], BEACH.penny[2]]} s={[0.1, 0.02, 0.1]} />
    {mode === 'end' && <>
      <Bx m={m.wood} p={[BEACH.endCrate[0], 0.24, BEACH.endCrate[2]]} s={[1.0, 0.48, 0.8]} />
      <PetBox m={m} p={[BEACH.endBox[0], BEACH.endBox[1] - 0.36, BEACH.endBox[2]]} sc={1.05} open straw rock />
      <Sign m={m} p={[BEACH.endSign[0], 0, BEACH.endSign[2]]} mat={m.endSign} w={2.2} h={1.2} ry={0.18} post={1} y={1.5} />
      <Rock m={m} p={[BEACH.endCrate[0] - 1.15, 0.15, 6.4]} sc={0.9} flat />
    </>}
  </group>
);

// ---------- 3. LIVING: 1975 conversation pit ----------
export const Living: React.FC<{m: Mats; f: number; shot: string}> = ({m, f, shot}) => (
  <group>
    <Pl m={m.floorWood} p={[LIVING.cx, 0, 7.5]} s={[12.6, 17]} r={[-Math.PI / 2, 0, 0]} />
    <Pl m={m.shag} p={[LIVING.cx, 0.014, 4.9]} s={[8.6, 7.2]} r={[-Math.PI / 2, 0, 0]} />
    <Bx m={m.panel} p={[LIVING.cx, 1.7, -0.62]} s={[12.2, 3.4, 0.22]} />
    <Bx m={m.panel} p={[LIVING.cx - 6, 1.7, 3.4]} s={[0.22, 3.4, 8.2]} />
    <Bx m={m.panel} p={[LIVING.cx + 6, 1.7, 3.4]} s={[0.22, 3.4, 8.2]} />
    {/* fireplace */}
    <group position={[LIVING.fireplace[0], 0, LIVING.fireplace[2]]}>
      <Bx m={m.brick} p={[0, 1.55, 0]} s={[2.8, 3.1, 0.72]} />
      <Bx m={m.chocolate} p={[0, 0.58, 0.34]} s={[1.5, 1.0, 0.08]} noSh />
      <Bx m={m.orange} p={[0, 0.55, 0.28]} s={[1.1, 0.5, 0.16]} noSh />
      {[-0.32, -0.08, 0.16, 0.34].map((x, i) => <Bx key={i} m={m.chocolate} g={cylG} p={[x, 0.24, 0.5]} s={[0.08, 0.5, 0.08]} r={[0.2, 0, 1.35 + i * 0.1]} />)}
      <Bx m={m.wood} p={[0, 1.2, 0.42]} s={[2.2, 0.14, 0.4]} />
      <mesh geometry={circG} material={m.rockD} position={[0, 2.05, 0.37]} scale={0.62} />
      <Bx m={m.gold} p={[0, 2.05, 0.36]} s={[1.4, 1.4, 0.06]} noSh />
      <mesh geometry={circG} material={m.rock} position={[0, 2.05, 0.41]} scale={0.5} />
    </group>
    {/* sofa */}
    <group position={[LIVING.sofa[0], 0, LIVING.sofa[2]]}>
      <Bx m={m.leather} p={[0, 0.35, 0]} s={[3.0, 0.5, 1.15]} />
      <Bx m={m.orange} p={[0, 0.62, 0.1]} s={[2.7, 0.2, 0.9]} />
      <Bx m={m.leather} p={[0, 0.82, -0.36]} s={[3.0, 0.8, 0.28]} />
      {[-1.4, 1.4].map((x) => <Bx key={x} m={m.leather} p={[x, 0.66, 0]} s={[0.2, 0.72, 1.15]} />)}
      {[-0.9, 0, 0.9].map((x, i) => <Bx key={i} m={i === 1 ? m.mustard : m.cream} p={[x, 0.82, 0.1]} s={[0.55, 0.36, 0.14]} r={[0.25, 0, 0]} />)}
      {[-1.2, 1.2].map((x) => <Bx key={x} m={m.woodD} p={[x, 0.1, 0]} s={[0.12, 0.2, 0.12]} />)}
    </group>
    {/* TV console */}
    <group position={[LIVING.tv[0], 0, LIVING.tv[2]]}>
      <Bx m={m.wood} p={[0, 0.34, 0]} s={[1.7, 0.68, 0.7]} />
      <Bx m={m.woodD} p={[0, 0.66, 0]} s={[1.76, 0.05, 0.76]} />
      <Bx m={m.woodD} p={[0, 0.95, -0.06]} s={[1.24, 0.66, 0.34]} />
      <Bx m={m.screen} p={[0, 0.97, 0.12]} s={[0.92, 0.5, 0.02]} noSh />
      <Bx m={m.iron} p={[0.44, 0.97, 0.13]} s={[0.12, 0.5, 0.02]} noSh />
      {[-0.3, 0.05].map((x, i) => <Bx key={i} m={m.iron} p={[x, 1.42, -0.06]} s={[0.03, 0.55, 0.03]} r={[0, 0, i ? 0.25 : -0.25]} />)}
      <Bx m={m.rockD} p={[0, 1.34, 0]} s={[0.5, 0.02, 0.02]} />
      {[-0.55, 0.55].map((x) => <Bx key={x} m={m.woodD} p={[x, 0.06, 0.28]} s={[0.12, 0.12, 0.12]} />)}
    </group>
    {/* armchair */}
    <group position={[LIVING.armchair[0], 0, LIVING.armchair[2]]} rotation={[0, -0.6, 0]}>
      <Bx m={m.orange} p={[0, 0.36, 0]} s={[0.95, 0.5, 0.9]} />
      <Bx m={m.orange} p={[0, 0.76, -0.32]} s={[0.95, 0.72, 0.24]} />
      {[-0.48, 0.48].map((x) => <Bx key={x} m={m.orange} p={[x, 0.55, 0]} s={[0.18, 0.5, 0.9]} />)}
      {[-0.32, 0.32].map((x) => <Bx key={x} m={m.woodD} p={[x, 0.08, 0.3]} s={[0.08, 0.16, 0.08]} />)}
    </group>
    {/* side table + lamp */}
    <group position={[LIVING.sideTable[0], 0, LIVING.sideTable[2]]}>
      <Bx m={m.wood} g={cylG} p={[0, 0.5, 0]} s={[0.62, 0.06, 0.62]} />
      <Bx m={m.woodD} p={[0, 0.24, 0]} s={[0.08, 0.48, 0.08]} />
      <Bx m={m.woodD} p={[0, 0.03, 0]} s={[0.42, 0.06, 0.42]} />
      <Bx m={m.mustard} g={coneG} p={[0, 1.12, 0]} s={[0.62, 0.45, 0.62]} noRc />
      <Bx m={m.brass} p={[0, 0.72, 0]} s={[0.04, 0.5, 0.04]} />
      <Bx m={m.lamp} p={[0, 0.98, 0]} s={[0.1, 0.1, 0.1]} noSh />
    </group>
    {/* coffee table */}
    <group position={[LIVING.coffee[0], 0, LIVING.coffee[2]]}>
      <Bx m={m.wood} p={[0, 0.34, 0]} s={[2.2, 0.08, 1.0]} />
      <Bx m={m.woodD} p={[0, 0.16, 0]} s={[1.9, 0.06, 0.72]} />
      {[-0.9, 0.9].map((x) => <Bx key={x} m={m.woodD} p={[x, 0.16, 0]} s={[0.08, 0.32, 0.08]} />)}
      <Bx m={m.mustard} p={[0.35, 0.41, 0.1]} s={[0.42, 0.04, 0.32]} />
      <Bx m={m.cream} p={[-0.35, 0.41, -0.05]} s={[0.4, 0.03, 0.3]} />
      <Bx m={m.orange} p={[1.2, 0.09, 0]} s={[0.5, 0.18, 0.5]} r={[0, 0, 0.2]} />
      {[0.25, -0.25].map((x, i) => <Bx key={i} m={m.woodD} p={[x * 5.1, 0.06, 0.45]} s={[0.08, 0.12, 0.08]} />)}
    </group>
    {/* demo table for the rock pitch / training */}
    {['idea', 'trick'].includes(shot) && <group position={[LIVING.demo[0], 0, LIVING.demo[2]]}>
      <Bx m={m.wood} p={[0, 0.78, 0]} s={[2.1, 0.08, 0.76]} />
      <Bx m={m.woodD} p={[0, 0.45, 0]} s={[0.1, 0.68, 0.1]} />
      <Bx m={m.woodD} p={[0, 0.04, 0]} s={[0.9, 0.08, 0.55]} />
      <Pl m={m.cream} p={[0, 0.825, 0]} s={[0.56, 0.4]} r={[-Math.PI / 2, 0, 0]} />
      <Rock m={m} p={[0.12, 0.92, 0.03]} sc={1.05} flat />
      {shot === 'trick' && <Manual m={m} p={[-0.62, 0.83, 0.02]} ry={0.35} sc={0.8} lying />}
      {shot === 'trick' && <Bx m={m.cream} p={[0.66, 0.84, -0.12]} s={[0.34, 0.02, 0.24]} r={[0, -0.3, 0]} />}
    </group>}
    {/* pet-care stations for the joke */}
    {shot === 'joke' && <>
      <PetStation m={m} p={LIVING.bowl} kind="bowl" />
      <PetStation m={m} p={LIVING.tub} kind="tub" />
      <PetStation m={m} p={LIVING.litter} kind="litter" />
    </>}
    {/* wall decor */}
    <Pl m={m.poster2} p={[LIVING.cx + 3.2, 2.0, -0.49]} s={[1.2, 1.6]} />
    <Bx m={m.orange} p={[LIVING.cx - 3.3, 2.0, -0.49]} s={[1.1, 0.75, 0.05]} noSh />
    <Bx m={m.cream} p={[LIVING.cx - 3.3, 2.0, -0.45]} s={[0.95, 0.6, 0.02]} noSh />
    <mesh geometry={circG} material={m.mustard} position={[LIVING.cx + 5.4, 2.5, -0.48]} scale={0.32} />
  </group>
);
const PetStation: React.FC<{m: Mats; p: V3; kind: 'bowl' | 'tub' | 'litter'}> = ({m, p, kind}) => (
  <group position={p}>
    {kind === 'bowl' && <>
      <Bx m={m.red} g={cylG} p={[0, 0.11, 0]} s={[0.52, 0.22, 0.52]} />
      <Bx m={m.rockD} g={cylG} p={[0, 0.17, 0]} s={[0.4, 0.06, 0.4]} noSh />
      {[-0.12, 0.1].map((x, i) => <mesh key={i} geometry={sphG} material={m.brown} position={[x, 0.2, 0.05 - i * 0.1]} scale={0.08} />)}
      <Bx m={m.cream} p={[0.4, 0.3, 0.2]} s={[0.16, 0.22, 0.02]} r={[0, -0.4, 0]} noSh />
    </>}
    {kind === 'tub' && <>
      <Bx m={m.cream} p={[0, 0.18, 0]} s={[0.95, 0.34, 0.6]} />
      <Bx m={m.turquoise} p={[0, 0.3, 0]} s={[0.82, 0.08, 0.48]} noSh />
      <Bx m={m.chrome} p={[0.38, 0.55, 0]} s={[0.04, 0.34, 0.04]} />
      <Bx m={m.chrome} p={[0.38, 0.72, 0]} s={[0.2, 0.04, 0.04]} />
      {Array.from({length: 5}, (_, i) => <mesh key={i} geometry={sphG} material={m.white} position={[-0.25 + i * 0.13, 0.38 + (i % 2) * 0.05, 0.05]} scale={0.06 + (i % 3) * 0.015} />)}
    </>}
    {kind === 'litter' && <>
      <Bx m={m.teal} p={[0, 0.14, 0]} s={[0.9, 0.28, 0.62]} />
      <Bx m={m.sand} p={[0, 0.25, 0.04]} s={[0.78, 0.06, 0.5]} noSh />
      <Bx m={m.cream} p={[0, 0.36, 0.28]} s={[0.28, 0.2, 0.02]} r={[-0.3, 0, 0]} noSh />
      <Bx m={m.iron} p={[0.36, 0.42, 0.1]} s={[0.02, 0.34, 0.02]} />
    </>}
  </group>
);

// ---------- 4. GARAGE: workshop ----------
export const Garage: React.FC<{m: Mats; f: number; shot: string}> = ({m, f, shot}) => (
  <group>
    <Pl m={m.concrete} p={[GARAGE.cx, 0, 7.5]} s={[12.4, 17]} r={[-Math.PI / 2, 0, 0]} />
    <Bx m={m.panel} p={[GARAGE.cx, 1.7, -0.62]} s={[12.2, 3.4, 0.22]} />
    <Bx m={m.wood} p={[GARAGE.cx - 6, 1.7, 3.4]} s={[0.22, 3.4, 8.2]} />
    <Bx m={m.wood} p={[GARAGE.cx + 6, 1.7, 3.4]} s={[0.22, 3.4, 8.2]} />
    {/* pegboard + tool wall */}
    <Pl m={m.peg} p={[GARAGE.cx, 1.8, -0.49]} s={[4.2, 2.0]} />
    <Bx m={m.woodD} p={[GARAGE.cx, 2.82, -0.45]} s={[4.4, 0.1, 0.1]} />
    <Bx m={m.woodD} p={[GARAGE.cx, 0.78, -0.45]} s={[4.4, 0.1, 0.1]} />
    {[-1.6, -0.9, -0.2, 0.5, 1.2, 1.8].map((x, i) => <group key={i}>
      <Bx m={m.iron} p={[GARAGE.cx + x, 1.6 + (i % 3) * 0.25, -0.4]} s={[0.05, 0.5, 0.04]} />
      {i % 2 === 0 ? <Bx m={m.chrome} p={[GARAGE.cx + x, 1.9 + (i % 3) * 0.25, -0.36]} s={[0.18, 0.08, 0.04]} /> : <mesh geometry={circG} material={m.iron} position={[GARAGE.cx + x, 1.9 + (i % 3) * 0.25, -0.36]} scale={0.09} />}
    </group>)}
    {/* workbench */}
    <group position={[GARAGE.bench[0], 0, GARAGE.bench[2]]}>
      <Bx m={m.wood} p={[0, 0.88, 0]} s={[4.0, 0.1, 1.0]} />
      <Bx m={m.woodD} p={[0, 0.42, 0]} s={[0.12, 0.84, 0.9]} />
      {[-1.85, 1.85].map((x) => <Bx key={x} m={m.woodD} p={[x, 0.42, 0]} s={[0.12, 0.84, 0.9]} />)}
      <Bx m={m.woodD} p={[0, 0.2, 0]} s={[3.8, 0.06, 0.8]} />
      <Bx m={m.red} p={[-1.25, 1.0, 0.1]} s={[0.42, 0.16, 0.24]} />
      <Bx m={m.iron} p={[-1.25, 1.1, 0.1]} s={[0.12, 0.14, 0.14]} />
      <Bx m={m.iron} p={[0.7, 1.0, 0.16]} s={[0.55, 0.06, 0.22]} />
      {[-0.2, 0.02, 0.24].map((x, i) => <Bx key={i} m={m.chrome} p={[0.7 + x, 1.05, 0.16]} s={[0.03, 0.1, 0.03]} />)}
      <Bx m={m.wood} p={[1.4, 1.02, 0]} s={[0.5, 0.22, 0.36]} />
      {Array.from({length: 6}, (_, i) => <Bx key={i} m={i % 2 ? m.cream : m.woodD} p={[-1.3 + i * 0.1, 1.13, -0.2]} s={[0.08, 0.18, 0.02]} r={[0, 0, 0.1 * (i - 3)]} noSh />)}
    </group>
    {/* hero table */}
    <group position={[GARAGE.table[0], 0, GARAGE.table[2]]}>
      <Bx m={m.woodL} p={[0, 0.8, 0]} s={[2.4, 0.1, 0.95]} />
      {[-1.0, 1.0].map((x) => <Bx key={x} m={m.woodD} p={[x, 0.4, 0]} s={[0.1, 0.8, 0.8]} />)}
      <Bx m={m.woodD} p={[0, 0.15, 0]} s={[2.0, 0.06, 0.7]} />
      {shot === 'box' && <>
        <PetBox m={m} p={[0, 0.86, 0]} sc={1.3} open straw rock />
        {Array.from({length: 7}, (_, i) => <Bx key={i} m={m.straw} p={[-0.8 + i * 0.26, 0.87, 0.45 + (i % 2) * 0.06]} s={[0.22, 0.014, 0.025]} r={[0, i * 0.6, 0]} noSh />)}
        <Bx m={m.cardboard} p={[0.95, 0.87, 0.3]} s={[0.36, 0.02, 0.5]} r={[0, 0.3, 0]} />
        <Bx m={m.tape} p={[-1.0, 0.9, -0.2]} s={[0.3, 0.06, 0.08]} r={[0, 0.4, 0]} noSh />
      </>}
      {shot === 'manual' && <>
        <Manual m={m} p={[-0.15, 0.86, 0.05]} ry={-0.25} sc={1.35} />
        <PetBox m={m} p={[0.85, 0.85, -0.2]} sc={0.9} open straw />
        <Bx m={m.cream} p={[-1.0, 0.86, 0.25]} s={[0.3, 0.02, 0.4]} r={[0, 0.2, 0]} noSh />
      </>}
      <Bx m={m.lamp} p={[0, 2.45, 0]} s={[0.3, 0.4, 0.3]} noSh />
      <Bx m={m.iron} p={[0, 2.9, 0]} s={[0.015, 0.9, 0.015]} />
    </group>
    {/* shelves left/right */}
    <Shelf m={m} p={[GARAGE.shelfL[0], 0, GARAGE.shelfL[2]]} ry={Math.PI / 2} />
    <Shelf m={m} p={[GARAGE.shelfR[0], 0, GARAGE.shelfR[2]]} ry={-Math.PI / 2} />
    {/* tyre stack + engine stand + flats */}
    <group position={[GARAGE.cx + 4.6, 0, 3.1]}>
      {[0.12, 0.34, 0.56].map((y) => <Bx key={y} m={m.iron} g={cylG} p={[0, y, 0]} s={[0.46, 0.2, 0.46]} />)}
    </group>
    <group position={[GARAGE.flats[0], 0, GARAGE.flats[2]]}>
      <Bx m={m.iron} p={[0, 0.45, 0]} s={[0.95, 0.9, 0.55]} />
      <Bx m={m.chrome} p={[0, 1.02, 0]} s={[0.55, 0.12, 0.35]} />
      <Bx m={m.iron} p={[0.42, 0.6, 0]} s={[0.06, 0.6, 0.06]} />
      <Bx m={m.rockD} p={[-0.2, 1.15, 0.06]} s={[0.2, 0.2, 0.2]} />
      <Bx m={m.chrome} p={[0, 0.72, 0.34]} s={[1.0, 0.06, 0.05]} />
    </group>
    <Bx m={m.cardboard} p={[GARAGE.cx + 4.9, 0.4, 5.1]} s={[0.7, 0.8, 0.6]} />
    <Bx m={m.cardboard} p={[GARAGE.cx + 4.3, 0.25, 5.5]} s={[0.6, 0.5, 0.5]} r={[0, 0.4, 0]} />
    <Pl m={m.poster1} p={[GARAGE.cx - 4.9, 2.0, -0.48]} s={[1.2, 1.6]} />
    <Bx m={m.woodD} p={[GARAGE.cx, 3.0, 3.6]} s={[2.6, 0.16, 3.0]} />
    {Array.from({length: 5}, (_, i) => <Pl m={m.lamp} key={i} p={[GARAGE.cx - 1.0 + i * 0.5, 2.92, 4.6]} s={[0.07, 0.5]} />)}
  </group>
);
const Shelf: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    {[0.25, 0.9, 1.55, 2.2].map((y) => <Bx key={y} m={m.woodD} p={[0, y, 0]} s={[0.5, 0.06, 2.6]} />)}
    {[-1.25, 1.25].map((z) => <Bx key={z} m={m.woodD} p={[0, 1.1, z]} s={[0.5, 2.2, 0.06]} />)}
    {[0.4, 1.0, 1.7, 2.35].map((y, r) => Array.from({length: 4}, (_, i) => <Bx key={i} m={i % 3 === 0 ? m.red : i % 3 === 1 ? m.cream : m.teal} p={[0, y, -1.0 + i * 0.62]} s={[0.34, 0.26, 0.3]} r={[0, (i % 2) * 0.3, 0]} />))}
  </group>
);

// ---------- 5. STORE: 1975 toy-store interior ----------
export const Store: React.FC<{m: Mats; f: number; shot: string}> = ({m, f, shot}) => (
  <group>
    <Pl m={m.tile} p={[STORE.cx, 0, 7.5]} s={[12.4, 17]} r={[-Math.PI / 2, 0, 0]} />
    <Bx m={m.wallCream} p={[STORE.cx, 1.7, -0.62]} s={[12.2, 3.4, 0.22]} />
    <Bx m={m.wallTeal} p={[STORE.cx - 6, 1.7, 3.4]} s={[0.22, 3.4, 8.2]} />
    <Bx m={m.wallTeal} p={[STORE.cx + 6, 1.7, 3.4]} s={[0.22, 3.4, 8.2]} />
    {/* back shelf wall, packed with product */}
    {[-4.2, -1.4, 1.4, 4.2].map((x, bay) => <group key={bay} position={[STORE.cx + x, 0, -0.44]}>
      <Bx m={m.wood} p={[0, 1.55, 0]} s={[2.55, 2.9, 0.16]} />
      {[0.38, 1.0, 1.62, 2.24].map((y, r) => <group key={r}>
        <Bx m={m.woodD} p={[0, y, 0.12]} s={[2.45, 0.06, 0.5]} />
        {Array.from({length: 4}, (_, i) => <group key={i} position={[-0.9 + i * 0.6, y + 0.28, 0.14]}>
          <Bx m={i % 3 === 0 ? m.cardboard : i % 3 === 1 ? m.cream : m.mustard} p={[0, 0, 0]} s={[0.46, 0.44, 0.3]} r={[0, (i % 2 ? 0.2 : -0.2), 0]} />
          {i % 2 === 0 && <Pl m={m.boxLabel} p={[0, 0, 0.155]} s={[0.36, 0.36]} />}
        </group>)}
      </group>)}
    </group>)}
    <Pl m={m.storeSign} p={[STORE.cx, 3.05, -0.5]} s={[5.2, 1.6]} />
    <Pl m={m.poster1} p={[STORE.cx - 4.9, 2.55, -0.49]} s={[1.1, 1.5]} />
    <Pl m={m.poster2} p={[STORE.cx + 4.9, 2.55, -0.49]} s={[1.1, 1.5]} />
    {/* side gondola */}
    <group position={[STORE.cx + 4.9, 0, 4.4]} rotation={[0, -Math.PI / 2, 0]}>
      <Bx m={m.wood} p={[0, 1.0, 0]} s={[2.6, 2.0, 0.5]} />
      {[0.42, 0.95, 1.48].map((y) => <Bx key={y} m={m.woodD} p={[0, y, 0.22]} s={[2.5, 0.05, 0.45]} />)}
      {Array.from({length: 6}, (_, i) => <Bx key={i} m={i % 2 ? m.cardboard : m.teal} p={[-1.0 + i * 0.4, 0.68 + (i % 3) * 0.53, 0.24]} s={[0.34, 0.36, 0.28]} />)}
    </group>
    {/* checkout counter */}
    <group position={[STORE.counter[0], 0, STORE.counter[2]]}>
      <Bx m={m.wood} p={[0, 0.42, 0]} s={[3.4, 0.84, 0.86]} />
      <Bx m={m.cream} p={[0, 0.88, 0]} s={[3.6, 0.08, 1.0]} />
      <Bx m={m.woodD} p={[0, 0.08, 0]} s={[3.5, 0.16, 0.9]} />
      <Pl m={m.storeSign} p={[0, 0.47, 0.44]} s={[2.4, 0.7]} />
      {[-1.35, 1.35].map((x) => <Bx key={x} m={m.woodD} p={[x, 0.42, 0.44]} s={[0.12, 0.84, 0.06]} />)}
      {/* register */}
      <group position={[0.85, 0.92, 0.05]}>
        <Bx m={m.chrome} p={[0, 0.1, 0]} s={[0.5, 0.2, 0.4]} />
        <Bx m={m.cream} p={[0, 0.28, -0.02]} s={[0.46, 0.16, 0.34]} />
        {[-0.12, 0, 0.12].map((x) => <Bx key={x} m={m.iron} p={[x, 0.29, 0.16]} s={[0.05, 0.04, 0.02]} noSh />)}
        <Bx m={m.chrome} g={cylG} p={[0, 0.44, -0.03]} s={[0.1, 0.14, 0.1]} />
      </group>
      {/* price stand */}
      <Bx m={m.cream} p={[STORE.priceTag[0] - STORE.counter[0], 1.12, -0.32]} s={[0.72, 0.06, 0.05]} r={[0, 0, 0]} />
      <Pl m={m.price} p={[STORE.priceTag[0] - STORE.counter[0], 1.12, -0.29]} s={[1.0, 0.75]} />
      {/* display stack */}
      {[0, 1, 2].map((i) => <PetBox key={i} m={m} p={[-1.15 + (i % 2) * 0.12, 0.92 + Math.floor(i / 2) * 0.42, 0.16]} sc={0.58} ry={0.18 * i} />)}
      <Bx m={m.teal} p={[-1.15, 1.04, -0.2]} s={[0.04, 0.3, 0.22]} noSh />
      <Bx m={m.cream} p={[-1.15, 1.22, -0.2]} s={[0.36, 0.16, 0.02]} noSh />
    </group>
    {/* background shopper / display table */}
    <group position={[STORE.display[0], 0, STORE.display[2]]}>
      <Bx m={m.woodL} p={[0, 0.72, 0]} s={[1.5, 0.08, 0.9]} />
      {[-0.6, 0.6].map((x) => <Bx key={x} m={m.woodD} p={[x, 0.36, 0]} s={[0.08, 0.72, 0.7]} />)}
      {[0, 1, 2, 3].map((i) => <PetBox key={i} m={m} p={[-0.5 + (i % 2) * 0.34, 1.0 + Math.floor(i / 2) * 0.4, 0.1]} sc={0.5} ry={0.2 * i} />)}
    </group>
    <Bx m={m.woodD} p={[STORE.cx, 2.6, -0.44]} s={[3.2, 0.12, 0.2]} />
    {Array.from({length: 4}, (_, i) => <Bx key={i} m={m.lamp} p={[STORE.cx - 1.2 + i * 0.8, 2.52, -0.2]} s={[0.18, 0.22, 0.18]} noSh />)}
    <Bx m={m.iron} p={[STORE.cx, 2.9, -0.2]} s={[0.02, 0.7, 0.02]} />
    {shot === 'price' && <>
      <Pl m={m.price} p={[STORE.cx + 4.2, 1.65, 2.7]} s={[0.9, 0.68]} r={[0, -0.7, 0]} />
      <Bx m={m.iron} p={[STORE.cx + 4.2, 1.0, 2.7]} s={[0.05, 1.3, 0.05]} />
    </>}
  </group>
);

// ---------- 6. STREET: storefront + sidewalk ----------
export const Street: React.FC<{m: Mats; f: number; shot: string}> = ({m, f, shot}) => (
  <group>
    <Pl m={m.sidewalk} p={[STREET.cx, 0, 7.2]} s={[22, 17]} r={[-Math.PI / 2, 0, 0]} />
    <Bx m={m.stone} p={[STREET.cx, 0.06, 14.9]} s={[22, 0.12, 0.5]} noSh />
    <Pl m={m.asphalt} p={[STREET.cx, -0.02, 19]} s={[30, 8]} r={[-Math.PI / 2, 0, 0]} />
    {/* main storefront building */}
    <Bx m={m.wallCream} p={[STREET.cx, 2.3, -0.2]} s={[14.2, 4.6, 0.6]} />
    <Bx m={m.brick} p={[STREET.cx, 0.38, -0.12]} s={[14.2, 0.76, 0.7]} />
    <Bx m={m.stone} p={[STREET.cx, 4.62, 0.1]} s={[14.4, 0.16, 1.2]} />
    <Bx m={m.stone} p={[STREET.cx, 3.0, 0.14]} s={[14.2, 0.1, 0.6]} />
    {/* big window + display */}
    <group position={[STREET.window[0], 0, 0]}>
      <Bx m={m.woodD} p={[0, 1.7, 0.2]} s={[3.4, 2.1, 0.12]} />
      <Pl m={m.glass} p={[0, 1.7, 0.28]} s={[3.1, 1.85]} />
      <Bx m={m.woodD} p={[0, 0.55, 0.34]} s={[3.3, 0.3, 0.4]} />
      {[0, 1, 2].map((i) => <PetBox key={i} m={m} p={[-0.75 + i * 0.55, 1.02, 0.45]} sc={0.62} ry={0.2 * i} />)}
      <PetBox m={m} p={[0.6, 1.44, 0.45]} sc={0.55} ry={-0.15} />
      <Pl m={m.price} p={[0.05, 1.5, 0.42]} s={[0.8, 0.6]} />
      <Bx m={m.iron} p={[0, 1.7, 0.29]} s={[0.05, 1.9, 0.02]} noSh />
      <Bx m={m.iron} p={[0, 1.7, 0.31]} s={[3.2, 0.05, 0.02]} noSh />
      <Pl m={m.poster1} p={[-1.35, 1.75, 0.3]} s={[0.7, 0.95]} r={[0, -0.35, 0]} />
    </group>
    {/* door */}
    <group position={[STREET.door[0], 0, 0]}>
      <Bx m={m.woodD} p={[0, 1.35, 0.18]} s={[1.55, 2.7, 0.14]} />
      <Pl m={m.glass} p={[0, 1.5, 0.27]} s={[1.15, 2.0]} />
      <Bx m={m.brass} p={[0.48, 1.18, 0.32]} s={[0.06, 0.36, 0.06]} />
      <Bx m={m.woodD} p={[0, 2.82, 0.26]} s={[1.9, 0.14, 0.3]} />
      <Pl m={m.open} p={[0.45, 1.92, 0.3]} s={[0.34, 0.22]} />
    </group>
    {/* sign + awning */}
    <Sign m={m} p={[STREET.cx, 0, 0.16]} mat={m.storeSign} w={6.6} h={1.45} y={3.7} post={0} />
    <Bx m={m.red} p={[STREET.window[0] + 0.1, 2.9, 0.9]} s={[4.6, 0.1, 1.6]} r={[0.2, 0, 0]} />
    <Bx m={m.cream} p={[STREET.window[0] + 0.1, 2.72, 1.66]} s={[4.6, 0.28, 0.05]} />
    {Array.from({length: 9}, (_, i) => <Bx key={i} m={i % 2 ? m.cream : m.red} p={[STREET.window[0] - 2.0 + i * 0.5, 2.72, 1.68]} s={[0.5, 0.3, 0.03]} noSh />)}
    {/* neighbouring facades */}
    {[[-9.4, '#4f9a92'], [9.4, '#b57a3a']].map(([dx, col], i) => <group key={i} position={[STREET.cx + (dx as number), 0, -0.25]}>
      <Bx m={i ? m.wallCream : m.wallTeal} p={[0, 2.1, 0]} s={[4.6, 4.2, 0.5]} />
      <Bx m={m.woodD} p={[0, 1.5, 0.28]} s={[2.8, 1.8, 0.08]} />
      <Bx m={m.woodD} p={[0, 0.55, 0.3]} s={[3.0, 0.3, 0.2]} />
      <Pl m={m.glass} p={[0, 1.55, 0.34]} s={[2.5, 1.5]} />
      <Bx m={m.woodD} p={[0, 2.7, 0.3]} s={[4.2, 0.16, 0.5]} />
      <Bx m={i ? m.teal : m.mustard} p={[0, 2.55, 0.5]} s={[4.2, 0.08, 1.0]} r={[0.16, 0, 0]} />
    </group>)}
    {/* queue stanchions */}
    {[0, 1, 2].map((i) => <group key={i} position={[STREET.cx + 2.2 + i * 1.05, 0, 5.9 + i * 0.28]}>
      <Bx m={m.brass} p={[0, 0.46, 0]} s={[0.05, 0.92, 0.05]} />
      <Bx m={m.brass} p={[0, 0.04, 0]} s={[0.28, 0.08, 0.28]} />
      <Bx m={m.red} p={[0.55, 0.82, 0.15]} s={[1.0, 0.04, 0.03]} r={[0, 0.3, 0]} noSh />
    </group>)}
    <group position={[STREET.bench[0], 0, STREET.bench[2]]} rotation={[0, Math.PI / 2, 0]}>
      <Bx m={m.wood} p={[0, 0.44, 0]} s={[2.0, 0.1, 0.55]} />
      <Bx m={m.wood} p={[0, 0.72, -0.26]} s={[2.0, 0.5, 0.1]} />
      {[-0.8, 0.8].map((x) => <Bx key={x} m={m.iron} p={[x, 0.22, 0]} s={[0.08, 0.44, 0.45]} />)}
    </group>
    <LampPost m={m} p={[STREET.lamp[0], 0, STREET.lamp[2]]} />
    <group position={[STREET.planter[0], 0, STREET.planter[2]]}>
      <Bx m={m.stone} p={[0, 0.3, 0]} s={[0.9, 0.6, 0.9]} />
      <Bx m={m.green} p={[0, 0.75, 0]} s={[0.7, 0.55, 0.7]} />
      {[[-0.2, 0.9, 0.1], [0.2, 1.0, -0.1], [0, 1.12, 0.15]].map(([x, y, z], i) => <mesh key={i} geometry={sphG} material={m.green} position={[x, y, z]} scale={0.3} />)}
    </group>
    <group position={[STREET.cx - 4.6, 0, 8.4]}>
      <Bx m={m.iron} p={[0, 0.55, 0]} s={[0.08, 1.1, 0.08]} />
      <Pl m={m.price} p={[0, 1.15, 0.02]} s={[0.55, 0.42]} r={[0, 0.2, 0]} />
    </group>
    {shot === 'doubt' && <Pl m={m.poster2} p={[STREET.cx - 10.6, 2.2, 0.12]} s={[1.2, 1.6]} />}
  </group>
);

// ---------- 7. WAREHOUSE: fulfilment floor ----------
export const Warehouse: React.FC<{m: Mats; f: number; shot: string}> = ({m, f, shot}) => (
  <group>
    <Pl m={m.concrete} p={[WAREHOUSE.cx, 0, 9]} s={[27, 22]} r={[-Math.PI / 2, 0, 0]} />
    <Bx m={m.metal} p={[WAREHOUSE.cx, 2.6, -0.82]} s={[26.2, 5.2, 0.24]} />
    <Bx m={m.metal} p={[WAREHOUSE.cx - 13.1, 2.6, 5.5]} s={[0.24, 5.2, 12.6]} />
    <Bx m={m.metal} p={[WAREHOUSE.cx + 13.1, 2.6, 5.5]} s={[0.24, 5.2, 12.6]} />
    {/* corrugation + high windows */}
    {Array.from({length: 16}, (_, i) => <Bx key={i} m={m.chrome} p={[WAREHOUSE.cx - 11.5 + i * 1.55, 2.6, -0.68]} s={[0.05, 5.2, 0.02]} noSh />)}
    {[-8.2, -4.1, 0, 4.1, 8.2].map((x, i) => <group key={i} position={[WAREHOUSE.cx + x, 3.95, -0.66]}>
      <Bx m={m.cream} p={[0, 0, 0]} s={[2.4, 0.9, 0.04]} noSh />
      <Bx m={m.iron} p={[0, 0, 0.03]} s={[2.5, 1.0, 0.06]} />
      <Bx m={m.screen} p={[0, 0, 0.07]} s={[2.3, 0.84, 0.02]} noSh />
      <Bx m={m.iron} p={[0, 0, 0.09]} s={[0.05, 0.8, 0.02]} noSh />
    </group>)}
    {/* roof trusses + lamps */}
    {[-8, 0, 8].map((x, i) => <group key={i} position={[WAREHOUSE.cx + x, 0, 5.0]}>
      <Bx m={m.iron} p={[0, 4.7, 0]} s={[0.14, 0.14, 10]} />
      <Bx m={m.iron} p={[0, 4.3, -4.5]} s={[0.12, 0.8, 0.12]} r={[0.5, 0, 0]} />
      <Bx m={m.iron} p={[0, 4.3, 4.5]} s={[0.12, 0.8, 0.12]} r={[-0.5, 0, 0]} />
      {[-3.2, 0, 3.2].map((z, j) => <group key={j} position={[0, 4.0, z]}>
        <Bx m={m.iron} p={[0, 0.25, 0]} s={[0.02, 0.5, 0.02]} />
        <Bx m={m.iron} g={coneG} p={[0, -0.05, 0]} s={[0.35, 0.18, 0.35]} />
        <Bx m={m.lamp} p={[0, -0.16, 0]} s={[0.12, 0.12, 0.12]} noSh />
      </group>)}
    </group>)}
    {/* columns */}
    {[-10, 0, 10].map((x, i) => <group key={i} position={[WAREHOUSE.cx + x, 0, 1.6]}>
      <Bx m={m.iron} p={[0, 2.45, 0]} s={[0.36, 4.9, 0.36]} />
      <Bx m={m.iron} p={[0, 4.95, 0]} s={[0.7, 0.12, 0.7]} />
    </group>)}
    {/* conveyor belt */}
    <group position={[WAREHOUSE.conveyor[0], 0, WAREHOUSE.conveyor[2]]}>
      <Bx m={m.iron} p={[0, 0.86, 0]} s={[15.0, 0.18, 0.9]} />
      <Bx m={m.rockD} p={[0, 0.97, 0]} s={[14.8, 0.06, 0.72]} />
      {[-7, -3.5, 0, 3.5, 7].map((x) => <group key={x}>
        <Bx m={m.iron} p={[x, 0.43, -0.32]} s={[0.1, 0.86, 0.1]} />
        <Bx m={m.iron} p={[x, 0.43, 0.32]} s={[0.1, 0.86, 0.1]} />
        <Bx m={m.chrome} g={cylG} p={[x, 0.55, 0.32]} s={[0.09, 0.05, 0.09]} r={[Math.PI / 2, 0, 0]} />
      </group>)}
      {Array.from({length: 9}, (_, i) => { const x = -6.4 + ((i * 1.7 + f * 0.012) % 13.2); return <PetBox key={i} m={m} p={[x, 1.0, 0]} sc={0.72} ry={0.1 * (i % 3)} />; })}
      <Bx m={m.mustard} p={[-7.6, 0.55, 0.5]} s={[0.12, 0.5, 0.12]} />
      <Bx m={m.red} p={[-7.6, 0.9, 0.5]} s={[0.4, 0.22, 0.04]} noSh />
    </group>
    {/* foreground stock */}
    <group position={[WAREHOUSE.oneCrate[0], 0, WAREHOUSE.oneCrate[2]]}>
      <Bx m={m.wood} p={[0, 0.28, 0]} s={[1.2, 0.56, 0.9]} />
      <PetBox m={m} p={[0, 0.56, 0]} sc={0.95} />
    </group>
    <group position={[WAREHOUSE.pallet[0], 0, WAREHOUSE.pallet[2]]}>
      <Bx m={m.woodD} p={[0, 0.08, 0]} s={[2.0, 0.14, 1.4]} />
      {Array.from({length: 5}, (_, i) => <Bx key={i} m={m.cardboard} p={[-0.65 + (i % 3) * 0.65, 0.38 + Math.floor(i / 3) * 0.55, 0]} s={[0.6, 0.52, 0.55]} r={[0, 0.08 * i, 0]} />)}
    </group>
    <Sign m={m} p={[WAREHOUSE.countSign[0], 0, WAREHOUSE.countSign[2]]} mat={m.countSign} w={2.2} h={1.65} ry={0} post={1} y={1.35} />
    <Sign m={m} p={[WAREHOUSE.daySign[0], 0, 0.0]} mat={m.daySign} w={3.4} h={2.4} ry={0} post={0} y={3.0} />
    <Sign m={m} p={[WAREHOUSE.cx + 6.0, 0, 1.3]} mat={m.poster1} w={1.6} h={2.1} ry={-0.2} post={0} y={2.2} />
    {/* stacks against the back wall */}
    {[WAREHOUSE.stackL[0], WAREHOUSE.stackR[0]].map((x, i) => <group key={i} position={[x, 0, WAREHOUSE.stackL[2]]}>
      {Array.from({length: 6}, (_, j) => <Bx key={j} m={j % 2 ? m.cardboard : m.cream} p={[(j % 2) * 0.06, 0.3 + j * 0.58, 0]} s={[0.9, 0.56, 0.8]} r={[0, 0.08 * j, 0]} />)}
    </group>)}
    <group position={[WAREHOUSE.cx + 11.5, 0, 8.0]}>
      <Bx m={m.iron} p={[0, 0.5, 0]} s={[0.06, 1.0, 0.06]} />
      <Bx m={m.red} p={[0, 1.05, 0]} s={[0.7, 0.2, 0.02]} r={[0, 0.3, 0]} />
    </group>
    {shot === 'million' && <Pl m={m.sold} p={[WAREHOUSE.cx + 5, 2.1, -0.62]} s={[2.0, 1.25]} />}
  </group>
);

// ---------- 8. OFFICE: 1975 executive office ----------
export const Office: React.FC<{m: Mats; f: number; shot: string}> = ({m, f, shot}) => (
  <group>
    <Pl m={m.shag} p={[OFFICE.cx, 0, 7.5]} s={[13.2, 17]} r={[-Math.PI / 2, 0, 0]} />
    <Pl m={m.wood} p={[OFFICE.cx, 0.02, -0.2]} s={[13.0, 2.2]} r={[-Math.PI / 2, -0.0, 0]} />
    <Bx m={m.panel} p={[OFFICE.cx, 1.7, -0.62]} s={[13.2, 3.4, 0.22]} />
    <Bx m={m.panel} p={[OFFICE.cx - 6.5, 1.7, 3.4]} s={[0.22, 3.4, 8.2]} />
    <Bx m={m.panel} p={[OFFICE.cx + 6.5, 1.7, 3.4]} s={[0.22, 3.4, 8.2]} />
    {/* city window */}
    <group position={[OFFICE.window[0], 0, -0.55]}>
      <Bx m={m.woodD} p={[0, 2.3, 0]} s={[3.8, 2.6, 0.16]} />
      <Pl m={m.city} p={[0, 2.3, 0.1]} s={[3.4, 2.2]} />
      <Bx m={m.woodD} p={[0, 2.3, 0.13]} s={[0.1, 2.3, 0.04]} />
      <Bx m={m.woodD} p={[0, 2.3, 0.13]} s={[3.5, 0.1, 0.04]} />
      <Bx m={m.cream} p={[0, 3.55, 0.05]} s={[4.0, 0.08, 0.4]} />
    </group>
    {/* framed newspaper + rock portrait */}
    <group position={[OFFICE.cx + 3.6, 2.15, -0.48]}>
      <Bx m={m.woodD} p={[0, 0, 0]} s={[1.45, 1.8, 0.06]} />
      <Pl m={m.news} p={[0, 0, 0.04]} s={[1.3, 1.65]} />
    </group>
    <group position={[OFFICE.cx - 3.7, 2.15, -0.48]}>
      <Bx m={m.gold} p={[0, 0, 0]} s={[1.4, 1.7, 0.06]} />
      <Bx m={m.cream} p={[0, 0, 0.04]} s={[1.2, 1.5, 0.03]} />
      <mesh geometry={rockG} material={m.rock} position={[0, 0.05, 0.09]} scale={[0.52, 0.38, 0.2]} />
      <Pl m={m.price} p={[0, -0.55, 0.09]} s={[0.5, 0.36]} />
    </group>
    {/* desk */}
    <group position={[OFFICE.desk[0], 0, OFFICE.desk[2]]}>
      <Bx m={m.wood} p={[0, 0.7, 0]} s={[3.3, 0.14, 1.4]} />
      <Bx m={m.leather} p={[0, 0.78, 0]} s={[3.0, 0.02, 1.15]} noSh />
      <Bx m={m.woodD} p={[0, 0.4, 0.62]} s={[3.2, 0.72, 0.12]} />
      {[-1.5, 1.5].map((x) => <Bx key={x} m={m.woodD} p={[x, 0.36, 0]} s={[0.16, 0.72, 1.2]} />)}
      <Bx m={m.woodD} p={[0, 0.12, 0]} s={[3.1, 0.1, 1.25]} />
      {/* desk items */}
      <Pl m={m.news} p={[0.5, 0.795, 0.4]} s={[0.9, 0.62]} r={[-Math.PI / 2, 0, -0.15]} />
      <group position={[-1.05, 0.8, 0.2]}>
        {[0, 1, 2].map((i) => <Bx key={i} m={m.cream} p={[0, i * 0.09, 0]} s={[0.5, 0.08, 0.28]} r={[0, 0.1 * i, 0]} />)}
        <Bx m={m.green} p={[0, 0.3, -0.02]} s={[0.55, 0.03, 0.32]} />
      </group>
      <group position={[-1.1, 0.8, -0.3]}>
        <Bx m={m.brass} p={[0, 0.1, 0]} s={[0.45, 0.2, 0.3]} r={[0, -0.3, 0]} />
        <Bx m={m.rockD} p={[0.02, 0.23, 0]} s={[0.3, 0.06, 0.2]} r={[0, -0.3, 0]} />
        <mesh geometry={rockG} material={m.rock} position={[0.02, 0.28, 0]} scale={[0.18, 0.1, 0.14]} />
      </group>
      <Bx m={m.iron} p={[1.15, 0.82, -0.2]} s={[0.26, 0.04, 0.2]} r={[0, 0.4, 0]} />
      <Bx m={m.iron} p={[1.15, 0.9, -0.2]} s={[0.2, 0.16, 0.02]} r={[0, 0.4, 0]} />
      <Bx m={m.gold} p={[0, 0.82, -0.52]} s={[0.8, 0.04, 0.2]} />
      <Bx m={m.brass} p={[0, 1.05, -0.45]} s={[0.2, 0.3, 0.2]} />
      <Bx m={m.lamp} g={coneG} p={[0, 1.2, -0.45]} s={[0.35, 0.25, 0.35]} noSh />
    </group>
    {/* executive chair */}
    <group position={[OFFICE.chair[0], 0, OFFICE.chair[2]]}>
      <Bx m={m.leather} p={[0, 0.48, 0]} s={[0.9, 0.18, 0.85]} />
      <Bx m={m.leather} p={[0, 1.15, -0.36]} s={[0.9, 1.3, 0.2]} r={[-0.08, 0, 0]} />
      <Bx m={m.leather} p={[0, 0.95, -0.28]} s={[0.7, 0.6, 0.12]} />
      {[-0.5, 0.5].map((x) => <Bx key={x} m={m.leather} p={[x, 0.68, 0]} s={[0.12, 0.3, 0.8]} />)}
      <Bx m={m.iron} p={[0, 0.24, 0]} s={[0.08, 0.35, 0.08]} />
      {[0, 1, 2, 3, 4].map((i) => { const a = (i / 5) * Math.PI * 2; return <Bx key={i} m={m.iron} p={[Math.cos(a) * 0.35, 0.07, Math.sin(a) * 0.35]} s={[0.05, 0.06, 0.05]} />; })}
    </group>
    {/* guest chair */}
    <group position={[OFFICE.cx + 3.2, 0, 5.9]} rotation={[0, 0.5, 0]}>
      <Bx m={m.orange} p={[0, 0.42, 0]} s={[0.85, 0.16, 0.8]} />
      <Bx m={m.orange} p={[0, 0.85, -0.34]} s={[0.85, 0.8, 0.14]} />
      {[-0.38, 0.38].map((x) => <Bx key={x} m={m.woodD} p={[x, 0.2, 0]} s={[0.06, 0.4, 0.7]} />)}
    </group>
    {/* bar cart */}
    <group position={[OFFICE.bar[0], 0, OFFICE.bar[2]]}>
      <Bx m={m.wood} p={[0, 0.72, 0]} s={[1.2, 0.08, 0.6]} />
      <Bx m={m.wood} p={[0, 0.35, 0]} s={[1.2, 0.06, 0.6]} />
      {[-0.52, 0.52].map((x) => <Bx key={x} m={m.brass} p={[x, 0.36, 0]} s={[0.04, 0.72, 0.04]} />)}
      {[-0.38, 0.0, 0.38].map((x, i) => <group key={i} position={[x, 0.76, 0]}>
        <Bx m={m.glass} g={cylG} p={[0, 0.14, 0]} s={[0.08, 0.28, 0.08]} />
        <Bx m={i === 1 ? m.mustard : m.brown} g={cylG} p={[0, 0.1, 0]} s={[0.06, 0.2, 0.06]} />
      </group>)}
      {[-0.3, 0.2].map((x) => <mesh key={x} geometry={sphG} material={m.cream} position={[x, 0.42, 0.1]} scale={0.07} />)}
    </group>
    <group position={[OFFICE.plant[0], 0, OFFICE.plant[2]]}>
      <Bx m={m.terracotta} g={cylG} p={[0, 0.3, 0]} s={[0.34, 0.6, 0.34]} />
      {[[0, 0.8, 0], [-0.22, 0.65, 0.1], [0.2, 0.75, -0.1], [0.05, 1.05, 0.05]].map(([x, y, z], i) => <mesh key={i} geometry={sphG} material={m.green} position={[x, y, z]} scale={0.28} />)}
    </group>
    <group position={[OFFICE.floorPile[0], 0, OFFICE.floorPile[2]]}>
      {[0, 1, 2, 3, 4, 5].map((i) => <Bx key={i} m={i % 2 ? m.cream : m.mustard} p={[(i % 3) * 0.28, 0.05 + Math.floor(i / 3) * 0.08, (i % 2) * 0.2]} s={[0.55, 0.08, 0.28]} r={[0, 0.15 * i, 0]} />)}
    </group>
    <Bx m={m.woodD} p={[OFFICE.cx - 5.6, 1.2, 0.9]} s={[0.9, 2.4, 0.5]} />
    {[0.4, 0.9, 1.4].map((y) => <Bx key={y} m={m.leather} p={[OFFICE.cx - 5.6, y, 1.1]} s={[0.75, 0.32, 0.06]} />)}
    {shot === 'rich' && <Pl m={m.sold} p={[OFFICE.cx + 5.5, 1.9, 1.0]} s={[1.1, 0.75]} r={[0, -0.6, 0]} />}
  </group>
);
