// Set: one shared stage redressed per shot into 8 physically different places.
// Dominant palette ORANGE-YELLOW roadside + DARK ASPHALT; dawn orange, bright day,
// deep blue night with orange lamps, bright morning end. Dense layered sets, hero sign
// in the centre zone (margin >=8% when first shown, max 2 readable signs/shot),
// foreground props filling the bottom, secondary motion every shot (falling nails,
// steam, river flow, leaves, lamp glow, bunting). Kit primitives + canvas only.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '23_tambal_ban/vo_track.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V = [number, number, number];
type G = CanvasRenderingContext2D;
const OR = '#f2761b', OR_D = '#c6530d', YE = '#ffc61a', ASP = '#2e3138', CREAM = '#fdf3d8', LEATHER = '#7a4a22';
const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 24);
const sph = new THREE.SphereGeometry(1, 20, 14);
const cone = new THREE.ConeGeometry(1, 1, 24);
const tor = new THREE.TorusGeometry(1, 0.16, 10, 36);
const cache = new Map<string, THREE.MeshToonMaterial>();
const mat = (c: string) => { let m = cache.get(c); if (!m) cache.set(c, m = new THREE.MeshToonMaterial({color: c})); return m; };
const B: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={box} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const C: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={cyl} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const S: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={sph} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const Cone: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={cone} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const Tor: React.FC<{c: string; p: V; s: number; r?: V}> = ({c, p, s, r}) => <mesh geometry={tor} material={mat(c)} position={p} scale={[s, s, s]} rotation={r} castShadow receiveShadow />;
const Glow: React.FC<{c: string; p: V; s: number}> = ({c, p, s}) => <mesh position={p} scale={[s, s, s]}><sphereGeometry args={[1, 16, 12]} /><meshBasicMaterial color={c} toneMapped={false} /></mesh>;
const R = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

const Sign: React.FC<{text: string; p: V; w: number; h: number; bg?: string; fg?: string; r?: V}> = ({text, p, w, h, bg = OR_D, fg = '#ffffff', r}) => {
  const map = useMemo(() => { const c = document.createElement('canvas'); c.width = 512; c.height = Math.round(512 * h / w); const g = c.getContext('2d')!;
    g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    const lines = text.split('|'); g.font = `bold ${Math.min(c.height / lines.length * 0.62, 880 / Math.max(...lines.map((l) => l.length)))}px Georgia, serif`;
    lines.forEach((l, i) => g.fillText(l, 256, c.height * (i + 0.5) / lines.length, 490));
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }, [text, w, h, bg, fg]);
  return <mesh position={p} rotation={r}><planeGeometry args={[w, h]} /><meshBasicMaterial map={map} toneMapped={false} side={THREE.DoubleSide} /></mesh>;
};
const Tex: React.FC<{id: string; p: V; s: [number, number]; r?: V; draw: (g: G, w: number, h: number) => void; basic?: boolean}> = ({id, p, s, r, draw, basic}) => {
  const map = useMemo(() => { const c = document.createElement('canvas'); c.width = 1024; c.height = Math.max(96, Math.round(1024 * s[1] / s[0]));
    draw(c.getContext('2d')!, c.width, c.height);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }, [id]); // eslint-disable-line
  return <mesh position={p} rotation={r} receiveShadow><planeGeometry args={s} />{basic ? <meshBasicMaterial map={map} toneMapped={false} /> : <meshToonMaterial map={map} />}</mesh>;
};
// ---------- canvas painters ----------
const skyDawn = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3a2a5e'); gr.addColorStop(0.45, '#c6530d'); gr.addColorStop(0.8, '#f2761b'); gr.addColorStop(1, '#ffc61a');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff3c8'; g.beginPath(); g.arc(w * 0.78, h * 0.78, h * 0.1, 0, 7); g.fill();
  g.fillStyle = 'rgba(58,42,94,.5)';
  for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(R(i + 5) * w, h * (0.1 + R(i + 9) * 0.3), 90 + R(i) * 90, 15, 0, 0, 7); g.fill(); }
};
const skyDay = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2a9ad8'); gr.addColorStop(0.6, '#8fd4f0'); gr.addColorStop(1, '#fff3c8');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.95)';
  for (let i = 0; i < 7; i++) { const x = R(i + 3) * w, y = R(i + 21) * h * 0.4, s = 36 + R(i + 7) * 64;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 10, s, s * 0.34, 0, 0, 7); g.fill(); } }
};
const skyNight = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#10142e'); gr.addColorStop(0.7, '#232a52'); gr.addColorStop(1, '#3a3468');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff8dc'; g.beginPath(); g.arc(w * 0.8, h * 0.2, h * 0.07, 0, 7); g.fill();
  g.fillStyle = '#232a52'; g.beginPath(); g.arc(w * 0.83, h * 0.18, h * 0.06, 0, 7); g.fill();
  g.fillStyle = '#ffffff';
  for (let i = 0; i < 90; i++) g.fillRect(R(i + 11) * w, R(i + 31) * h * 0.7, 3, 3);
};
const wallPaint = (base: string, stripe: string, low: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 86) { g.fillStyle = stripe; g.globalAlpha = 0.3; g.fillRect(x, 0, 34, h * 0.74); g.globalAlpha = 1; }
  for (let i = 0; i < 22; i++) { g.fillStyle = `rgba(60,40,20,${0.04 + R(i) * 0.08})`; g.beginPath(); g.ellipse(R(i + 40) * w, R(i + 80) * h * 0.7, 24 + R(i + 9) * 80, 10 + R(i + 3) * 30, 0, 0, 7); g.fill(); }
  g.fillStyle = low; g.fillRect(0, h * 0.74, w, h * 0.26);
};
const floorPaint = (c1: string, c2: string, line: string, n = 9) => (g: G, w: number, h: number) => {
  const rows = Math.round(n * h / w), tw = w / n, th = h / rows;
  for (let y = 0; y < rows; y++) for (let x = 0; x < n; x++) { g.fillStyle = (x + y) % 2 ? c1 : c2; g.fillRect(x * tw, y * th, tw, th);
    g.fillStyle = `rgba(0,0,0,${R(x * 13 + y * 29) * 0.09})`; g.fillRect(x * tw, y * th, tw, th); }
  g.strokeStyle = line; g.lineWidth = 3;
  for (let x = 0; x <= n; x++) { g.beginPath(); g.moveTo(x * tw, 0); g.lineTo(x * tw, h); g.stroke(); }
  for (let y = 0; y <= rows; y++) { g.beginPath(); g.moveTo(0, y * th); g.lineTo(w, y * th); g.stroke(); }
};
const asphalt = (g: G, w: number, h: number) => {
  g.fillStyle = ASP; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(255,255,255,${R(i) * 0.14})`; g.fillRect(R(i + 3) * w, R(i + 7) * h, 3, 3); }
  g.fillStyle = YE;
  for (let x = 0; x < w; x += 170) g.fillRect(x, h * 0.44, 95, 18);
  g.fillStyle = '#f4f4f4';
  for (let i = 0; i < 6; i++) g.fillRect(w * 0.06 + i * w * 0.16, h * 0.8, w * 0.09, h * 0.15);
};
const dirtPath = (base: string, speck: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { g.fillStyle = speck; g.globalAlpha = 0.12 + R(i) * 0.25;
    g.beginPath(); g.ellipse(R(i + 3) * w, R(i + 7) * h, 8 + R(i) * 42, 5 + R(i + 2) * 16, R(i) * 3, 0, 7); g.fill(); }
  g.globalAlpha = 1;
};
const planks = (c1: string, c2: string) => (g: G, w: number, h: number) => {
  const rows = 7, th = h / rows;
  for (let y = 0; y < rows; y++) { g.fillStyle = y % 2 ? c1 : c2; g.fillRect(0, y * th, w, th);
    g.strokeStyle = 'rgba(60,38,18,.55)'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, y * th); g.lineTo(w, y * th); g.stroke(); }
};
const aspalTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#23262e'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(255,255,255,${0.05 + R(i) * 0.16})`; g.fillRect(R(i + 3) * w, R(i + 7) * h, 4, 4); }
  g.fillStyle = YE; g.fillRect(0, h * 0.72, w, h * 0.07);
  g.fillStyle = '#f4f4f4'; g.fillRect(0, h * 0.86, w, h * 0.05);
  // one big glinting nail, centre
  g.save(); g.translate(w * 0.5, h * 0.42); g.rotate(0.5);
  g.fillStyle = '#d8dde6'; g.fillRect(-14, -h * 0.2, 28, h * 0.34);
  g.beginPath(); g.moveTo(-14, h * 0.14); g.lineTo(14, h * 0.14); g.lineTo(0, h * 0.24); g.fill();
  g.fillStyle = '#aab2c0'; g.fillRect(-34, -h * 0.24, 68, h * 0.05); g.restore();
  g.strokeStyle = '#ffe98a'; g.lineWidth = 7;
  for (const a of [0.4, 1.6, 2.8, 4.2, 5.4]) { g.beginPath();
    g.moveTo(w * 0.5 + Math.cos(a) * w * 0.09, h * 0.42 + Math.sin(a) * h * 0.09);
    g.lineTo(w * 0.5 + Math.cos(a) * w * 0.14, h * 0.42 + Math.sin(a) * h * 0.14); g.stroke(); }
  g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.font = `bold ${h * 0.09}px Georgia,serif`;
  g.fillText('ASPAL BARU', w / 2, h * 0.13, w * 0.8);
};
const tinTex = (label: string, sub: string) => (g: G, w: number, h: number) => {
  g.fillStyle = '#c22a2a'; g.fillRect(0, 0, w, h);
  g.fillStyle = YE; g.fillRect(0, h * 0.06, w, h * 0.05); g.fillRect(0, h * 0.89, w, h * 0.05);
  g.fillStyle = CREAM; g.beginPath(); g.ellipse(w / 2, h * 0.42, w * 0.36, h * 0.24, 0, 0, 7); g.fill();
  g.strokeStyle = OR_D; g.lineWidth = 10; g.stroke();
  g.textAlign = 'center'; g.fillStyle = '#7a2f12'; g.font = `bold ${h * 0.11}px Georgia,serif`;
  g.fillText(label, w / 2, h * 0.42, w * 0.66);
  g.font = `bold ${h * 0.07}px Georgia,serif`; g.fillStyle = OR_D;
  g.fillText(sub, w / 2, h * 0.55, w * 0.66);
  // cookies / nails row at bottom
  for (let i = 0; i < 5; i++) { g.fillStyle = '#d8a860'; g.beginPath();
    g.arc(w * (0.2 + i * 0.15), h * 0.78, h * 0.045, 0, 7); g.fill();
    g.fillStyle = '#7a4a22'; g.beginPath(); g.arc(w * (0.2 + i * 0.15) - 8, h * 0.77, 5, 0, 7); g.fill(); }
};
// ---------- shared props ----------
const Birds: React.FC<{f: number}> = ({f}) => (<group>
  {[-1.8, -0.5, 1.1].map((x, i) => <group key={i} position={[x + Math.sin(f * 0.03 + i * 2) * 0.22, 3.55 + i * 0.22, -2.7]}>
    <B c="#3a2a1a" p={[-0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, 0.45 + Math.sin(f * 0.35 + i) * 0.2]} />
    <B c="#3a2a1a" p={[0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, -0.45 - Math.sin(f * 0.35 + i) * 0.2]} />
  </group>)}
</group>);
const Leaves: React.FC<{f: number; n?: number}> = ({f, n = 7}) => (<group>
  {Array.from({length: n}, (_, i) => { const u = (f * 0.006 + i / n) % 1;
    return <S key={i} c={i % 2 ? YE : OR} p={[-2 + ((i * 0.61 + f * 0.008) % 4), 2.6 - u * 2.3, -0.6 + (i % 3) * 0.5]} s={[0.055, 0.03, 0.02]} r={[0, 0, f * 0.08 + i]} />; })}
</group>);
const Steam: React.FC<{p: V; f: number; big?: number}> = ({p, f, big = 1}) => (<group position={p}>
  {Array.from({length: 5}, (_, i) => { const u = ((f * 0.014 + i / 5) % 1);
    return <Glow key={i} c="#ffffff" p={[Math.sin(f * 0.07 + i * 2.1) * 0.08 * big, u * 0.55 * big, 0.03]} s={(0.03 + u * 0.07) * big} />; })}
</group>);
/** leather apron worn by the hero (front / side / crouch), tracks his position */
// Apron prop removed in restage: at MS scale it read as a detached plank covering the
// action (stills f0038/f0114). Costume identity = flat cap + moustache + overalls + tin.
const Apron: React.FC<{p: V; mode?: 'front' | 'side' | 'sideL' | 'crouch'}> = () => null;
/** the red biscuit tin — the story object (nails -> pay himself -> cookies) */
const Tin: React.FC<{p: V; r?: V; s?: number; label?: string}> = ({p, r, s = 1, label = 'BISKUIT'}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <C c="#c22a2a" p={[0, 0, 0]} s={[0.24, 0.34, 0.24]} />
  <C c={YE} p={[0, 0.19, 0]} s={[0.255, 0.05, 0.255]} />
  <Sign text={label} p={[0, 0.02, 0.245]} w={0.34} h={0.2} bg={CREAM} fg="#7a2f12" />
</group>);
/** nails falling / scattered, animated */
const Nails: React.FC<{p: V; f: number; n?: number}> = ({p, f, n = 9}) => (<group position={p}>
  {Array.from({length: n}, (_, i) => { const u = ((f * 0.02 + i / n) % 1);
    return <C key={i} c="#d8dde6" p={[-0.25 + R(i + 3) * 0.7, 0.55 - u * 0.5, R(i + 7) * 0.25]} s={[0.014, 0.13, 0.014]} r={[0.4, 0, 0.6 + i]} />; })}
  {Array.from({length: 12}, (_, i) => <C key={'g' + i} c="#c8ced8" p={[-0.5 + R(i + 21) * 1.5, 0.03, -0.1 + R(i + 31) * 0.5]} s={[0.014, 0.14, 0.014]} r={[Math.PI / 2, 0, R(i) * 3]} />)}
</group>);
/** big tyre / wheel with hub */
const Tire: React.FC<{p: V; s?: number; r?: V; flat?: boolean}> = ({p, s = 1, r, flat}) => (<group position={p} rotation={r} scale={[s, flat ? s * 0.82 : s, s]}>
  <Tor c="#22242a" p={[0, 0, 0]} s={0.42} />
  <C c="#8a8f9a" p={[0, 0, 0]} s={[0.2, 0.1, 0.2]} r={[Math.PI / 2, 0, 0]} />
  {[0, 1, 2, 3, 4].map((i) => <Glow key={i} c="#5a5e6a" p={[Math.cos(i * 1.256) * 0.13, Math.sin(i * 1.256) * 0.13, 0.06]} s={0.035} />)}
</group>);
/** floor pump, handle pumps with the dig stroke */
const Pump: React.FC<{p: V; f: number; s?: number}> = ({p, f, s = 1}) => {
  const u = 0.5 + 0.5 * Math.sin(((f % 24) / 24) * Math.PI * 2 - 1.0);
  return <group position={p} scale={[s, s, s]}>
    <B c="#3a3e46" p={[0, 0.03, 0]} s={[0.44, 0.06, 0.2]} />
    <C c={OR} p={[0, 0.42, 0]} s={[0.07, 0.78, 0.07]} />
    <C c="#d8dde6" p={[0, 0.72 + u * 0.16, 0]} s={[0.028, 0.4, 0.028]} />
    <B c="#5a3616" p={[0, 0.94 + u * 0.16, 0]} s={[0.42, 0.06, 0.08]} />
    <C c="#22242a" p={[0.24, 0.3, 0.05]} s={[0.025, 0.55, 0.025]} r={[0, 0, 0.5]} />
    <Glow c="#ffffff" p={[0, 0.62, 0.08]} s={0.07} />
  </group>;
};
/** motorbike, orange */
const Motor: React.FC<{p: V; r?: V; s?: number; flat?: boolean}> = ({p, r, s = 1, flat}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <Tor c="#22242a" p={[-0.52, flat ? 0.24 : 0.3, 0]} s={0.3} /><Tor c="#22242a" p={[0.55, 0.3, 0]} s={0.3} />
  <Glow c="#8a8f9a" p={[-0.52, flat ? 0.24 : 0.3, 0.02]} s={0.07} /><Glow c="#8a8f9a" p={[0.55, 0.3, 0.02]} s={0.07} />
  <B c={OR} p={[0.02, 0.5, 0]} s={[0.82, 0.23, 0.26]} r={[0, 0, 0.08]} />
  <B c="#22242a" p={[-0.08, 0.74, 0]} s={[0.55, 0.1, 0.34]} />
  <C c="#5a5e6a" p={[0.52, 0.72, 0]} s={[0.035, 0.62, 0.035]} r={[0, 0, -0.35]} />
  <B c="#22242a" p={[0.66, 1.0, 0]} s={[0.3, 0.05, 0.05]} />
  <Glow c="#ffe9a0" p={[0.68, 0.72, 0.1]} s={0.09} />
</group>);
/** bicycle, yellow frame */
const Bike: React.FC<{p: V; r?: V; s?: number; flat?: boolean}> = ({p, r, s = 1, flat}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <Tor c="#22242a" p={[-0.48, flat ? 0.26 : 0.34, 0]} s={0.34} /><Tor c="#22242a" p={[0.5, 0.34, 0]} s={0.34} />
  <C c={YE} p={[0.0, 0.62, 0]} s={[0.03, 0.85, 0.03]} r={[0, 0, 1.25]} />
  <C c={YE} p={[-0.22, 0.6, 0]} s={[0.03, 0.62, 0.03]} r={[0, 0, 0.5]} />
  <C c={YE} p={[0.34, 0.66, 0]} s={[0.03, 0.7, 0.03]} r={[0, 0, -0.45]} />
  <B c="#5a3616" p={[-0.3, 0.88, 0]} s={[0.3, 0.06, 0.14]} />
  <B c="#22242a" p={[0.52, 0.98, 0]} s={[0.05, 0.05, 0.42]} />
  <B c="#c98d54" p={[0.62, 0.78, 0]} s={[0.26, 0.24, 0.34]} />
</group>);
/** small car, yellow */
const Car: React.FC<{p: V; r?: V; s?: number}> = ({p, r, s = 1}) => (<group position={p} rotation={r} scale={[s, s, s]}>
  <B c={YE} p={[0, 0.52, 0]} s={[1.9, 0.55, 0.85]} />
  <B c={OR} p={[-0.1, 0.98, 0]} s={[1.05, 0.5, 0.8]} />
  <B c="#bff0fa" p={[-0.1, 1.0, 0.42]} s={[0.9, 0.38, 0.03]} />
  <Tor c="#22242a" p={[-0.65, 0.3, 0.4]} s={0.3} /><Tor c="#22242a" p={[0.65, 0.24, 0.4]} s={0.3} />
  <Glow c="#ffe9a0" p={[0.97, 0.58, 0.25]} s={0.09} />
  <Steam p={[0.7, 0.25, 0.45]} f={0} big={0.7} />
</group>);
const Tree: React.FC<{p: V; s?: number; c?: string}> = ({p, s = 1, c = '#2f7a3a'}) => (<group position={p} scale={[s, s, s]}>
  <C c="#6a4526" p={[0, 0.7, 0]} s={[0.14, 1.4, 0.14]} />
  <S c={c} p={[0, 1.75, 0]} s={[0.75, 0.65, 0.6]} />
  <S c="#3f9a3a" p={[-0.5, 1.4, 0.1]} s={[0.45, 0.4, 0.4]} />
  <S c={c} p={[0.52, 1.45, -0.05]} s={[0.48, 0.42, 0.4]} />
</group>);
const LampPost: React.FC<{p: V; f: number}> = ({p, f}) => (<group position={p}>
  <C c="#2e3138" p={[0, 1.5, 0]} s={[0.05, 3.0, 0.05]} />
  <B c="#2e3138" p={[0.3, 2.98, 0]} s={[0.65, 0.06, 0.06]} />
  <Glow c="#ffb36b" p={[0.58, 2.88, 0.05]} s={0.16 + 0.015 * Math.sin(f * 0.2)} />
  <Glow c="#fff3c8" p={[0.58, 2.88, 0.08]} s={0.1} />
</group>);
const LampHang: React.FC<{p: V; f: number; c?: string}> = ({p, f, c = OR_D}) => (<group position={p}>
  <C c="#2e3138" p={[0, 0.42, 0]} s={[0.025, 0.85, 0.025]} />
  <Cone c={c} p={[0, 0, 0]} s={[0.36, 0.28, 0.36]} />
  <Glow c="#ffd98a" p={[0, -0.14, 0.03]} s={0.13 + 0.012 * Math.sin(f * 0.2)} />
</group>);
const FgTires: React.FC = () => (<group>
  <group position={[-1.5, 0, 1.45]}>
    <Tire p={[0, 0.48, 0]} s={1.1} /><Tire p={[0.15, 1.2, -0.1]} s={0.92} r={[0, 0.3, 0.1]} />
  </group>
  <group position={[1.55, 0, 1.45]}>
    <C c={OR} p={[0, 0.3, 0]} s={[0.3, 0.6, 0.3]} />
    <C c={YE} p={[0, 0.63, 0]} s={[0.32, 0.07, 0.32]} />
  </group>
</group>);
const Sky: React.FC<{kind: 'dawn' | 'day' | 'night'}> = ({kind}) => (<group>
  <Tex id={'sky-' + kind} p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={kind === 'dawn' ? skyDawn : kind === 'night' ? skyNight : skyDay} basic />
  {kind === 'day' && <><Glow c="#ffd98a" p={[2.7, 3.9, -3.3]} s={0.42} /><Glow c="#fff3c8" p={[2.7, 3.9, -3.25]} s={0.3} /></>}
</group>);
const Floor: React.FC<{id: string; draw: (g: G, w: number, h: number) => void}> = ({id, draw}) =>
  <Tex id={id} p={[0, 0.01, 1.1]} s={[11, 8]} r={[-Math.PI / 2, 0, 0]} draw={draw} />;
/** shop facade shell: orange wall, rolling door, awning, tyre stacks */
const ShopFront: React.FC<{sign: string; signBg?: string; queue?: boolean; bright?: boolean; f: number; signX?: number}> = ({sign, signBg = OR_D, queue, bright, f, signX = 0}) => (<group>
  <Tex id={bright ? 'wall-shop-bright' : 'wall-shop'} p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint(bright ? '#ffe9b8' : '#f7d9a8', OR, '#8a5a2e')} />
  <Floor id="floor-aspal-shop" draw={asphalt} />
  {Array.from({length: 9}, (_, i) => <B key={i} c={i % 2 ? CREAM : OR} p={[-1.9 + i * 0.475, 2.72, -1.42]} s={[0.475, 0.05, 0.95]} r={[0.42, 0, 0]} />)}
  <Sign text={sign} p={[signX, 2.32, -1.82]} w={1.45} h={0.46} bg={signBg} />
  {/* rolling door half open, dark inside with tyre silhouettes */}
  <group position={[-1.35, 0, -1.8]}>
    <B c="#3a2a1a" p={[0, 0.95, 0]} s={[1.5, 1.9, 0.08]} />
    {Array.from({length: 5}, (_, i) => <B key={i} c="#9aa2ae" p={[0, 1.78 - i * 0.13, 0.06]} s={[1.5, 0.11, 0.04]} />)}
    <Tire p={[-0.35, 0.42, 0.12]} s={0.85} /><Tire p={[0.38, 0.42, 0.12]} s={0.85} />
  </group>
  {/* window with tools */}
  <group position={[1.4, 1.35, -1.82]}>
    <B c="#5a3616" p={[0, 0, -0.03]} s={[1.15, 1.25, 0.08]} />
    <B c="#bff0fa" p={[0, 0, 0.02]} s={[1.0, 1.1, 0.03]} />
    <B c="#5a3616" p={[0, 0, 0.05]} s={[0.06, 1.1, 0.04]} />
    <Tire p={[0.28, -0.25, 0.08]} s={0.45} />
  </group>
  <Tire p={[2.05, 0.42, -1.1]} s={0.95} /><Tire p={[2.1, 1.12, -1.15]} s={0.8} />
  <Pump p={[-2.1, 0, -0.9]} f={f} s={0.95} />
  {queue && <>{[[-1.9, -0.55], [1.85, -0.7]].map(([x, z], i) => <Motor key={i} p={[x, 0, z]} s={0.8} flat={i === 0} />)}</>}
  {bright && <group>
    {Array.from({length: 11}, (_, i) => <Cone key={i} c={[OR, YE, '#c22a2a', '#2f7a3a'][i % 4]}
      p={[-2.2 + i * 0.44, 3.05 - Math.sin(i / 10 * Math.PI) * 0.28, -1.5]} s={[0.16, 0.3, 0.03]} r={[Math.PI, 0, Math.sin(f * 0.08 + i) * 0.12]} />)}
  </group>}
</group>);

export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t, lf} = shotAt(f);
  const bob = Math.abs(Math.sin(lf * 0.32)) * 0.05;
  const liftU = (lf % 54) / 54;
  const lift = Math.max(0, Math.min(1, (liftU - 0.25) / 0.3)) * (1 - Math.max(0, Math.min(1, (liftU - 0.8) / 0.18)));
  switch (name) {
    case 'taburhook':
      return <group>
        <Sky kind="dawn" /><Birds f={f} />
        <S c="#6a3a2e" p={[-2.8, 0.5, -2.7]} s={[1.9, 1.0, 0.7]} />
        <S c="#7a4632" p={[2.9, 0.45, -2.7]} s={[1.8, 0.9, 0.7]} />
        <Floor id="floor-aspal" draw={asphalt} />
        <LampPost p={[-1.7, 0, -1.5]} f={f} /><LampPost p={[1.9, 0, -1.9]} f={f + 7} />
        <group position={[0.72, 0, -1.55]}>
          <C c="#5a4028" p={[0, 0.8, 0]} s={[0.04, 1.6, 0.04]} />
          <Sign text="SUBUH" p={[0, 1.5, 0.03]} w={0.72} h={0.36} bg={YE} fg="#3a2a1a" />
        </group>
        <Tree p={[-2.3, 0, -1.2]} s={1.05} c="#2a4a2e" />
        <Apron p={[-0.35, 0, -0.25]} mode="crouch" />
        <Tin p={[0.16, 0.18, 0.08]} r={[0, 0.2, -1.15]} s={0.7} />
        <Nails p={[0.24, 0, 0.1]} f={f} n={11} />
        <FgTires />
      </group>;
    case 'pelanggan': {
      const cx = -1.25 + (1 - (1 - t) * (1 - t)) * 0.7;
      return <group>
        <Sky kind="day" /><Birds f={f} />
        <ShopFront sign="TAMBAL BAN" f={f} />
        <Motor p={[cx + 0.78, 0, -0.2]} s={0.92} flat />
        <Apron p={[0.7, 0, -0.5]} />
        <Leaves f={f} n={5} />
        <FgTires />
      </group>; }
    case 'antre':
      return <group>
        <Sky kind="day" /><Birds f={f} />
        <ShopFront sign="TAMBAL BAN" queue f={f} />
        <Apron p={[-0.5, 0, -0.25]} mode="side" />
        <Tire p={[0.12, 0.34 + lift * 0.42, -0.3]} s={0.78} />
        <Bike p={[1.15, 0, -0.75]} s={0.85} flat />
        <Leaves f={f} n={5} />
        <FgTires />
      </group>;
    case 'aspal':
      return <group>
        <Tex id="wall-aspal" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#4a3a2e', OR, '#2e3138')} />
        <Floor id="floor-aspal2" draw={asphalt} />
        <B c="#5a4028" p={[0, 0.3, -0.85]} s={[3.2, 0.12, 0.9]} />
        <Tex id="aspal-insert" p={[0, 1.05, -0.62]} s={[1.55, 1.55]} r={[-0.12, 0, -0.02]} draw={aspalTex} basic />
        <LampHang p={[0, 2.9, -0.6]} f={f} />
        <FgTires />
      </group>;
    case 'taburclose':
      return <group>
        <Sky kind="dawn" />
        <Floor id="floor-aspal" draw={asphalt} />
        <LampPost p={[1.55, 0, -1.6]} f={f} />
        <Tree p={[-2.4, 0, -1.7]} s={1.0} c="#2a4a2e" />
        <S c="#7a4632" p={[2.8, 0.45, -2.7]} s={[1.8, 0.9, 0.7]} />
        <Apron p={[-0.25, 0, -0.15]} mode="crouch" />
        <Tin p={[0.24, 0.2, 0.1]} r={[0, -0.2, -1.25]} s={0.7} />
        <Nails p={[0.42, 0, 0.12]} f={f} n={11} />
        <FgTires />
      </group>;
    case 'melirik': {
      const duck = t > 0.55 ? 1 : 0;
      return <group>
        <Sky kind="dawn" />
        <Floor id="floor-aspal" draw={asphalt} />
        <Tree p={[0.55, 0, -0.85]} s={1.25} c="#2a4a2e" />
        <LampPost p={[-1.6, 0, -1.5]} f={f} />
        {/* approaching headlight */}
        <Glow c="#ffe9a0" p={[1.75 - t * 0.5, 0.72, -1.15]} s={0.17 + t * 0.06} />
        <Glow c="#fff8dc" p={[1.75 - t * 0.5, 0.72, -1.1]} s={0.1} />
        <Motor p={[2.15 - t * 0.5, 0, -1.25]} s={0.8} />
        <Apron p={[-0.25, duck ? -0.12 : 0, -0.25]} mode={duck ? 'crouch' : 'front'} />
        <Tin p={[-0.75, 0.18, 0.05]} s={0.9} />
        <FgTires />
      </group>; }
    case 'motorbocor': {
      const u = Math.min(1, t / 0.6); const cx = -1.2 + (1 - (1 - u) * (1 - u)) * 0.6;
      return <group>
        <Sky kind="day" /><Birds f={f} />
        <ShopFront sign="TAMBAL BAN" f={f} />
        <Motor p={[cx + 0.78, 0, -0.2]} s={0.92} flat />
        <Apron p={[0.65, 0, -0.45]} mode="sideL" />
        <Pump p={[0.08, 0, -0.3]} f={f} s={1.05} />
        <Steam p={[cx + 0.35, 0.32, -0.05]} f={f} big={0.55} />
        <FgTires />
      </group>; }
    case 'pasar': {
      const cx = -1.25 + (1 - (1 - t) * (1 - t)) * 1.4;
      return <group>
        <Sky kind="day" /><Birds f={f} />
        <Tex id="wall-pasar" p={[0, 1.6, -2.3]} s={[8.4, 3.2]} draw={wallPaint('#ffe9c8', OR, '#c98d54')} />
        <Floor id="floor-tanah" draw={dirtPath('#c8a878', '#8a6a48')} />
        <Sign text="PASAR PAGI" p={[0.18, 2.18, -1.95]} w={1.25} h={0.42} bg={OR_D} />
        {[-1.75, 0.05, 1.85].map((x, i) => <group key={i} position={[x, 0, -1.4]}>
          <B c="#7a4a22" p={[0, 0.5, 0]} s={[1.5, 0.1, 0.8]} />
          {[[-0.65, -0.3], [0.65, -0.3], [-0.65, 0.3], [0.65, 0.3]].map(([lx, lz], k) => <B key={k} c="#5a3616" p={[lx, 0.25, lz]} s={[0.07, 0.5, 0.07]} />)}
          <C c="#5a4028" p={[0, 1.15, 0]} s={[0.035, 1.3, 0.035]} />
          <Cone c={[OR, YE, '#c22a2a'][i]} p={[0, 1.88, 0]} s={[1.05, 0.42, 1.05]} />
          {Array.from({length: 6}, (_, k) => <S key={k} c={['#e85a24', '#7ec83a', '#c22a2a', YE][k % 4]}
            p={[-0.55 + (k % 3) * 0.5, 0.66, -0.18 + Math.floor(k / 3) * 0.36]} s={[0.17, 0.13, 0.17]} />)}
        </group>)}
        <Bike p={[cx + 0.62, 0, -0.18]} s={0.82} flat />
        <Leaves f={f} n={6} />
        <FgTires />
      </group>; }
    case 'jembatan': {
      const cx = -1.45 + (1 - (1 - t) * (1 - t)) * 1.3;
      return <group>
        <Sky kind="day" /><Birds f={f} />
        <S c="#2f7a3a" p={[-2.7, 0.55, -2.7]} s={[1.9, 1.1, 0.7]} />
        <S c="#3f9a3a" p={[2.8, 0.5, -2.7]} s={[1.8, 1.0, 0.7]} />
        <Floor id="floor-sungai" draw={(g, w, h) => { g.fillStyle = '#1a8ab0'; g.fillRect(0, 0, w, h);
          g.fillStyle = 'rgba(255,255,255,.7)';
          for (let i = 0; i < 40; i++) g.fillRect(R(i + 2) * w, R(i + 6) * h, 30 + R(i) * 70, 6); }} />
        <B c="#8a6a48" p={[0, 0.06, -0.4]} s={[6.6, 0.12, 1.6]} />
        <B c={YE} p={[0, 0.13, -0.4]} s={[6.6, 0.03, 0.12]} />
        {Array.from({length: 9}, (_, i) => <B key={i} c="#5a4028" p={[-2.6 + i * 0.65, 0.45, -1.12]} s={[0.07, 0.8, 0.07]} />)}
        <B c={OR} p={[0, 0.88, -1.12]} s={[5.6, 0.08, 0.08]} />
        <B c={OR_D} p={[0, 0.55, -1.12]} s={[5.6, 0.05, 0.05]} />
        <group position={[-0.55, 0, -1.5]}>
          <C c="#5a4028" p={[0, 0.85, 0]} s={[0.04, 1.7, 0.04]} />
          <Sign text="JEMBATAN" p={[0, 1.62, 0.03]} w={1.05} h={0.4} bg={OR_D} />
        </group>
        <Car p={[1.35, 0.1, -0.95]} s={0.95} />
        <Steam p={[1.95, 0.35, -0.5]} f={f} big={0.8} />
        <Apron p={[cx, bob * 0.4, -0.25]} mode="side" />
        <Pump p={[cx + 0.48, 0.02 + bob, -0.02]} f={f} s={0.72} />
        <group position={[-1.7 + Math.sin(f * 0.02) * 0.45, 0.02, 1.0]}>
          <B c="#c22a2a" p={[0, 0.12, 0]} s={[0.95, 0.22, 0.4]} r={[0, 0.2, 0.03]} />
          <C c="#7a4a22" p={[0, 0.45, 0]} s={[0.03, 0.6, 0.03]} />
          <B c={CREAM} p={[0.16, 0.5, 0]} s={[0.34, 0.42, 0.03]} r={[0, 0, Math.sin(f * 0.05) * 0.05]} />
        </group>
      </group>; }
    case 'pompacabut': {
      const pull = t > 0.45 && t < 0.8 ? Math.sin((t - 0.45) / 0.35 * Math.PI) : 0;
      return <group>
        <Tex id="wall-dalam" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#f7c98a', OR, '#7a4a2e')} />
        <Floor id="floor-beton" draw={floorPaint('#8a8f9a', '#767c88', '#4a4e58', 8)} />
        <Sign text="POMPA" p={[0, 2.05, -1.85]} w={0.95} h={0.4} bg={OR_D} />
        {/* tyre rack */}
        {[-2.15, 2.2].map((x, ri) => <group key={ri} position={[x, 0, -1.5]}>
          {[0.45, 1.2, 1.95].map((y, i) => <B key={i} c="#5a4028" p={[0, y, 0]} s={[1.6, 0.07, 0.55]} />)}
          {[-0.75, 0.75].map((lx, i) => <B key={i} c="#3a2a1a" p={[lx, 1.2, 0]} s={[0.08, 2.4, 0.55]} />)}
          {Array.from({length: 6}, (_, i) => <Tire key={i} p={[-0.42 + (i % 2) * 0.84, 0.82 + Math.floor(i / 2) * 0.75, 0.05]} s={0.72} />)}
        </group>)}
        <LampHang p={[-1.2, 3.05, -0.7]} f={f} /><LampHang p={[1.3, 3.05, -0.7]} f={f + 9} c={YE} />
        <Apron p={[-0.6, 0, -0.25]} mode="crouch" />
        <Pump p={[-0.02, 0, -0.2]} f={f} s={0.95} />
        <Tire p={[0.62, 0.58, -0.6]} s={1.3} />
        {/* pliers + nail being pulled */}
        <group position={[0.42 - pull * 0.22, 0.95 + pull * 0.12, -0.05]} rotation={[0, 0, 0.5]}>
          <B c="#c22a2a" p={[-0.1, 0, 0]} s={[0.26, 0.05, 0.05]} r={[0, 0, 0.25]} />
          <B c="#c22a2a" p={[-0.1, -0.07, 0]} s={[0.26, 0.05, 0.05]} r={[0, 0, -0.2]} />
          <B c="#d8dde6" p={[0.1, -0.03, 0]} s={[0.2, 0.045, 0.045]} />
          <C c="#e8ecf2" p={[0.24, -0.03, 0]} s={[0.014, 0.16, 0.014]} r={[0, 0, 1.2]} />
        </group>
        <FgTires />
      </group>; }
    case 'angkatroda':
      return <group>
        <Sky kind="day" /><Birds f={f} />
        <ShopFront sign="RAPI!" signBg="#2f7a3a" f={f} />
        <Apron p={[-0.4, 0, -0.25]} mode="side" />
        <Tire p={[0.2, 0.36 + lift * 0.45, -0.3]} s={0.8} />
        <Glow c="#ffe98a" p={[0.2, 0.95 + lift * 0.45, 0.05]} s={0.07} />
        <Leaves f={f} n={6} />
        <FgTires />
      </group>;
    case 'pospolisi':
      return <group>
        <Sky kind="day" />
        <Tex id="wall-pos" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#dfe8f4', '#2e4a7a', '#2e4a7a')} />
        <Floor id="floor-paving-pos" draw={floorPaint('#b8c4d4', '#9fb0c4', '#5a6a82', 8)} />
        {Array.from({length: 9}, (_, i) => <B key={i} c={i % 2 ? '#ffffff' : '#2e4a7a'} p={[-1.9 + i * 0.475, 2.72, -1.42]} s={[0.475, 0.05, 0.95]} r={[0.42, 0, 0]} />)}
        <Sign text="POS POLISI" p={[0, 2.32, -1.82]} w={1.45} h={0.46} bg="#2e4a7a" />
        <group position={[-1.45, 0, -1.75]}>
          <B c="#2e4a7a" p={[0, 0.95, 0]} s={[1.05, 1.9, 0.08]} />
          <B c="#bff0fa" p={[0, 1.35, 0.06]} s={[0.7, 0.6, 0.03]} />
          <Glow c={YE} p={[0.35, 0.95, 0.08]} s={0.05} />
        </group>
        <group position={[1.5, 1.4, -1.8]}>
          <B c="#ffffff" p={[0, 0, 0]} s={[1.1, 1.2, 0.06]} />
          <B c="#2e4a7a" p={[0, 0.42, 0.05]} s={[0.95, 0.24, 0.03]} />
          {[0.12, -0.12, -0.36].map((y, i) => <B key={i} c="#8a8f9a" p={[0, y, 0.05]} s={[0.85, 0.07, 0.03]} />)}
        </group>
        <Motor p={[1.85, 0, -0.95]} s={0.85} />
        <Cone c={OR} p={[-1.75, 0.32, -0.7]} s={[0.3, 0.65, 0.3]} />
        <Cone c={OR} p={[1.15, 0.32, -0.55]} s={[0.3, 0.65, 0.3]} />
        <Apron p={[-0.65, 0, -0.25]} />
        <FgTires />
      </group>;
    case 'warungkopi':
      return <group>
        <Tex id="wall-warung" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#f4e2c0', '#a8703a', '#6a4526')} />
        <Floor id="floor-plank-warung" draw={planks('#a8703a', '#8a5a2e')} />
        <Sign text="WARUNG KOPI" p={[0, 2.38, -1.85]} w={1.5} h={0.46} bg="#6a4526" />
        {/* shelf of jars + camera sketch board */}
        <group position={[-1.85, 0, -1.55]}>
          {[0.7, 1.35, 2.0].map((y, i) => <B key={i} c="#7a4a22" p={[0, y, 0]} s={[1.5, 0.07, 0.5]} />)}
          {Array.from({length: 9}, (_, i) => <C key={i} c={[OR, YE, '#c22a2a', '#2f7a3a'][i % 4]}
            p={[-0.5 + (i % 3) * 0.5, 0.92 + Math.floor(i / 3) * 0.65, 0.05]} s={[0.14, 0.36, 0.14]} />)}
        </group>
        <group position={[1.42, 1.55, -1.8]} rotation={[0, 0, -0.03]}>
          <B c="#2e3138" p={[0, 0, 0]} s={[1.15, 1.0, 0.06]} />
          <Sign text="KAMERA|DI SINI?" p={[0, 0.12, 0.05]} w={0.95} h={0.62} bg="#2e3138" fg="#ffe98a" />
          <B c="#ffe98a" p={[0, -0.36, 0.05]} s={[0.5, 0.05, 0.02]} />
        </group>
        {/* long table with coffee glasses */}
        <group position={[-0.15, 0, -0.95]}>
          <B c="#8a5a2e" p={[0, 0.62, 0]} s={[2.6, 0.08, 0.75]} />
          {[[-1.15, -0.28], [1.15, -0.28], [-1.15, 0.28], [1.15, 0.28]].map(([x, z], i) => <B key={i} c="#5a3616" p={[x, 0.3, z]} s={[0.08, 0.6, 0.08]} />)}
          {[-0.85, -0.1, 0.65].map((x, i) => <group key={i} position={[x, 0.66, 0.05]}>
            <C c="#f4e2c0" p={[0, 0.09, 0]} s={[0.11, 0.18, 0.11]} />
            <C c="#3a2412" p={[0, 0.17, 0]} s={[0.095, 0.03, 0.095]} />
            <Steam p={[0, 0.22, 0.03]} f={f + i * 13} big={0.65} />
          </group>)}
          <Tin p={[1.05, 0.84, -0.05]} s={0.8} label="KOPI" />
        </group>
        <LampHang p={[-0.9, 3.05, -0.7]} f={f} /><LampHang p={[1.0, 3.05, -0.7]} f={f + 9} c={YE} />
        <Apron p={[0.7, 0, -0.25]} />
        <FgTires />
      </group>;
    case 'nahsepeda': {
      const cx = -1.15 + (1 - (1 - t) * (1 - t)) * 1.2;
      return <group>
        <Sky kind="day" /><Birds f={f} />
        <Tex id="wall-rumah" p={[0, 2.05, -2.1]} s={[8.4, 4.1]} draw={wallPaint('#fdeec8', '#e8a02a', '#a8703a')} />
        <Floor id="floor-rumput" draw={dirtPath('#7ec83a', '#4a8a2a')} />
        <B c="#c98d54" p={[0, 0.04, -0.3]} s={[6.4, 0.08, 1.5]} />
        {/* house: door, window, roof */}
        <group position={[1.35, 0, -1.85]}>
          <B c="#c6530d" p={[0, 2.55, 0]} s={[2.3, 0.16, 0.9]} r={[0, 0, 0.12]} />
          <B c="#6a4526" p={[-0.45, 0.85, 0.05]} s={[0.75, 1.7, 0.08]} />
          <Glow c={YE} p={[-0.2, 0.9, 0.12]} s={0.05} />
          <B c="#bff0fa" p={[0.55, 1.35, 0.05]} s={[0.8, 0.85, 0.05]} />
          <B c="#6a4526" p={[0.55, 1.35, 0.09]} s={[0.06, 0.85, 0.03]} />
        </group>
        <group position={[-1.15, 0, -1.45]}>
          <C c="#5a4028" p={[0, 0.8, 0]} s={[0.04, 1.6, 0.04]} />
          <Sign text="RUMAH" p={[0, 1.55, 0.03]} w={0.85} h={0.4} bg={OR_D} />
        </group>
        {/* picket fence */}
        {Array.from({length: 11}, (_, i) => <B key={i} c={i % 2 ? CREAM : YE} p={[-2.5 + i * 0.5, 0.42, -1.25]} s={[0.11, 0.85, 0.05]} />)}
        <B c="#8a5a2e" p={[0, 0.62, -1.28]} s={[5.4, 0.07, 0.04]} />
        <Tree p={[-2.2, 0, -0.9]} s={1.1} />
        <Apron p={[cx, 0, -0.2]} mode="side" />
        <Bike p={[cx + 0.62, 0, -0.28]} s={0.85} flat />
        <Leaves f={f} n={6} />
        <FgTires />
      </group>; }
    case 'tambalsendiri':
      return <group>
        <Sky kind="day" /><Birds f={f} />
        <Tex id="wall-rumah2" p={[0, 2.05, -2.1]} s={[8.4, 4.1]} draw={wallPaint('#fdeec8', '#e8a02a', '#a8703a')} />
        <Floor id="floor-rumput" draw={dirtPath('#7ec83a', '#4a8a2a')} />
        <B c="#c98d54" p={[0, 0.04, -0.3]} s={[6.4, 0.08, 1.5]} />
        {Array.from({length: 11}, (_, i) => <B key={i} c={i % 2 ? YE : CREAM} p={[-2.5 + i * 0.5, 0.42, -1.3]} s={[0.11, 0.85, 0.05]} />)}
        <Tree p={[2.15, 0, -1.0]} s={1.2} />
        <group position={[-1.7, 0, -1.1]}>
          <C c="#b85a32" p={[0, 0.2, 0]} s={[0.26, 0.4, 0.26]} />
          <S c="#2f7a4a" p={[0, 0.58, 0]} s={[0.32, 0.28, 0.32]} />
          <Glow c="#e85a7a" p={[0.16, 0.72, 0.16]} s={0.055} /><Glow c={YE} p={[-0.14, 0.68, 0.18]} s={0.05} />
        </group>
        <Apron p={[-0.55, 0, -0.25]} mode="crouch" />
        <Pump p={[0.02, 0, -0.22]} f={f} s={0.85} />
        <Bike p={[0.68, 0, -0.55]} s={0.88} flat />
        <Tin p={[-1.15, 0.18, 0.25]} s={0.9} />
        <Leaves f={f} n={5} />
        <FgTires />
      </group>;
    case 'kalengbayar': {
      const coinU = (lf % 42) / 42;
      return <group>
        <Tex id="wall-kaleng" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallPaint('#f7c98a', OR, '#7a4a2e')} />
        <Floor id="floor-plank-kaleng" draw={planks('#a8703a', '#8a5a2e')} />
        <B c="#7a4a22" p={[0, 0.42, -0.8]} s={[3.0, 0.14, 0.9]} />
        <Tex id="tin-insert" p={[0, 1.18, -0.62]} s={[1.32, 1.48]} r={[0, 0, -0.02]} draw={tinTex('BISKUIT', 'BAYAR SENDIRI')} basic />
        {/* falling coin */}
        <C c={YE} p={[0.18, 2.05 - coinU * 0.55, -0.45]} s={[0.11, 0.03, 0.11]} r={[1.2, 0, lf * 0.15]} />
        <Glow c="#ffe98a" p={[0.18, 1.52, -0.4]} s={0.06 + 0.03 * Math.sin(f * 0.3)} />
        <Tin p={[-1.25, 0.68, -0.55]} s={0.95} />
        <Pump p={[1.3, 0, -0.7]} f={f} s={0.9} />
        <LampHang p={[0, 3.0, -0.6]} f={f} />
        <FgTires />
      </group>; }
    case 'sapumalam': {
      const cx = -0.75 + (1 - (1 - t) * (1 - t)) * 1.05;
      const sw = Math.sin(lf * 0.16);
      return <group>
        <Sky kind="night" />
        <Floor id="floor-aspal-night" draw={asphalt} />
        <LampPost p={[-1.65, 0, -1.5]} f={f} /><LampPost p={[1.85, 0, -1.85]} f={f + 7} />
        <S c="#1c2140" p={[-2.9, 0.5, -2.7]} s={[1.9, 1.0, 0.7]} />
        <S c="#232a52" p={[2.9, 0.45, -2.7]} s={[1.8, 0.9, 0.7]} />
        <group position={[0.95, 0, -1.55]}>
          <C c="#3a3e46" p={[0, 0.8, 0]} s={[0.04, 1.6, 0.04]} />
          <Sign text="MALAM" p={[0, 1.52, 0.03]} w={0.78} h={0.36} bg="#232a52" fg="#ffe98a" />
        </group>
        <Tree p={[-2.25, 0, -1.15]} s={1.05} c="#1c3a2a" />
        <Apron p={[cx, 0, -0.2]} mode="side" />
        {/* broom sweeping */}
        <group position={[cx + 0.42 + sw * 0.14, 0, 0.02]} rotation={[0, 0, -0.55 + sw * 0.16]}>
          <C c="#8a5a2e" p={[0, 0.62, 0]} s={[0.028, 1.25, 0.028]} />
          <Cone c="#d8b86a" p={[0, 0.02, 0]} s={[0.18, 0.34, 0.1]} r={[Math.PI, 0, 0]} />
        </group>
        {/* sack full of nails */}
        <group position={[cx - 0.55, 0, 0.15]}>
          <S c="#a8703a" p={[0, 0.3, 0]} s={[0.34, 0.36, 0.3]} />
          <C c="#7a4a22" p={[0, 0.62, 0]} s={[0.16, 0.14, 0.16]} />
          {Array.from({length: 7}, (_, i) => <C key={i} c="#d8dde6" p={[-0.12 + R(i + 4) * 0.24, 0.72, R(i + 9) * 0.14 - 0.07]} s={[0.012, 0.14, 0.012]} r={[0.4, 0, R(i) * 1.2 - 0.6]} />)}
        </group>
        <Nails p={[cx + 0.75, -0.02, 0.25]} f={f} n={3} />
        <FgTires />
      </group>; }
    case 'pelangganlagi': {
      const cx = -1.3 + (1 - (1 - t) * (1 - t)) * 0.85;
      const sx = -0.2 + (1 - (1 - t) * (1 - t)) * 0.65;
      return <group>
        <Sky kind="day" /><Birds f={f} />
        <S c="#3f9a3a" p={[-2.8, 0.5, -2.7]} s={[1.9, 1.0, 0.7]} />
        <S c="#2f7a3a" p={[2.9, 0.45, -2.7]} s={[1.8, 0.9, 0.7]} />
        <Floor id="floor-kampung" draw={dirtPath('#c8a878', '#8a6a48')} />
        <B c={ASP} p={[0, 0.04, -0.35]} s={[6.6, 0.08, 1.7]} />
        <B c={YE} p={[0, 0.09, -0.35]} s={[6.6, 0.025, 0.11]} />
        {/* village houses */}
        {[[-2.0, '#f7d9a8', OR_D], [-0.55, '#fdeec8', '#c22a2a'], [0.95, '#ffe9b8', '#2f7a3a']].map(([x, wall, roof], i) => <group key={i} position={[x as number, 0, -1.95]}>
          <B c={wall as string} p={[0, 0.85, 0]} s={[1.25, 1.7, 0.5]} />
          <B c={roof as string} p={[0, 1.82, 0]} s={[1.5, 0.16, 0.8]} r={[0, 0, i % 2 ? 0.1 : -0.1]} />
          <B c="#6a4526" p={[-0.28, 0.6, 0.28]} s={[0.45, 1.2, 0.05]} />
          <B c="#bff0fa" p={[0.32, 1.15, 0.28]} s={[0.45, 0.55, 0.05]} />
        </group>)}
        <group position={[1.08, 0, -1.45]}>
          <C c="#5a4028" p={[0, 0.85, 0]} s={[0.04, 1.7, 0.04]} />
          <Sign text="KAMPUNG|SEBELAH" p={[0, 1.9, 0.03]} w={0.95} h={0.58} bg={OR_D} />
        </group>
        <Tree p={[-2.45, 0, -1.0]} s={1.0} />
        <Motor p={[cx + 0.78, 0, -0.15]} s={0.92} flat />
        <Bike p={[sx + 0.68, 0, -0.8]} s={0.85} flat />
        <Apron p={[1.0, 0, -0.45]} />
        <Leaves f={f} n={6} />
        <FgTires />
      </group>; }
    case 'bengkelramai':
      return <group>
        <Sky kind="day" /><Birds f={f} />
        <ShopFront sign="TAMBAL RAPI" signBg="#2f7a3a" queue bright f={f} signX={-0.28} />
        <Apron p={[-0.5, 0, -0.25]} />
        {/* cookie tin on a small table, centre foreground */}
        <group position={[0.18, 0, 0.28]}>
          <B c="#8a5a2e" p={[0, 0.44, 0]} s={[0.85, 0.07, 0.6]} />
          {[[-0.35, -0.22], [0.35, -0.22], [-0.35, 0.22], [0.35, 0.22]].map(([x, z], i) => <B key={i} c="#5a3616" p={[x, 0.21, z]} s={[0.06, 0.42, 0.06]} />)}
          <Tin p={[0, 0.66, 0]} s={1.05} label="KUE" />
          {Array.from({length: 4}, (_, i) => <C key={i} c="#d8a860" p={[-0.28 + i * 0.19, 0.5, 0.22]} s={[0.075, 0.035, 0.075]} />)}
        </group>
        <Tire p={[-1.25, 0.42, -0.55]} s={0.95} />
        <Leaves f={f} n={7} />
        <FgTires />
      </group>;
    default:
      return <group><Sky kind="day" /><Floor id="floor-aspal" draw={asphalt} /></group>;
  }
};
export const SetAfter: React.FC<P> = () => null;
