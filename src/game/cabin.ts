import * as THREE from 'three';
import type { Assets } from './assets';
import { Builder, rgb } from './builder';
import type { RGB } from './config';
import { Hands, type Reach } from './hands';
import { DEG, clamp, hash2, lerp, noise2, smooth } from './math';
import { bar, mesh, rbox, smax, smin, type Field } from './sdf';
import { bonnetMaterial, cabinMaterial, makeCabinUniforms, mirrorMaterial, type WorldUniforms } from './shaders';
import type { RadioFace } from './sound';
import { emblemTexture } from './emblem';
import { canvas, grainTexture, toTex, whiteTexture } from './textures';
import { BLADE, GLASS, PIVOTS, Windshield } from './windshield';

const clock = (s: number) => {
  const v = Math.max(0, Math.floor(s));
  return `${Math.floor(v / 60)}:${String(v % 60).padStart(2, '0')}`;
};

export const EYE = new THREE.Vector3(-0.33, 1.2, 0.19);

const WHEEL = new THREE.Vector3(-0.33, 0.874, -0.355);
const RIM = 0.184;
const TILT = 24 * DEG;
/** Lean of the centre console. */
const LEAN = -0.25;
const RADIO = new THREE.Vector3(0.058, 0.7, -0.5266);
const GEAR_PIVOT = new THREE.Vector3(0.055, 0.52, -0.335);
const GEAR_TOP = new THREE.Vector3(0.045, 0.7, -0.235);
/** Bottom edge of the glove box lid, where it hinges. */
const HINGE = new THREE.Vector3(0.387, 0.8195, -0.5608);

const PLASTIC = rgb(0x1c1c1f);
const DARK = rgb(0x141416);
const BLACK = rgb(0x111112);
const RUBBER = rgb(0x161617);
const CHROME = rgb(0xc3c6ca);
const LINER = rgb(0x8a857a);
const SNOW: RGB = [0.76, 0.8, 0.86];

export interface CabinState {
  wheel: number;
  kmh: number;
  rpm: number;
  gas: number;
  gear: number;
  odo: number;
  hand: boolean;
  wipers: 0 | 1 | 2;
  starting: boolean;
  fuel: number;
  heat: number;
  ax: number;
  ay: number;
  lit: number;
  clockH: number;
  clockM: number;
  reach: Reach;
  /** Vertical acceleration of the body on its springs, m/s². */
  bump: number;
  time: number;
}

/** VAZ-2107 instrument cluster bounds in car space. */
const CLUSTER = { x0: -0.542, x1: -0.118, y0: 0.826, y1: 0.96, px: 1600 };
const CY = (CLUSTER.y0 + CLUSTER.y1) / 2;
/** Canvas pixels per unit of the cluster drawing. */
const FINE = 3;
/** The plate leans back a little, top further from the driver. */
const PLATE = { z: -0.606, lean: -0.0615 };
const plateZ = (y: number) => lerp(PLATE.z + 0.008, PLATE.z, (y - CLUSTER.y0) / (CLUSTER.y1 - CLUSTER.y0));

const DIALS = {
  tacho: { x: -0.409, y: CY, r: 0.053 },
  speed: { x: -0.251, y: CY, r: 0.053 },
  econ: { x: -0.501, y: CY + 0.019, r: 0.023 },
  heat: { x: -0.501, y: CY - 0.041, r: 0.023 },
  fuel: { x: -0.159, y: CY + 0.019, r: 0.023 },
  volt: { x: -0.159, y: CY - 0.041, r: 0.023 },
};

interface ClusterArt {
  base: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  tex: THREE.CanvasTexture;
}

/** Faces of the 2107 gauges: econometer and temperature, tachometer, lamps, speedometer, fuel and voltage. */
function makeClusterArt(): ClusterArt {
  const S = CLUSTER.px;
  const W = Math.round((CLUSTER.x1 - CLUSTER.x0) * S);
  const H = Math.round((CLUSTER.y1 - CLUSTER.y0) * S);
  const [base, g] = canvas(W * FINE, H * FINE);
  g.scale(FINE, FINE);
  g.lineJoin = 'round';
  const px = (x: number) => (x - CLUSTER.x0) * S;
  const py = (y: number) => (CLUSTER.y1 - y) * S;
  g.fillStyle = '#141516';
  g.fillRect(0, 0, W, H);

  const face = (x: number, y: number, r: number) => {
    // Warm bulb shining down into the cup of the dial.
    const wash = g.createRadialGradient(x, y - r * 0.9, r * 0.15, x, y, r * 1.15);
    wash.addColorStop(0, '#3a2410');
    wash.addColorStop(0.55, '#1d1208');
    wash.addColorStop(1, '#0b0705');
    g.fillStyle = wash;
    g.beginPath();
    g.arc(x, y, r + 2, 0, Math.PI * 2);
    g.fill();
    // Matt paint is never quite even.
    const e = g.createRadialGradient(x - r * 0.3, y - r * 0.4, r * 0.1, x, y, r * 1.1);
    e.addColorStop(0, 'rgba(255,255,255,.035)');
    e.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = e;
    g.fill();
  };
  // Everything on this plate is lit by one amber bulb, as on the reference car.
  const INK = '#ffb648';
  const deg = (f: number) => (-129.6 + 259.2 * f) * DEG;
const spoke = (x: number, y: number, a: number, r0: number, r1: number) => {
    g.beginPath();
    g.moveTo(x + Math.sin(a) * r0, y - Math.cos(a) * r0);
    g.lineTo(x + Math.sin(a) * r1, y - Math.cos(a) * r1);
    g.stroke();
  };

  const big = (d: { x: number; y: number; r: number }, marks: string[], minor: number, zone: [number, number, string][], unit: string[], size: number) => {
    const x = px(d.x);
    const y = py(d.y);
    const r = d.r * S;
    face(x, y, r);
    g.lineCap = 'butt';
    for (const [a, b, col] of zone) {
      g.strokeStyle = col;
      g.lineWidth = 4.6;
      g.beginPath();
      g.arc(x, y, r - 6.2, deg(a) - Math.PI / 2, deg(b) - Math.PI / 2);
      g.stroke();
    }
    const n = (marks.length - 1) * minor;
    for (let i = 0; i <= n; i++) {
      const maj = i % minor === 0;
      const half = minor % 2 === 0 && i % (minor / 2) === 0;
      const f = i / n;
      g.strokeStyle = f >= 0.75 ? '#cf3a28' : f >= 0.688 ? '#d9a63a' : INK;
      g.lineWidth = maj ? 2.5 : half ? 1.5 : 1;
      spoke(x, y, deg(f), r - 3.6, r - (maj ? 14 : half ? 10.5 : 8.5));
    }
    g.fillStyle = INK;
    g.font = `700 ${size}px "PT Sans Narrow", sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    marks.forEach((s, i) => {
      const a = deg(i / (marks.length - 1));
      g.fillText(s, x + Math.sin(a) * (r - 24.5), y - Math.cos(a) * (r - 24.5) + 0.5);
    });
    g.fillStyle = '#c98f3e';
    g.font = '400 10px "PT Sans Narrow", sans-serif';
    unit.forEach((s, i) => g.fillText(s, x, y + r * (0.62 + i * 0.16)));
  };
  big(DIALS.tacho, ['0', '10', '20', '30', '40', '50', '60', '70', '80'], 4, [[0.6875, 0.75, '#d9a63a'], [0.75, 1, '#cf3a28']], ['×100', 'мин⁻¹'], 15);
  big(DIALS.speed, ['0', '20', '40', '60', '80', '100', '120', '140', '160', '180'], 4, [], ['км/ч'], 14);

  // Small corner gauges sweep 100 degrees over a pivot near the bottom edge.
  const small = (d: { x: number; y: number; r: number }, bands: [number, number, string][], label: (x: number, y: number) => void) => {
    const x = px(d.x);
    const y = py(d.y + 0.008);
    const r = d.r * S;
    face(x, y, r);
    const pv = y + r * 0.42;
    const rad = r * 0.92;
    g.lineWidth = 3.4;
    for (const [a, b, col] of bands) {
      g.strokeStyle = col;
      g.beginPath();
      g.arc(x, pv, rad, (-140 + 100 * a) * DEG, (-140 + 100 * b) * DEG);
      g.stroke();
    }
    g.strokeStyle = INK;
    g.lineWidth = 1.7;
    for (const f of [0, 0.5, 1]) spoke(x, pv, (-50 + 100 * f) * DEG, rad + 2, rad - 5);
    g.fillStyle = g.strokeStyle = INK;
    label(x, y);
  };
  g.textAlign = 'center';
  small(DIALS.econ, [[0, 0.42, '#4fa862'], [0.42, 0.66, '#7fae3f'], [0.66, 0.85, '#d9a63a'], [0.85, 1, '#cf3a28']], (x, y) => {
    g.strokeStyle = '#e9eee6';
    g.lineWidth = 1.2;
    g.beginPath();
    g.moveTo(x - 4, y + 8);
    g.lineTo(x - 1, y + 1);
    g.lineTo(x + 2, y + 6);
    g.lineTo(x + 5, y - 4);
    g.stroke();
    g.font = '700 8.5px "PT Sans Narrow", sans-serif';
    g.fillText('ECON', x, y + 3);
  });
  small(DIALS.heat, [[0, 0.22, '#c9d2cb'], [0.22, 0.78, '#4fa862'], [0.78, 1, '#cf3a28']], (x, y) => {
    g.lineWidth = 1.4;
    g.beginPath();
    g.moveTo(x, y - 4);
    g.lineTo(x, y + 4);
    g.moveTo(x, y - 2.5);
    g.lineTo(x + 3, y - 2.5);
    g.moveTo(x, y + 0.5);
    g.lineTo(x + 3, y + 0.5);
    g.stroke();
    g.beginPath();
    g.arc(x, y + 5, 2, 0, 7);
    g.fill();
  });
  small(DIALS.fuel, [[0, 0.22, '#cf3a28'], [0.22, 0.6, '#5fae5f'], [0.6, 1, '#2f86d8']], (x, y) => {
    g.font = '700 8px "PT Sans Narrow", sans-serif';
    g.fillText('БЕНЗ', x, y + 10);
    g.fillRect(x - 4, y - 3, 6, 9);
    g.fillStyle = '#0b0c0d';
    g.fillRect(x - 2.8, y - 1.8, 3.6, 2.6);
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(x + 2, y);
    g.lineTo(x + 4.6, y + 1.5);
    g.lineTo(x + 4.6, y + 5.5);
    g.stroke();
  });
  small(DIALS.volt, [[0, 0.28, '#cf3a28'], [0.28, 0.76, '#4fa862'], [0.76, 1, '#cf3a28']], (x, y) => {
    g.lineWidth = 1.1;
    g.strokeRect(x - 5.5, y - 1, 11, 6.5);
    g.fillRect(x - 3.8, y - 2.8, 2.2, 1.8);
    g.fillRect(x + 1.6, y - 2.8, 2.2, 1.8);
  });

  // Two bulbs above the scales: the light thins out towards the bottom.
  g.globalCompositeOperation = 'multiply';
  for (const d of Object.values(DIALS)) {
    const x = px(d.x);
    const y = py(d.y);
    const r = d.r * S;
    const e = g.createRadialGradient(x, y - r * 1.2, r * 0.3, x, y - r * 0.6, r * 2.2);
    e.addColorStop(0, '#ffe6c4');
    e.addColorStop(0.5, '#c79a6a');
    e.addColorStop(1, '#6b4c30');
    g.fillStyle = e;
    g.beginPath();
    g.arc(x, y, r + 6, 0, Math.PI * 2);
    g.fill();
  }
  g.globalCompositeOperation = 'source-over';

  const [live, ctx] = canvas(W * FINE, H * FINE);
  ctx.drawImage(base, 0, 0);
  return { base, ctx, tex: toTex(live) };
}

function heaterTexture() {
  const [c, g] = canvas(768, 288);
  g.scale(3, 3);
  g.fillStyle = '#241811';
  g.fillRect(0, 0, 256, 96);
  g.fillStyle = '#08080a';
  g.fillRect(10, 14, 34, 68);
  const wedge = (y: number, col: string) => {
    g.fillStyle = col;
    g.beginPath();
    g.moveTo(54, y + 3);
    g.lineTo(86, y - 4);
    g.lineTo(86, y + 4);
    g.fill();
  };
  wedge(24, '#c03c2a');
  wedge(50, '#2f6fb8');
  g.strokeStyle = '#e0a462';
  g.lineWidth = 1.5;
  g.strokeRect(62, 69, 17, 10);
  for (const y of [24, 50, 74]) {
    g.fillStyle = '#050506';
    g.fillRect(96, y - 4, 144, 8);
    g.strokeStyle = '#c08b4c';
    g.lineWidth = 1;
    g.strokeRect(96, y - 4, 144, 8);
  }
  return toTex(c);
}

/** Punched plastic over the dash speakers. */
function grilleTexture() {
  const [c, g] = canvas(376, 200);
  g.fillStyle = '#29292b';
  g.fillRect(0, 0, 376, 200);
  for (let j = 0; j < 12; j++)
    for (let i = 0; i < 23; i++) {
      const x = 12 + i * 16 + (j % 2) * 8;
      const y = 12 + j * 16;
      g.fillStyle = '#030303';
      g.beginPath();
      g.arc(x, y, 4.6, 0, 7);
      g.fill();
      g.fillStyle = 'rgba(255,255,255,.07)';
      g.beginPath();
      g.arc(x, y + 5.2, 3.6, Math.PI * 1.1, Math.PI * 1.9);
      g.fill();
    }
  return toTex(c);
}

function clockTexture() {
  const [c, g] = canvas(384, 384);
  g.scale(3, 3);
  const r = 64;
  g.fillStyle = '#0c0d0f';
  g.fillRect(0, 0, 128, 128);
  g.strokeStyle = g.fillStyle = '#e8ece4';
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2;
    const h = i % 5 === 0;
    g.lineWidth = h ? 2.6 : 1;
    g.beginPath();
    g.moveTo(r + Math.sin(a) * 58, r - Math.cos(a) * 58);
    g.lineTo(r + Math.sin(a) * (h ? 48 : 54), r - Math.cos(a) * (h ? 48 : 54));
    g.stroke();
  }
  g.font = '700 17px "PT Sans Narrow", sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  for (const [s, x, y] of [['12', 0, -37], ['3', 38, 1], ['6', 0, 38], ['9', -38, 1]] as [string, number, number][]) g.fillText(s, r + x, r + y);
  g.font = '400 8px "PT Sans Narrow", sans-serif';
  g.fillStyle = '#98a098';
  g.fillText('КВАРЦ', r, r + 19);
  return toTex(c);
}

/** Name plate, three little icons and the ship from the horn pad. */
function badgesTexture() {
  const [c, g] = canvas(1024, 512);
  g.scale(4, 4);
  const grd = g.createLinearGradient(0, 0, 0, 40);
  grd.addColorStop(0, '#e3e5e8');
  grd.addColorStop(0.5, '#a9adb3');
  grd.addColorStop(1, '#7c8087');
  g.fillStyle = grd;
  g.fillRect(0, 0, 160, 40);
  g.fillStyle = '#131416';
  g.fillRect(3, 3, 154, 34);
  g.fillStyle = grd;
  g.font = '700 25px "PT Sans Narrow", sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('L A D A', 80, 21);
  // Four mounting screws of the plate.
  g.fillStyle = '#0c0d0e';
  for (const x of [10, 60, 105, 150]) { g.beginPath(); g.arc(x, 19.5, 1.5, 0, 7); g.fill(); }

  g.fillStyle = '#121315';
  g.fillRect(0, 48, 128, 72);
  g.fillStyle = '#c9ccd2';
  g.fill(new Path2D('M57 63q19 7 28 26l-28 4z'));
  g.fill(new Path2D('M36 91q7-3 9-21l5 2q-1 14-3 19h44q-3 8-12 10H44q-6-3-8-10z'));

  g.fillStyle = '#c9b98f';
  g.fillRect(164, 4, 88, 52);
  g.strokeStyle = '#6e5a34';
  g.lineWidth = 1.6;
  g.strokeRect(166, 6, 84, 48);
  for (let i = 0; i < 3; i++) {
    const x = 171 + i * 27;
    const e = g.createLinearGradient(x, 11, x, 49);
    e.addColorStop(0, '#c79a45');
    e.addColorStop(1, '#8a5f28');
    g.fillStyle = e;
    g.fillRect(x, 10, 22, 40);
    g.fillStyle = '#ecca7c';
    g.beginPath();
    g.arc(x + 11, 22, 7.4, 0, 7);
    g.fill();
    g.fillStyle = ['#5c2a22', '#2c3a58', '#4e3324'][i];
    g.fill(new Path2D(`M${x + 2} 50q0-21 9-22q9 1 9 22z`));
    g.fillStyle = '#7c5135';
    g.beginPath();
    g.ellipse(x + 11, 23, 3.4, 4.6, 0, 0, 7);
    g.fill();
  }
  return toTex(c);
}

/** Grey ribbed seat cloth of the 2107: fine woven stripes with a diamond weave. */
function fabricTexture() {
  const [c, g] = canvas(256, 256);
  g.fillStyle = '#3c4046';
  g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y++)
    for (let x = 0; x < 256; x++) {
      const weave = (Math.sin(x * 1.15) * Math.sin(y * 1.15)) * 0.5 + 0.5;
      const rib = (Math.sin((x + y) * 0.11) * 0.5 + 0.5) * 0.22;
      const fleck = (noise2(x / 2.4, y / 2.4, 91) - 0.5) * 0.14;
      const v = 0.72 + weave * 0.2 + rib + fleck;
      const r = 62 * v;
      g.fillStyle = `rgb(${r | 0},${(r * 1.04) | 0},${(r * 1.12) | 0})`;
      g.fillRect(x, y, 1, 1);
    }
  return toTex(c);
}

/** The cardboard fir tree every Zhiguli had under its mirror. */
function charmTexture() {
  const [c, g] = canvas(256, 384);
  g.scale(2, 2);
  g.strokeStyle = '#d8d4c8';
  g.lineWidth = 1.4;
  g.beginPath();
  g.moveTo(64, 0);
  g.quadraticCurveTo(62, 30, 64, 62);
  g.stroke();
  const e = g.createLinearGradient(0, 60, 0, 190);
  e.addColorStop(0, '#3f9a5c');
  e.addColorStop(1, '#1f6238');
  g.fillStyle = e;
  g.fill(new Path2D('M64 60q8 16 22 26q-6 2-9 1q9 16 25 28q-8 3-13 2q10 17 27 30q-17 7-42 7v20H54v-20q-25 0-42-7q17-13 27-30q-5 1-13-2q16-12 25-28q-3 1-9-1q14-10 22-26z'));
  g.fillStyle = 'rgba(255,255,255,.82)';
  g.font = '700 17px "PT Sans Narrow", sans-serif';
  g.textAlign = 'center';
  g.fillText('ТАЙГА', 64, 140);
  return toTex(c);
}

/** Centre, size and face of every air vent. */
const VENTS: [number, number, number, number, number][] = [
  [-0.044, 0.938, 0.114, 0.052, -0.5545], [0.084, 0.938, 0.114, 0.052, -0.5545], [-0.628, 0.904, 0.094, 0.048, -0.5605], [0.641, 0.9, 0.094, 0.048, -0.5605],
];

/** Padded top, hood over the gauges, console and column: one moulded piece. */
const dash: Field = (x, y, z) => {
  let d = rbox(x, y - 0.862, z + 0.715, 0.735, 0.083, 0.135, 0.03);
  d = smin(d, rbox(x + 0.2, y - 0.9, z + 0.655, 0.372, 0.096, 0.115, 0.028), 0.03);
  d = smin(d, rbox(x - 0.45, y - 0.874, z + 0.66, 0.27, 0.067, 0.098, 0.02), 0.016);
  d = smin(d, rbox(x + 0.65, y - 0.874, z + 0.66, 0.085, 0.067, 0.098, 0.02), 0.016);
  // A soft roll along the top of the glove box, as on the real pad.
  d = smin(d, rbox(x - 0.45, y - 0.939, z + 0.585, 0.262, 0.008, 0.02, 0.008), 0.012);
  // Parcel shelf under the glove box.
  d = smax(d, -rbox(x - 0.44, y - 0.75, z + 0.59, 0.262, 0.052, 0.15, 0.02), 0.012);
  d = smin(d, rbox(x - 0.44, y - 0.71, z + 0.64, 0.27, 0.011, 0.1, 0.008), 0.01);
  // The glove box itself, behind its lid.
  d = smax(d, -rbox(x - 0.387, y - 0.8755, z + 0.6, 0.189, 0.0565, 0.05, 0.004), 0.003);

  // Console, leaning towards the driver.
  const cy = y - 0.655;
  const cz = z + 0.575;
  const ly = cy * 0.9689 - cz * 0.2474;
  const lz = cy * 0.2474 + cz * 0.9689;
  d = smin(d, rbox(x - 0.058, ly, lz, 0.106, 0.17, 0.058, 0.014), 0.014);
  d = smax(d, -rbox(x - 0.058, ly - 0.0316, lz - 0.052, 0.0945, 0.0302, 0.03, 0.003), 0.003);
  d = smax(d, -rbox(x - 0.058, ly + 0.052, lz - 0.052, 0.09, 0.022, 0.034, 0.006), 0.005);

  // Steering column.
  const sy = y - 0.815;
  const sz = z + 0.478;
  d = smin(d, rbox(x + 0.33, sy * 0.9135 - sz * 0.4067, sy * 0.4067 + sz * 0.9135, 0.05, 0.043, 0.115, 0.028), 0.02);

  // Recess of the gauges, narrowing inwards.
  const k = clamp((-0.54 - z) / 0.066, 0, 1);
  const qx = Math.abs(x + 0.33) - (0.2135 - 0.01 * k) + 0.014;
  const qy = Math.abs(y - 0.893) - (0.071 - 0.008 * k) + 0.014;
  const hole = Math.sqrt(Math.max(qx, 0) ** 2 + Math.max(qy, 0) ** 2) + Math.min(Math.max(qx, qy), 0) - 0.014;
  d = smax(d, -Math.max(hole, -0.612 - z), 0.009);
  // Bay of the vents and heater levers, and the ducts themselves.
  d = smax(d, -rbox(x - 0.022, y - 0.888, z + 0.53, 0.129, 0.072, 0.026, 0.01), 0.006);
  for (const [vx, vy, w, h, vz] of VENTS) d = smax(d, -rbox(x - vx, y - vy, z - vz + 0.03, w / 2 - 0.001, h / 2 - 0.001, 0.034, 0.003), 0.002);
  return d;
};

/** Four-spoke wheel of the 2107, in its own plane. */
const wheel: Field = (x, y, z) => {
  const q = Math.sqrt(x * x + y * y);
  const a = q - RIM;
  let rim = Math.sqrt(a * a + z * z * 1.06) - 0.0138;
  if (rim > 0.03 && q > RIM) return rim;
  if (rim < 0.02) {
    // Finger waves moulded into the back, a swell for each thumb above the upper spokes.
    const ang = Math.atan2(y, Math.abs(x));
    const back = z < 0 ? Math.min(1, -z / 0.007) : 0;
    rim -= 0.001 * Math.cos(ang * 38) * back + 0.0022 * Math.exp(-(((ang - 0.13) / 0.24) ** 2));
  }
  const ax = Math.abs(x);
  let d = smin(
    bar(ax, y, z, 0.03, 0.006, -0.014, 0.176, -0.012, -0.001, 0.0245, 0.0185, 0.0105, 0.008),
    bar(ax, y, z, 0.026, -0.022, -0.014, 0.106, -0.145, -0.001, 0.0235, 0.018, 0.0105, 0.008),
    0.034,
  );
  d = smin(d, rbox(x, y + 0.006, z + 0.012, 0.068, 0.039, 0.0165, 0.015), 0.022);
  d = smin(d, rim, 0.016);
  // Oval seat of the badge.
  const oval = (Math.sqrt((x / 0.0345) ** 2 + (y / 0.02) ** 2) - 1) * 0.02;
  return smax(d, -Math.max(oval, Math.abs(z - 0.0045) - 0.0035), 0.0018);
};

/** Driver's door card of the 2107, moulded vinyl as on the photographs: a padded
 *  sill roll over the frame, plain upper panel under the bright strip, a pressed
 *  pleated band set against the window, a low round-edged pull with the
 *  silver-clipped handle above it and a carpet pocket at the foot. */
const door: Field = (x, y, z) => {
  // Frame, with its innermost face at y = 0.60.
  let d = rbox(x + 0.79, y - 0.6, z + 0.15, 0.084, 0.335, 0.86, 0.012);
  // Padded sill roll leaning into the car over the window seal.
  d = smin(d, rbox(x + 0.713, y - 0.922, z + 0.15, 0.031, 0.023, 0.85, 0.02), 0.02);
  // Pressed pleats of the soft band against the window.
  const band = smooth(0.842, 0.86, y) * smooth(0.905, 0.89, y) * smooth(-0.54, -0.5, z) * smooth(0.32, 0.28, z);
  d -= (0.0022 + 0.0022 * Math.cos(y * 282.7)) * band;
  // Groove between the band and the plain upper panel.
  d += 0.0016 * Math.exp(-(((y - 0.838) / 0.003) ** 2));
  // Lower pull with a finger hollow and a raised lip.
  d = smin(d, rbox(x + 0.659, y - 0.744, z - 0.04, 0.047, 0.031, 0.24, 0.026), 0.024);
  // Release handle above the pull, bare metal on both cars in the pictures.
  d = smax(d, -rbox(x + 0.655, y - 0.838, z + 0.37, 0.026, 0.026, 0.057, 0.016), 0.008);
  // Carpet carpet-pocket at the foot.
  d = smin(d, rbox(x + 0.703, y - 0.44, z + 0.14, 0.014, 0.058, 0.42, 0.013), 0.013);
  return d;
};

interface Spring {
  a: number;
  v: number;
}

export class Cabin {
  readonly scene = new THREE.Scene();
  readonly cam = new THREE.PerspectiveCamera(58, 16 / 9, 0.04, 8);
  readonly u = makeCabinUniforms();
  readonly glass = new Windshield();
  /** Hit target for clicks on the stereo in the console. */
  readonly radioFace: THREE.Mesh;

  private readonly wheelSpin = new THREE.Group();
  private readonly hands: Hands;
  private readonly needles: Record<keyof typeof DIALS, THREE.Object3D>;
  private readonly clockHour: THREE.Object3D;
  private readonly clockMin: THREE.Object3D;
  private readonly wiperStalk: THREE.Object3D;
  private readonly gearLever = new THREE.Group();
  private readonly handbrakeLever = new THREE.Group();
  private readonly wipers: THREE.Object3D[] = [];
  private readonly litMats: { m: THREE.ShaderMaterial; k: number }[] = [];
  private readonly radioMat: THREE.ShaderMaterial;
  private readonly volKnob: THREE.Object3D;
  private readonly charm = new THREE.Group();
  private readonly rosary!: THREE.Group;
  private readonly swing = { x: 0, z: 0, vx: 0, vz: 0 };

  // Loose things: the glove box lid on its worn latch, a cassette on the shelf, the mirror on its stalk.
  private readonly lidGroup = new THREE.Group();
  private readonly tape = new THREE.Group();
  private readonly mirror = new THREE.Group();
  private readonly looking: THREE.ShaderMaterial[] = [];
  private readonly lid: Spring = { a: 0.0025, v: 0 };
  private readonly hop: Spring = { a: 0, v: 0 };
  private readonly nod: Spring = { a: 0, v: 0 };
  private readonly stick = { x: 0, z: 0 };

  private readonly cluster: ClusterArt;
  private clusterKey = '';
  private readonly radioCtx: CanvasRenderingContext2D;
  private readonly radioTex: THREE.CanvasTexture;
  private radioTick = 0;
  private radioDue = 0;

  constructor(art: Assets, mirror: THREE.Texture, w: WorldUniforms, car: { value: THREE.Matrix4 }, eye: { value: THREE.Vector3 }) {
    const { scene, u } = this;
    const white = whiteTexture();
    u.uGrain.value = grainTexture();
    u.uWC.value.copy(WHEEL);
    u.uWN.value.set(0, Math.sin(TILT), Math.cos(TILT));
    const plain = cabinMaterial(u, white);
    const badges = cabinMaterial(u, badgesTexture());

    // --- moulded dash -------------------------------------------------------
    scene.add(new THREE.Mesh(mesh(dash, [-0.745, 0.47, -0.87], [0.745, 1.012, -0.36], 0.0078, (x, y, z, _nx, ny, _nz, o) => {
      const gauges = z < -0.55 && x > -0.546 && x < -0.114 && y > 0.818 && y < 0.967;
      const box = z < -0.566 && x > 0.196 && x < 0.578 && y > 0.817 && y < 0.934;
      const c = gauges ? 0.0095 : box ? 0.004 : 0.0225;
      // Years of dust in every corner the rag does not reach, and a pad faded by the sun.
      const dust = Math.max(0, ny) ** 3 * 0.012 * (0.5 + noise2(x * 14, z * 14, 3));
      const fade = y > 0.93 ? 0.004 * noise2(x * 5, z * 9, 8) : 0;
      o[0] = c * 0.7 + dust + fade;
      o[1] = c * 0.7 + dust * 0.97 + fade;
      o[2] = c * 0.74 + dust * 0.9 + fade;
      o[3] = gauges ? 0.74 : 0.54 + dust * 12;
      o[4] = 0;
      o[5] = gauges || box ? 0.16 : 0.46;
    }), plain));

    const k = new Builder();
    this.trim(k, badges, plain);
    this.shell(k, plain, mirror);
    this.tunnel(k, plain);
    scene.add(new THREE.Mesh(k.build(true), plain));
    this.bonnet(bonnetMaterial(w, art.snow, car, eye));

    // --- gauges -------------------------------------------------------------
    this.cluster = makeClusterArt();
    const cz = PLATE.z;
    const cl = new Builder().mat(0.5);
    cl.quad([CLUSTER.x0, CLUSTER.y0, cz + 0.008], [CLUSTER.x1, CLUSTER.y0, cz + 0.008], [CLUSTER.x1, CLUSTER.y1, cz], [CLUSTER.x0, CLUSTER.y1, cz], [1, 0.8, 0.52], {
      uv: { u0: 0, v0: 0, u1: 1, v1: 1 }, emit: 1,
    });
    scene.add(new THREE.Mesh(cl.build(true), this.lit(this.cluster.tex, 0.66)));

    // Every dial sits at the bottom of its own funnel, as the real ones do.
    const wells = new Builder();
    for (const d of Object.values(DIALS)) {
      const tiny = d.r < 0.03;
      const y = d.y + (tiny ? 0.008 : 0);
      const R = d.r + (tiny ? 0.0002 : 0.0006);
      wells.at(d.x, y, plateZ(y) + 0.0003, 0, PLATE.lean).mat(0.3, 0, 0.05, 0.9);
      wells.lathe([[R + 0.0064, 0], [R + 0.0064, 0.0068], [R + 0.0056, 0.0078], [R + 0.0044, 0.0074], [R, 0.0002]], tiny ? 40 : 64, rgb(0x19191b));
    }
    // Window seals pressed into each dial well, against the glass.
    const seals = new Builder().mat(0.78);
    for (const d of Object.values(DIALS)) {
      const y = d.y + (d.r < 0.03 ? 0.008 : 0);
      const R = d.r + 0.0018;
      seals.at(d.x, y, plateZ(y) + 0.0005, 0, PLATE.lean).lathe([[R + 0.0004, 0], [R + 0.0004, 0.0036], [R - 0.0012, 0.0032], [R - 0.0012, 0]], d.r < 0.03 ? 40 : 64, RUBBER);
    }
    seals.home();
    this.scene.add(new THREE.Mesh(seals.build(true), plain));

    // The block of warning lamps has a frame of its own.
    wells.at(-0.33, CY + 0.0022, plateZ(CY) + 0.003, 0, PLATE.lean).mat(0.34, 0, 0.05).frame(0, 0, 0, 0.0225, 0.102, 0.0022, 0.006, 0.002, rgb(0x19191b));
    scene.add(new THREE.Mesh(wells.build(true), plain));

    const needle = (d: { x: number; y: number; r: number }, corner: boolean) => {
      const len = d.r * 0.83;
      const h = corner ? 0.001 : 0.0014;
      const b = new Builder().mat(0.4);
      b.quad([-h, 0, 0], [h, 0, 0], [h * 0.3, len, 0], [-h * 0.3, len, 0], [1, 0.86, 0.62], { emit: 1 });
      if (!corner) b.quad([-h * 2.1, -d.r * 0.24, 0], [h * 2.1, -d.r * 0.24, 0], [h * 1.2, 0, 0], [-h * 1.2, 0, 0], [0.08, 0.08, 0.08], { emit: 0.6 });
      const hub = new Builder().mat(0.3, 0, 0, 0.9);
      const r = corner ? 0.0042 : 0.0076;
      hub.lathe([[r, -0.001], [r, 0.0022], [r * 0.82, 0.0038], [r * 0.4, 0.0044], [0, 0.0045]], 24, BLACK);
      const g = new THREE.Group();
      g.add(new THREE.Mesh(b.build(true), this.lit(white, 0.9)), new THREE.Mesh(hub.build(true), plain));
      const y = d.y - (corner ? d.r * 0.42 - 0.008 : 0);
      g.position.set(d.x, y, plateZ(y) + 0.0032);
      g.rotation.x = PLATE.lean;
      scene.add(g);
      return g;
    };
    this.needles = {
      tacho: needle(DIALS.tacho, false), speed: needle(DIALS.speed, false), econ: needle(DIALS.econ, true),
      heat: needle(DIALS.heat, true), fuel: needle(DIALS.fuel, true), volt: needle(DIALS.volt, true),
    };
    // Clear cover: adds nothing but the reflections of the windows.
    const cover = new Builder().mat(0.07);
    cover.quad([-0.54, 0.824, -0.572], [-0.12, 0.824, -0.572], [-0.12, 0.96, -0.59], [-0.54, 0.96, -0.59], [0, 0, 0]);
    const cm = new THREE.Mesh(cover.build(true), cabinMaterial(u, white, { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    cm.renderOrder = 1;
    scene.add(cm);

    // --- clock --------------------------------------------------------------
    const clock = new THREE.Group();
    clock.position.set(0.058, 0.766, -0.5425);
    clock.rotation.x = LEAN;
    const cr = 0.0245;
    const cb = new Builder().mat(0.2, 0.95);
    cb.lathe([[cr + 0.0045, -0.004], [cr + 0.0045, 0.004], [cr + 0.003, 0.0062], [cr + 0.0008, 0.0056], [cr, 0.002]], 40, CHROME);
    clock.add(new THREE.Mesh(cb.build(true), plain));
    const cf = new Builder().mat(0.5);
    cf.quad([-cr, -cr, 0.0015], [cr, -cr, 0.0015], [cr, cr, 0.0015], [-cr, cr, 0.0015], [1, 0.84, 0.6], { uv: { u0: 0, v0: 0, u1: 1, v1: 1 }, emit: 1 });
    clock.add(new THREE.Mesh(cf.build(true), this.lit(clockTexture(), 0.5)));
    const pointer = (len: number, h: number) => {
      const b = new Builder().mat(0.4).quad([-h, -0.003, 0], [h, -0.003, 0], [h * 0.5, len, 0], [-h * 0.5, len, 0], [1, 0.97, 0.86], { emit: 1 });
      const m = new THREE.Mesh(b.build(true), this.lit(white, 0.6));
      m.position.z = 0.003;
      clock.add(m);
      return m;
    };
    this.clockHour = pointer(cr * 0.52, 0.0012);
    this.clockMin = pointer(cr * 0.78, 0.0008);
    scene.add(clock);

    // --- stereo -------------------------------------------------------------
    const [radioCv, radioCtx] = canvas(960, 288);
    this.radioCtx = radioCtx;
    radioCtx.scale(4, 4);
    this.radioTex = toTex(radioCv);
    const rg = new THREE.Group();
    rg.position.copy(RADIO);
    rg.rotation.x = LEAN;
    const rb = new Builder();
    rb.mat(0.45, 0, 0.1).rbox(0, 0, -0.014, 0.1885, 0.0595, 0.024, 0.004, DARK);
    rb.mat(0.3, 0.9).frame(0, 0, -0.0005, 0.1885, 0.0595, 0.0022, 0.004, 0.003, rgb(0x6d7075));
    for (let i = 0; i < 5; i++) rb.mat(0.42).rbox(-0.0495 + i * 0.0292, -0.0213, 0.001, 0.0265, 0.0092, 0.0062, 0.0014, rgb(0x232427));
    rg.add(new THREE.Mesh(rb.build(true), plain));
    const rf = new Builder().mat(0.12);
    rf.quad([-0.0915, -0.0275, 0.0005], [0.0915, -0.0275, 0.0005], [0.0915, 0.0275, 0.0005], [-0.0915, 0.0275, 0.0005], [1, 1, 1], { uv: { u0: 0, v0: 0, u1: 1, v1: 1 }, emit: 1 });
    this.radioMat = cabinMaterial(u, this.radioTex);
    this.radioFace = new THREE.Mesh(rf.build(true), this.radioMat);
    rg.add(this.radioFace);
    const kb = new Builder();
    kb.mat(0.4).lathe([[0.0128, 0], [0.0128, 0.011], [0.0118, 0.0132], [0.0098, 0.0136]], 28, rgb(0x1b1c1f));
    kb.mat(0.25, 0.9).lathe([[0.0098, 0.0136], [0.0092, 0.0142], [0, 0.0142]], 28, rgb(0x9a9da2));
    kb.mat(0.4).rbox(0, 0.0065, 0.0145, 0.0014, 0.005, 0.001, 0.0004, [0.5, 1, 0.8], { emit: 0.7 });
    this.volKnob = new THREE.Mesh(kb.build(true), plain);
    this.volKnob.position.set(-0.0755, 0.0055, 0.001);
    rg.add(this.volKnob);
    scene.add(rg);

    // --- wheel, stalks, hands -------------------------------------------------
    const base = new THREE.Group();
    base.position.copy(WHEEL);
    base.rotation.x = -TILT;
    base.add(this.wheelSpin);
    this.wheelSpin.add(new THREE.Mesh(mesh(wheel, [-0.206, -0.206, -0.052], [0.206, 0.206, 0.024], 0.0032, (x, y, z, _nx, _ny, nz, o) => {
      const q = Math.hypot(x, y);
      const onRim = q > 0.165;
      // Flash left where the two halves of the mould met.
      const flash = onRim && Math.abs(z) < 0.0012 && q > RIM + 0.011;
      const seam = Math.abs(q - 0.1595) < 0.002;
      const c = seam ? 0.004 : flash ? 0.012 : 0.0205 + 0.004 * noise2(x * 60, y * 60, 5);
      o[0] = c;
      o[1] = c * 1.01;
      o[2] = c * 1.05;
      // Palms have polished the face of the rim, most of all where they always rest.
      const held = Math.exp(-(((Math.atan2(y, Math.abs(x)) - 0.42) / 0.5) ** 2));
      o[3] = seam ? 0.9 : onRim ? 0.52 - (0.1 + 0.1 * held) * Math.max(0, nz) : 0.6;
      o[4] = 0;
      o[5] = onRim ? 0.3 - 0.16 * held : 0.4;
    }, 0.55), plain));
    // Badge: an oval plate with a bright rim, set into the pad.
    const plate = new Builder().mat(0.5, 0, 0.1).lathe([[0.0196, 0.0006], [0.0196, 0.0044], [0.0188, 0.005], [0, 0.005]], 40, DARK);
    plate.mat(0.22, 0.95).lathe([[0.02, 0.004], [0.02, 0.0052], [0.0192, 0.0058], [0.0184, 0.0052], [0.0184, 0.0046]], 40, CHROME);
    const pm = new THREE.Mesh(plate.build(true), plain);
    pm.scale.x = 1.72;
    this.wheelSpin.add(pm);
    // The exact oval VAZ badge from the driver's photograph.
    const emblemMat = cabinMaterial(u, emblemTexture(), { cut: true });
    // Metal badge: its own silver reads as lacquer and catches the window light.
    emblemMat.fragmentShader = emblemMat.fragmentShader.replace('float rough = vS.x, ao = min(vS.w, 1.);', 'float rough = 0.3, ao = 1.;');
    const emblem = new THREE.Mesh(new THREE.PlaneGeometry(0.069, 0.0431), emblemMat);
    emblem.position.set(0, 0, 0.0062);
    this.wheelSpin.add(emblem);
    scene.add(base);

    const stalk = (b: Builder, x: number, y: number, z: number) =>
      b.mat(0.42, 0, 0.08).loft([
        { p: [0, 0, 0], rx: 0.0045, ry: 0.0045 }, { p: [x * 0.55, y * 0.5, z * 0.5], rx: 0.0048, ry: 0.0045 },
        { p: [x * 0.72, y * 0.7, z * 0.7], rx: 0.0085, ry: 0.0062 }, { p: [x * 0.96, y, z], rx: 0.0088, ry: 0.0062 }, { p: [x, y, z], rx: 0.0055, ry: 0.004 },
      ], [0, 1, 0], 14, BLACK);
    const col = new Builder();
    col.at(WHEEL.x - 0.04, WHEEL.y - 0.012, WHEEL.z - 0.075);
    stalk(col, -0.142, 0.026, 0.018);
    col.at(WHEEL.x - 0.04, WHEEL.y - 0.026, WHEEL.z - 0.09);
    stalk(col, -0.13, 0.012, 0.016);
    scene.add(new THREE.Mesh(col.build(true), plain));
    const ws = new Builder();
    stalk(ws, 0.142, 0.026, 0.02);
    this.wiperStalk = new THREE.Mesh(ws.build(true), plain);
    this.wiperStalk.position.set(WHEEL.x + 0.04, WHEEL.y - 0.012, WHEEL.z - 0.075);
    scene.add(this.wiperStalk);

    const skin = cabinMaterial(u, art.hand, { skin: art.handN, transparent: true, depthWrite: false });
    // The picture ends at the wrist, inside the cuff.
    skin.fragmentShader = skin.fragmentShader.replace(
      'if (t.a < .02) discard;',
      't.a *= 1. - smoothstep(.014, .030, dot(vO.xy - vec2(-.0146, -.0598), vec2(-.739, -.673)));\n          if (t.a < .02) discard;',
    );
    this.hands = new Hands(skin, plain, WHEEL, RIM, TILT, RADIO, GEAR_TOP);
    scene.add(this.hands.group);

    // Rosary hanging in the middle of the glass, just as on the reference car.
    const rosary = new THREE.Group();
    rosary.position.set(-0.06, 1.296, -0.408);
    rosary.rotation.y = -0.24;
    const rb2 = new Builder();
    for (let i = 0; i < 10; i++) {
      const t = i / 9;
      const x = Math.sin(t * Math.PI) * 0.028;
      const y = -0.012 - Math.sin(t * Math.PI * 0.5) * 0.086 + t * t * 0.028;
      const z = (t - 0.5) * 0.002;
      rb2.mat(0.32, 0, 0.1).ball(x - 0.026, y, z, 0.0034, 0.0034, 0.0034, 10, rgb(0x8a5c34));
      rb2.ball(-x + 0.026, y, z, 0.0034, 0.0034, 0.0034, 10, rgb(0x8a5c34));
    }
    rb2.mat(0.3, 0, 0.05).rbox(0, -0.123, 0, 0.0032, 0.019, 0.002, 0.0008, rgb(0xc9a24d));
    rb2.rbox(0, -0.123, 0, 0.011, 0.0032, 0.002, 0.0008, rgb(0xc9a24d));
    rosary.add(new THREE.Mesh(rb2.build(true), plain));
    this.rosary = rosary;
    this.scene.add(rosary);

    this.charm.position.set(-0.04, 1.3, -0.412);
    this.charm.rotation.order = 'YXZ';
    const fir = new Builder().mat(0.8);
    fir.quad([-0.0215, -0.13, 0], [0.0215, -0.13, 0], [0.0215, 0, 0], [-0.0215, 0, 0], [1, 1, 1], { uv: { u0: 0, v0: 0, u1: 1, v1: 1 } });
    this.charm.add(new THREE.Mesh(fir.build(true), cabinMaterial(u, charmTexture(), { cut: true })));
    scene.add(this.charm);

    // --- wipers ---------------------------------------------------------------
    const m4 = new THREE.Matrix4().makeBasis(new THREE.Vector3(1, 0, 0), GLASS.up, GLASS.inner);
    for (const [px, py] of PIVOTS) {
      const g = new THREE.Group();
      g.quaternion.setFromRotationMatrix(m4);
      g.position.copy(GLASS.base).addScaledVector(GLASS.up, py).addScaledVector(GLASS.inner, -0.016);
      g.position.x += px;
      const arm = new THREE.Group();
      const b = new Builder();
      const mid = (BLADE[0] + BLADE[1]) / 2;
      b.mat(0.45, 0.2, 0, 2).lathe([[0.011, -0.012], [0.011, 0.004], [0.007, 0.008], [0, 0.009]], 18, DARK);
      b.loft([{ p: [0, 0, 0], rx: 0.0052, ry: 0.0045 }, { p: [mid * 0.45, 0.004, -0.004], rx: 0.0048, ry: 0.003 }, { p: [mid, 0.0055, -0.0045], rx: 0.003, ry: 0.0018 }], [0, 1, 0], 10, DARK);
      b.mat(0.5, 0.3, 0, 2).rbox(mid, 0.0025, -0.0015, (BLADE[1] - BLADE[0]) * 0.62, 0.0042, 0.0055, 0.0016, DARK);
      b.rbox(mid, 0.0012, 0.001, BLADE[1] - BLADE[0], 0.0036, 0.003, 0.0012, rgb(0x232427));
      b.mat(0.8, 0, 0, 2).rbox(mid, 0, 0.005, BLADE[1] - BLADE[0], 0.0032, 0.0062, 0.0012, BLACK);
      arm.add(new THREE.Mesh(b.build(true), plain));
      g.add(arm);
      scene.add(g);
      this.wipers.push(arm);
    }
  }

  private lit(tex: THREE.Texture, k: number) {
    const m = cabinMaterial(this.u, tex);
    m.uniforms.uLit.value = 0;
    this.litMats.push({ m, k });
    return m;
  }

  /** Vents, levers, speakers, glove box, badges: everything screwed onto the dash. */
  private trim(k: Builder, badges: THREE.Material, plain: THREE.Material) {
    for (const [x, y, w, h, z] of VENTS) {
      k.home().mat(0.24, 0.92).frame(x, y, z + 0.001, w, h, 0.0036, 0.007, 0.0042, rgb(0xb4b8bd));
      k.mat(0.5, 0, 0, 0.5);
      for (let i = 0; i < 5; i++) k.at(x, y + ((i + 0.5) / 5 - 0.5) * (h - 0.007), z - 0.011, 0, -0.4).rbox(0, 0, 0, w - 0.0075, 0.0021, 0.016, 0.0009, DARK);
      k.mat(0.6, 0, 0, 0.22);
      for (let i = -3; i <= 3; i++) k.at(x + (i * (w - 0.01)) / 7, y, z - 0.028, 0.1).rbox(0, 0, 0, 0.0015, h - 0.006, 0.015, 0.0006, DARK);
      k.home().mat(0.45, 0, 0.1, 0.9).rbox(x, y, z - 0.0015, 0.0095, 0.012, 0.012, 0.0028, PLASTIC);
    }

    const hp = new Builder().mat(0.5);
    hp.quad([-0.103, 0.8205, -0.5552], [0.147, 0.8205, -0.5552], [0.147, 0.905, -0.5552], [-0.103, 0.905, -0.5552], [1, 0.78, 0.5], { uv: { u0: 0, v0: 0, u1: 1, v1: 1 }, emit: 0.4 });
    this.scene.add(new THREE.Mesh(hp.build(true), this.lit(heaterTexture(), 0.35)));
    k.mat(0.4, 0, 0.1).rbox(-0.0765, 0.862, -0.552, 0.02, 0.036, 0.012, 0.004, DARK);
    for (const [y, x] of [[0.8838, 0.093], [0.861, 0.047], [0.8398, 0.069]]) {
      k.mat(0.5, 0, 0).rbox(x, y, -0.553, 0.004, 0.0035, 0.01, 0.001, BLACK);
      k.mat(0.36, 0, 0.06).rbox(x, y, -0.5455, 0.0145, 0.0105, 0.009, 0.0032, PLASTIC);
    }

    // Speakers under the outer vents.
    const sp = new Builder().mat(0.6);
    for (const x of [-0.628, 0.641]) {
      sp.quad([x - 0.047, 0.817, -0.5612], [x + 0.047, 0.817, -0.5612], [x + 0.047, 0.867, -0.5612], [x - 0.047, 0.867, -0.5612], [1, 1, 1], { uv: { u0: 0, v0: 0, u1: 1, v1: 1 } });
    }
    this.scene.add(new THREE.Mesh(sp.build(true), cabinMaterial(this.u, grilleTexture())));

    // Glove box lid, closed tight: thin seam all round, lock and LADA plate on it.
    const lid = new Builder();
    lid.mat(0.52, 0, 0.42, 0.9).rbox(0, 0.056, 0, 0.381, 0.111, 0.009, 0.0036, PLASTIC, { seg: 3 });
    const bg = new Builder().mat(0.28, 0.6);
    bg.quad([0.068, 0.0685, 0.0056], [0.165, 0.0685, 0.0056], [0.165, 0.087, 0.0056], [0.068, 0.087, 0.0056], [1, 1, 1], { uv: { u0: 0.4 / 256, v0: 88.4 / 128, u1: 159.6 / 256, v1: 127.6 / 128 } });
    bg.mat(0.5).quad([-0.165, 0.055, 0.0056], [-0.055, 0.055, 0.0056], [-0.055, 0.099, 0.0056], [-0.165, 0.099, 0.0056], [1, 1, 1], { uv: { u0: 164 / 256, v0: 72 / 128, u1: 252 / 256, v1: 124 / 128 } });
    this.lidGroup.position.copy(HINGE);
    this.lidGroup.add(new THREE.Mesh(lid.build(true), plain), new THREE.Mesh(bg.build(true), badges));

    // Contents stay out of sight behind the shut lid.
    k.home().mat(0.9, 0, 0, 0.35).rbox(0.34, 0.835, -0.6, 0.2, 0.012, 0.06, 0.004, rgb(0x8a8474));
    k.mat(0.5, 0.4, 0, 0.4).cyl([0.44, 0.842, -0.6], [0.52, 0.842, -0.59], 0.014, 0.014, 12, rgb(0x6a2a22));

    k.at(HINGE.x - 0.005, 0.8975, -0.5549).mat(0.22, 0.9).lathe([[0.0135, 0], [0.0135, 0.003], [0.0115, 0.0046], [0, 0.0054]], 30, CHROME).home();
    for (const w of [CLUSTER.x0 + 0.003, CLUSTER.x1 - 0.003])
      k.at(w, CLUSTER.y1 - 0.005, plateZ(CLUSTER.y1) + 0.0035, 0, PLATE.lean, 0).mat(0.25, 0.9).lathe([[0.0032, 0], [0.0032, 0.0012], [0, 0.0018]], 16, CHROME).home();
    // Ignition barrel and key with a blue fob, down-left of the column as on the real car.
    k.at(WHEEL.x + 0.052, WHEEL.y - 0.054, WHEEL.z - 0.104, 0, -Math.PI / 2 + 0.28).mat(0.25, 0.9).lathe([[0.012, 0], [0.0135, 0.004], [0.0085, 0.011]], 24, CHROME);
    k.mat(0.4, 0.2).rbox(0.001, -0.028, -0.001, 0.0075, 0.0145, 0.0016, 0.002, rgb(0x8f1812));
    k.rbox(0.001, -0.0275, -0.0035, 0.0068, 0.0036, 0.0012, 0.0016, rgb(0x2b2e34));
    k.mat(0.45, 0, 0.1).rbox(0.001, -0.051, -0.005, 0.017, 0.0245, 0.005, 0.004, rgb(0x1e2e46)).home();
    // Cigarette lighter down by the wheel, cap half-pushed in.
    k.at(WHEEL.x + 0.104, WHEEL.y - 0.076, WHEEL.z - 0.055, 0, -Math.PI / 2).mat(0.3, 0, 0.05).lathe([[0.013, 0], [0.013, 0.006], [0.01, 0.009]], 24, rgb(0x232428));
    k.lathe([[0.009, 0.006], [0.0095, 0.01], [0, 0.011]], 24, rgb(0xc22a1e), 0.8).home();
    // Window-well strips pressed into each dial well, and a seal along the face.
    k.at(0, 0, 0).mat(0.75, 0, 0, 0.4).rbox(-0.33, 0.9625, -0.5733, 0.432, 0.0024, 0.0022, 0.001, RUBBER).rbox(-0.33, 0.8235, -0.5867, 0.432, 0.0024, 0.0022, 0.001, RUBBER);

    // A cassette forgotten on the shelf: it hops when the car does.
    const tp = new Builder();
    tp.mat(0.35, 0, 0, 0.7).rbox(0, 0.0085, 0, 0.108, 0.017, 0.07, 0.003, rgb(0x2c333d));
    tp.mat(0.6).rbox(0, 0.0172, 0, 0.08, 0.0006, 0.026, 0.0002, rgb(0x6f6a5c));
    this.tape.position.set(0.36, 0.7225, -0.6);
    this.tape.rotation.y = 0.35;
    this.tape.add(new THREE.Mesh(tp.build(true), plain));
    this.scene.add(this.tape);

    // Light dimmer and cigarette lighter on either side of the clock.
    const knob = (x: number, r: number, metal: boolean) => {
      k.at(x, 0.766, -0.542, 0, LEAN).mat(0.42, 0, 0.1).lathe([[r + 0.003, -0.002], [r + 0.003, 0.002], [r, 0.003], [r, 0.013], [r - 0.0015, 0.015], [0, 0.0152]], 26, BLACK);
      if (metal) k.mat(0.25, 0.9).lathe([[r - 0.003, 0.0153], [r - 0.004, 0.0162], [0, 0.0162]], 26, CHROME);
      k.home();
    };
    knob(0.004, 0.0095, false);
    knob(0.114, 0.0112, true);

    // Demister slots along the glass.
    for (const x of [-0.3, 0.28]) k.mat(0.9, 0, 0, 0.2).rbox(x, 0.9445, -0.772, 0.4, 0.0025, 0.017, 0.001, BLACK);
    k.mat(0.95, 0, 0, 0.1).quad([-0.75, 0.3, -0.72], [0.75, 0.3, -0.72], [0.75, 0.86, -0.72], [-0.75, 0.86, -0.72], [0.004, 0.004, 0.004]);
  }

  /** Doors, pillars, roof and all three mirrors. */
  private shell(k: Builder, plain: THREE.Material, view: THREE.Texture) {
    const card = mesh(door, [-0.775, 0.33, -0.92], [-0.615, 0.955, 0.62], 0.008, (_x, y, z, _nx, _ny, _nz, o) => {
      const belt = y > 0.838 && y < 0.901 && z > -0.5 && z < 0.28;
      const carpet = y < 0.498;
      // Shoes scuff the bottom, elbows polish the top.
      const wear = noise2(z * 9, y * 9, 41);
      const c = (carpet ? 0.02 : belt ? 0.0265 : 0.0205) * (0.8 + wear * 0.4);
      o[0] = c;
      o[1] = c * (carpet ? 0.98 : 1);
      o[2] = c * (carpet ? 0.94 : 1.04);
      o[3] = carpet ? 0.96 : belt ? 0.38 + wear * 0.08 : y > 0.88 ? 0.46 : 0.56;
      o[4] = 0;
      o[5] = carpet ? 0.75 : belt ? 0.2 : 0.45;
    }, 0.6);
    const left = new THREE.Mesh(card, plain);
    const right = new THREE.Mesh(card, plain);
    right.scale.x = -1;
    this.scene.add(left, right);

    for (const s of [-1, 1]) {
      // Bright strip above the pleats, felt along the glass, lock button.
      k.home().mat(0.24, 0.92).rbox(s * 0.7055, 0.8365, -0.06, 0.0045, 0.0065, 1.2, 0.002, CHROME);
      k.mat(0.95, 0, 0, 0.7).cyl([s * 0.6905, 0.94, -0.84], [s * 0.6885, 0.939, 0.6], 0.0058, 0.0058, 10, RUBBER);
      k.at(s * 0.698, 0, 0.38).mat(0.25, 0.9).lathe([[0.0095, 0.0452], [0.0095, 0.0482], [0, 0.049]], 20, CHROME);
      k.mat(0.3, 0.7).lathe([[0.0056, 0.0454], [0.0056, 0.0525], [0, 0.0535]], 16, BLACK);
      k.home();
      // Release lever in its cup.
      k.mat(0.55, 0, 0.1).rbox(s * 0.654, 0.838, -0.363, 0.015, 0.032, 0.03, 0.003, PLASTIC);
      k.mat(0.3, 0.9).cyl([s * 0.684, 0.838, -0.405], [s * 0.668, 0.838, -0.405], 0.007, 0.007, 12, BLACK);
      // Window winder: boss, arm and knob.
      k.at(s * 0.6995, 0.652, -0.19, -s * Math.PI * 0.5).mat(0.28, 0.9).lathe([[0.0207, 0], [0.0207, 0.0038], [0.0168, 0.011], [0, 0.0122]], 24, CHROME).home();
      k.mat(0.26, 0.9).loft([{ p: [s * 0.688, 0.652, -0.19], rx: 0.0062, ry: 0.004 }, { p: [s * 0.683, 0.694, -0.132], rx: 0.0055, ry: 0.004 }], [0, 1, 0], 10, CHROME);
      k.mat(0.4, 0, 0.1).cyl([s * 0.686, 0.694, -0.132], [s * 0.652, 0.694, -0.132], 0.0092, 0.0108, 16, BLACK);

      k.mat(0.62, 0, 0.36, 0.95).loft([
        { p: [s * 0.672, 0.86, -0.87], rx: 0.036, ry: 0.03 }, { p: [s * 0.618, 1.15, -0.628], rx: 0.032, ry: 0.026 }, { p: [s * 0.572, 1.4, -0.398], rx: 0.034, ry: 0.028 },
      ], [1, 0, 0], 20, DARK);
      k.mat(0.75).loft([{ p: [s * 0.64, 0.92, -0.815], rx: 0.0085, ry: 0.0085 }, { p: [s * 0.545, 1.378, -0.412], rx: 0.0085, ry: 0.0085 }], [1, 0, 0], 12, RUBBER);
      k.mat(0.62, 0, 0.36).loft([{ p: [s * 0.578, 1.395, -0.42], rx: 0.036, ry: 0.024 }, { p: [s * 0.594, 1.405, 0.8], rx: 0.036, ry: 0.024 }], [1, 0, 0], 16, DARK);
      k.loft([{ p: [s * 0.725, 0.9, 0.4], rx: 0.03, ry: 0.055 }, { p: [s * 0.605, 1.41, 0.33], rx: 0.03, ry: 0.05 }], [1, 0, 0], 16, DARK);
      // Grab handle over the door.
      k.mat(0.5, 0, 0.3).loft([
        { p: [s * 0.598, 1.372, -0.2], rx: 0.009, ry: 0.007 }, { p: [s * 0.578, 1.352, -0.17], rx: 0.009, ry: 0.007 },
        { p: [s * 0.578, 1.352, -0.05], rx: 0.009, ry: 0.007 }, { p: [s * 0.598, 1.372, -0.02], rx: 0.009, ry: 0.007 },
      ], [0, 0, 1], 10, PLASTIC);

      // Door mirror: black shell on a short arm, glass in a rubber lip, a cap of snow.
      const wm = new THREE.Group();
      wm.position.set(s * 0.83, 0.992, -0.615);
      wm.rotation.y = s < 0 ? 0.14 : -0.36;
      const b = new Builder();
      b.mat(0.42, 0, 0.25, 2).rbox(0, 0, -0.014, 0.152, 0.094, 0.046, 0.021, BLACK, { seg: 4 });
      b.mat(0.7, 0, 0, 2).frame(0, 0, 0.0108, 0.138, 0.08, 0.0055, 0.005, 0.014, RUBBER);
      // Snow lies along the top edge in uneven clumps and drops a few specks
      // onto the glass itself, never a tidy rectangle.
      const ms = Math.floor(s) + 7;
      for (let i = 0; i < 22; i++) {
        const q = hash2(i, ms, 61);
        const q2 = hash2(i, ms, 62);
        const x = lerp(-0.062, 0.062, i / 21) + (q2 - 0.5) * 0.012;
        const y = 0.0405 + q * 0.013;
        const r = 0.0075 + q2 * 0.0105;
        b.mat(0.86, 0, 0.5, 2).ball(x, y, -0.012 + (q - 0.5) * 0.006, r * (0.8 + q), r * 0.62, r * (0.9 + q2 * 0.4), 9, SNOW);
        if (q2 > 0.72) b.ball(x * 0.86, 0.0405 - q * 0.008, -0.0065, r * 0.4, r * 0.3, r * 0.42, 7, SNOW);
      }
      // A few snow specks and dirt flecks stuck to the mirror glass.
      for (let i = 0; i < 26; i++) {
        const q = hash2(i, ms, 63);
        const q2 = hash2(i, ms, 64);
        const q3 = hash2(i, ms, 65);
        b.mat(0.7, 0, 0, 2).ball(
          lerp(-0.056, 0.056, q) , lerp(-0.026, 0.032, q2), 0.0088,
          0.0009 + q3 * 0.0022, 0.0009 + q * 0.0022, 0.0008, 7,
          q3 > 0.55 ? SNOW : rgb(0x6d7480),
        );
      }
      wm.add(new THREE.Mesh(b.build(true), plain));
      const gl = new Builder().mat(0.06);
      gl.quad([-0.0645, -0.0355, 0.0098], [0.0645, -0.0355, 0.0098], [0.0645, 0.0355, 0.0098], [-0.0645, 0.0355, 0.0098], [1, 1, 1], { uv: { u0: 0, v0: 0, u1: 1, v1: 1 } });
      const mm = mirrorMaterial(this.u, view, true);
      mm.uniforms.uFlip.value = s > 0 ? 1 : 0;
      this.looking.push(mm);
      wm.add(new THREE.Mesh(gl.build(true), mm));
      this.scene.add(wm);
      k.mat(0.42, 0, 0.22, 2).loft([
        { p: [s * 0.7, 0.935, -0.66], rx: 0.024, ry: 0.02 }, { p: [s * 0.745, 0.958, -0.642], rx: 0.016, ry: 0.014 }, { p: [s * 0.79, 0.985, -0.63], rx: 0.013, ry: 0.011 },
      ], [0, 0, 1], 14, BLACK);
    }
    // Slim rubber lip along the top of the glass, no more.
    k.mat(0.62, 0, 0.36, 0.95).loft([{ p: [-0.6, 1.376, -0.412], rx: 0.013, ry: 0.011 }, { p: [0.6, 1.376, -0.412], rx: 0.013, ry: 0.011 }], [0, 1, 0], 14, RUBBER);
    // Headliner: a thin bowed sheet that runs from the windscreen header back
    // over the seats, so the eye sees fabric and never sky.
    const head = new Builder().mat(0.96, 0, 0.55, 0.9);
    const HR = 9, HX = 14;
    const hAt = (i: number, j: number) => {
      const z = lerp(-0.412, 0.9, j / HR);
      const x = lerp(-0.63, 0.63, i / HX);
      return [x, 1.4 + 0.085 * Math.sin((j / HR) * Math.PI * 0.92) - 0.028 * ((x / 0.63) ** 2), z] as [number, number, number];
    };
    const hFirst = head.p.length / 3;
    for (let j = 0; j <= HR; j++)
      for (let i = 0; i <= HX; i++) {
        const a = hAt(i, j);
        const b = hAt(Math.min(HX, i + 1), j);
        const c = hAt(i, Math.min(HR, j + 1));
        const n = [ (b[2]-a[2])*(c[1]-a[1]) - (b[1]-a[1])*(c[2]-a[2]), (b[0]-a[0])*(c[2]-a[2]) - (b[2]-a[2])*(c[0]-a[0]), (b[1]-a[1])*(c[0]-a[0]) - (b[0]-a[0])*(c[1]-a[1]) ];
        head.vert(a, [-n[0], -n[1], -n[2]], LINER, i / HX, j / HR, 0);
      }
    for (let j = 0; j < HR; j++)
      for (let i = 0; i < HX; i++) {
        const a = hFirst + j * (HX + 1) + i;
        head.i.push(a, a + HX + 1, a + 1, a + 1, a + HX + 1, a + HX + 2);
      }
    // Header panel above the glass, flush with the lining.
    head.mat(0.95, 0, 0.4, 0.95).quad([-0.63, 1.372, -0.412], [0.63, 1.372, -0.412], [0.63, 1.402, -0.412], [-0.63, 1.402, -0.412], rgb(0x2a2b31));
    this.scene.add(new THREE.Mesh(head.build(true), plain));
    // Sun visors: thin padded boards on their pivots, both folded up against the roof.
    for (const [x, tilt] of [[-0.33, 0.1], [0.34, -0.08]] as [number, number][]) {
      k.at(x, 1.4, -0.34, tilt).mat(0.68, 0, 0.4, 0.95).rbox(0, 0, 0, 0.4, 0.008, 0.165, 0.003, rgb(0x26272c));
      k.mat(0.5, 0.6).cyl([0.2, -0.002, 0.05], [0.2, 0.006, 0.05], 0.0045, 0.0045, 10, CHROME);
      k.home();
    }
    k.mat(0.75).cyl([-0.56, 1.36, -0.421], [0.56, 1.36, -0.421], 0.0085, 0.0085, 12, RUBBER);
    k.cyl([-0.65, 0.928, -0.804], [0.65, 0.928, -0.804], 0.0095, 0.0095, 12, RUBBER);
    k.mat(0.95, 0, 0.5, 0.8).quad([0.64, 1.412, -0.42], [-0.64, 1.412, -0.42], [-0.64, 1.425, 0.9], [0.64, 1.425, 0.9], LINER);
    for (const x of [-0.3, 0.3]) k.mat(0.7, 0, 0.35).rbox(x, 1.382, -0.305, 0.4, 0.02, 0.15, 0.0095, rgb(0x5d5a52), { seg: 3 });

    // Rear-view mirror on its stalk: it shivers with the engine and nods on every bump.
    const mg = this.mirror;
    mg.position.set(-0.045, 1.324, -0.415);
    mg.rotation.set(0.08, -0.24, 0, 'YXZ');
    const mb = new Builder();
    mb.mat(0.42, 0, 0.16).rbox(0, 0, -0.0145, 0.228, 0.068, 0.027, 0.0132, BLACK, { seg: 4 });
    mb.mat(0.36, 0, 0.05).frame(0, 0, 0.0004, 0.2145, 0.0575, 0.0048, 0.0042, 0.0088, BLACK);
    mb.mat(0.4, 0, 0.1).rbox(0, -0.0365, -0.012, 0.024, 0.012, 0.012, 0.004, BLACK);
    mb.loft([{ p: [0, 0.012, -0.022], rx: 0.0075, ry: 0.0075 }, { p: [0.003, 0.046, -0.025], rx: 0.0062, ry: 0.0062 }, { p: [0.008, 0.08, -0.03], rx: 0.012, ry: 0.0095 }], [1, 0, 0], 14, BLACK);
    mb.ball(0, 0.012, -0.022, 0.0105, 0.0105, 0.0105, 14, BLACK);
    mg.add(new THREE.Mesh(mb.build(true), plain));
    const mq = new Builder().mat(0.06);
    mq.quad([-0.1026, -0.0242, 0], [0.1026, -0.0242, 0], [0.1026, 0.0242, 0], [-0.1026, 0.0242, 0], [1, 1, 1], { uv: { u0: 0, v0: 0, u1: 1, v1: 1 } });
    const im = mirrorMaterial(this.u, view, false);
    this.looking.push(im);
    mg.add(new THREE.Mesh(mq.build(true), im));
    this.scene.add(mg);
  }

  /** Tunnel, gear lever in its rubber boot, switches, handbrake, seats and the driver's own knees. */
  private tunnel(k: Builder, plain: THREE.Material) {
    k.home().mat(0.6, 0, 0.42, 0.8).rbox(0.058, 0.468, -0.24, 0.22, 0.09, 0.5, 0.022, DARK, { seg: 3 });
    const { x, y, z } = GEAR_PIVOT;
    const rib: [number, number][] = [[0.056, -0.012]];
    for (let i = 0; i < 6; i++) {
      const r = 0.052 - i * 0.0068;
      rib.push([r, i * 0.0095], [r + 0.0018, i * 0.0095 + 0.0045], [r - 0.004, i * 0.0095 + 0.0085]);
    }
    k.at(x, y, z, 0, -Math.PI / 2).mat(0.66, 0, 0.1).lathe(rib, 34, RUBBER).home();
    for (let i = 0; i < 4; i++) {
      k.mat(0.42, 0, 0.1).rbox(-0.005 + i * 0.042, 0.516, -0.19, 0.034, 0.016, 0.044, 0.004, BLACK);
      k.rbox(-0.005 + i * 0.042, 0.5245, -0.19, 0.0105, 0.003, 0.006, 0.001, [1.5, 0.72, 0.22], { emit: 1 });
    }
    // Rubber mats, bulkhead, and the driver's own knees in jeans.
    k.mat(0.8, 0, 0.5, 0.35).rbox(0, 0.27, -0.2, 1.56, 0.05, 1.5, 0.01, BLACK);
    k.mat(0.95, 0, 0, 0.2).rbox(0, 0.5, -0.8, 1.56, 0.6, 0.06, 0.01, BLACK);
    const denim = rgb(0x35404f);
    for (const m of [-1, 1]) {
      const kx = -0.33 + m * 0.125;
      k.mat(0.92, 0, 0.8, 0.85).loft([
        { p: [kx - m * 0.02, 0.56, 0.5], rx: 0.098, ry: 0.088 }, { p: [kx, 0.575, 0.28], rx: 0.09, ry: 0.082 }, { p: [kx + m * 0.012, 0.585, 0.08], rx: 0.077, ry: 0.073 },
        { p: [kx + m * 0.02, 0.58, -0.05], rx: 0.07, ry: 0.068 }, { p: [kx + m * 0.022, 0.545, -0.14], rx: 0.066, ry: 0.066 }, { p: [kx + m * 0.02, 0.46, -0.22], rx: 0.062, ry: 0.06 },
        { p: [kx + m * 0.012, 0.34, -0.34], rx: 0.06, ry: 0.054 }, { p: [kx, 0.26, -0.43], rx: 0.058, ry: 0.05 },
      ], [1, 0, 0], 26, denim);
    }
    // Grey cloth seats of the 2107: squab, squab back, and the headrest post.
    const cloth = cabinMaterial(this.u, fabricTexture());
    const seat = new Builder();
    for (const s of [-0.33, 0.43]) {
      seat.at(s, 0.42, -0.02).mat(0.9, 0, 0.75, 0.8).rbox(0, 0.03, 0, 0.455, 0.085, 0.5, 0.05, [1, 1, 1], { seg: 4 });
      seat.at(s, 0.42, 0.28).mat(0.9, 0, 0.75, 0.8).rbox(0, 0.34, 0, 0.455, 0.32, 0.1, 0.05, [1, 1, 1], { seg: 4 });
      seat.mat(0.62, 0, 0.4, 0.9).rbox(s, 0.82, 0.34, 0.14, 0.1, 0.055, 0.03, rgb(0x2a2c30));
      seat.mat(0.45, 0.1, 0.2, 0.9).rbox(s, 0.42, -0.22, 0.46, 0.11, 0.06, 0.03, rgb(0x23252a));
    }
    this.scene.add(new THREE.Mesh(seat.build(true), cloth));

    this.gearLever.position.copy(GEAR_PIVOT);
    const g = new Builder();
    const dx = GEAR_TOP.x - x;
    const dy = GEAR_TOP.y - y;
    const dz = GEAR_TOP.z - z;
    g.mat(0.3, 0.6).cyl([0, 0.03, 0], [dx, dy - 0.016, dz], 0.0064, 0.0054, 14, rgb(0x54565a));
    g.mat(0.34, 0, 0.06).ball(dx, dy, dz, 0.0215, 0.0245, 0.0215, 26, BLACK);
    this.gearLever.add(new THREE.Mesh(g.build(true), plain));
    this.scene.add(this.gearLever);

    this.handbrakeLever.position.set(0.058, 0.485, 0.04);
    const h = new Builder();
    h.mat(0.5, 0, 0.3).loft([{ p: [0, 0, 0], rx: 0.01, ry: 0.01 }, { p: [0, 0.024, -0.07], rx: 0.0125, ry: 0.013 }, { p: [0, 0.045, -0.15], rx: 0.0135, ry: 0.014 }], [1, 0, 0], 16, BLACK);
    h.mat(0.25, 0.9).cyl([0, 0.045, -0.15], [0, 0.048, -0.166], 0.0058, 0.0055, 12, CHROME);
    this.handbrakeLever.add(new THREE.Mesh(h.build(true), plain));
    this.scene.add(this.handbrakeLever);
  }

  /** Bonnet with the raised middle of the 2107, wings and the snow at the foot of the glass. */
  private bonnet(mat: THREE.Material) {
    const NX = 80;
    const NZ = 48;
    const at = (x: number, z: number) => {
      const f = clamp((-z - 0.9) / 1.18, 0, 1);
      const a = Math.abs(x);
      const ridge = smooth(0.33, 0.27, a) * 0.015;
      const crease = -smooth(0.004, 0, Math.abs(a - 0.665)) * 0.006;
      const wing = a > 0.68 ? -0.085 * ((a - 0.68) / 0.15) ** 2 : 0;
      const nose = f > 0.94 ? ((f - 0.94) / 0.06) ** 2 * 0.03 : 0;
      const cowl = z > -0.9 ? (z + 0.9) * 0.12 : 0;
      const drift = z > -0.95 ? noise2(x * 9, z * 12, 6) * 0.022 * smooth(-0.95, -0.88, z) : 0;
      return 0.884 - 0.068 * Math.pow(f, 1.35) - 0.03 * (x / 0.68) ** 2 + ridge + crease + wing - nose + cowl + drift;
    };
    const p: number[] = [];
    const n: number[] = [];
    const idx: number[] = [];
    for (let j = 0; j <= NZ; j++)
      for (let i = 0; i <= NX; i++) {
        const x = -0.83 + (1.66 * i) / NX;
        const z = -0.835 - (1.245 * j) / NZ;
        p.push(x, at(x, z), z);
        const e = 0.007;
        n.push((at(x - e, z) - at(x + e, z)) / (2 * e), 1, (at(x, z - e) - at(x, z + e)) / (2 * e));
      }
    for (let j = 0; j < NZ; j++)
      for (let i = 0; i < NX; i++) {
        const a = j * (NX + 1) + i;
        idx.push(a, a + 1, a + NX + 1, a + 1, a + NX + 2, a + NX + 1);
      }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
    g.setIndex(idx);
    this.scene.add(new THREE.Mesh(g, mat));
  }

  // -------------------------------------------------------------------------
  // Things that change: lamps, odometer, stereo display
  // -------------------------------------------------------------------------

  private updateCluster(s: CabinState) {
    const hm = Math.floor(s.odo / 100);
    const on = s.lit > 0.5;
    const oil = s.lit > 0.3 && s.rpm < 500;
    const lamps: [boolean, string, string][] = [
      [on, '#35d163', 'M-6 -3h5M-6 0h5M-6 3h5M1 -5q7 5 0 10z'],
      [on && !s.starting, '#2f86ff', 'M-7 -3h6M-7 0h6M-7 3h6M1 -5q8 5 0 10z'],
      [s.starting, '#ffa21f', 'M0 -5v10M-5 -5q3 5 0 10M5 -5q-3 5 0 10'],
      [oil, '#ff2f1f', 'M-7 1h3l2 -3h5l4 -2M-4 1v3h7l3 -5'],
      [s.hand || oil, '#ff2619', 'M0 -3v4M0 3v1M-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0'],
    ];
    const low = on && s.fuel < 0.18;
    const key = `${hm}|${lamps.map((l) => +l[0]).join('')}|${low}`;
    if (key === this.clusterKey) return;
    this.clusterKey = key;

    const { base, ctx, tex } = this.cluster;
    const S = CLUSTER.px;
    const px = (x: number) => (x - CLUSTER.x0) * S;
    const py = (y: number) => (CLUSTER.y1 - y) * S;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(base, 0, 0);
    ctx.setTransform(FINE, 0, 0, FINE, 0, 0);

    const mx = px(-0.33);
    lamps.forEach(([lit, col, icon], i) => {
      const y = 24 + i * 33;
      ctx.fillStyle = lit ? col : '#0b0b0c';
      ctx.beginPath();
      ctx.roundRect(mx - 14, y, 28, 21, 2);
      ctx.fill();
      ctx.save();
      ctx.translate(mx, y + 10.5);
      ctx.strokeStyle = lit ? 'rgba(0,0,0,.75)' : '#1f2123';
      ctx.lineWidth = 1.5;
      ctx.stroke(new Path2D(icon));
      ctx.restore();
    });

    // Number drums: each digit is the front of a little cylinder.
    const sx = px(DIALS.speed.x);
    const sy = py(DIALS.speed.y);
    const drum = (str: string, y: number, last: boolean) => {
      const cw = 8.6;
      const w = str.length * cw;
      ctx.fillStyle = '#030303';
      ctx.fillRect(sx - w / 2 - 1.5, sy + y - 7, w + 3, 14);
      ctx.font = '700 11.5px "PT Sans Narrow", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      [...str].forEach((ch, i) => {
        const x = sx - w / 2 + (i + 0.5) * cw;
        const pale = last && i === str.length - 1;
        const e = ctx.createLinearGradient(0, sy + y - 6.2, 0, sy + y + 6.2);
        e.addColorStop(0, pale ? '#5d605a' : '#060606');
        e.addColorStop(0.45, pale ? '#c3c8be' : '#1b1c1d');
        e.addColorStop(1, pale ? '#4d504a' : '#040404');
        ctx.fillStyle = e;
        ctx.fillRect(x - cw / 2 + 0.5, sy + y - 6.2, cw - 1, 12.4);
        ctx.fillStyle = pale ? '#111' : '#c6ccc0';
        ctx.fillText(ch, x, sy + y + 0.6);
      });
    };
    drum(String(hm % 10000).padStart(4, '0'), -21, true);
    drum(String(86599 + Math.floor(hm / 10)).padStart(6, '0'), 23, false);

    if (low) {
      ctx.fillStyle = '#ff9a26';
      ctx.beginPath();
      ctx.arc(px(DIALS.fuel.x) + 12, py(DIALS.fuel.y + 0.008) + 12, 3.6, 0, Math.PI * 2);
      ctx.fill();
    }
    tex.needsUpdate = true;
  }

  /** Face of the head unit: a small amber display with the track, its progress and a live spectrum. */
  setRadio(r: RadioFace, position: number, dt = 0.016) {
    this.volKnob.rotation.z = 2.2 - r.volume * 4.4;
    this.radioTick += dt;
    this.radioMat.uniforms.uLit.value = r.on ? 0.75 : 0.02;
    this.radioDue -= dt;
    if (this.radioDue > 0) return;
    this.radioDue = 0.06;

    const g = this.radioCtx;
    g.fillStyle = '#0d0e10';
    g.fillRect(0, 0, 240, 72);
    g.fillStyle = '#120a03';
    g.beginPath();
    g.roundRect(44, 6, 190, 40, 3);
    g.fill();
    if (r.on && r.loaded) {
      g.fillStyle = '#ffb444';
      g.font = '700 13px "PT Sans Narrow", sans-serif';
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.fillText(r.label, 50, 15);
      // A thin progress line under the title.
      const total = this.trackDuration || 1;
      const f = Math.min(1, position / total);
      g.fillStyle = '#3a2208';
      g.fillRect(50, 21.5, 112, 1.6);
      g.fillStyle = '#ffb444';
      g.fillRect(50, 21.5, 112 * f, 1.6);
      g.fillStyle = '#e09a3c';
      g.font = '400 9.5px "PT Sans Narrow", sans-serif';
      g.textAlign = 'right';
      g.fillText(`${clock(position)} / ${clock(total)}`, 162, 15.5);
      g.textAlign = 'left';
      // Scrolling track title.
      g.save();
      g.beginPath();
      g.rect(50, 27, 112, 18);
      g.clip();
      g.fillStyle = '#ffd7a0';
      g.font = '400 13px "PT Sans Narrow", sans-serif';
      const w = g.measureText(r.sub).width;
      if (w > 108) {
        const span = w + 30;
        const off = (this.radioTick * 26) % span;
        g.fillText(r.sub, 50 - off, 36);
        g.fillText(r.sub, 50 - off + span, 36);
      } else g.fillText(r.sub, 50, 36);
      g.restore();
    } else {
      g.fillStyle = r.loaded ? '#c98a3a' : '#8a6a3a';
      g.font = '700 14px "PT Sans Narrow", sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(r.loaded ? 'ПАУЗА' : 'НЕТ ТРЕКОВ', 139, 26);
    }
    // Spectrum, always live when playing.
    for (let i = 0; i < 8; i++) {
      const n = r.on && r.loaded ? Math.max(1, Math.round((r.bins[i] / 255) * 8)) : 0;
      for (let q = 0; q < 8; q++) {
        g.fillStyle = q < n ? (q > 5 ? '#ffe0a0' : '#ff8c1f') : '#1a0f04';
        g.fillRect(168 + i * 7.6, 44 - q * 2.2, 6, 1.5);
      }
    }
    g.font = '700 8.5px "PT Sans Narrow", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    ['ВКЛ', '◀◀', '▶▶', 'ПЕРЕМ', 'ТРЕКИ'].forEach((s, i) => {
      g.fillStyle = r.on ? (i === 3 && this.shuffled ? '#ffbe5c' : '#ffab4d') : '#3a2c1c';
      g.fillText(s, 55 + i * 38.3, 64);
    });
    this.radioTex.needsUpdate = true;
  }

  /** Length of the current track, for the progress line. */
  trackDuration = 0;
  shuffled = false;

  /** Everything that is not bolted down answers the bumps. */
  private rattle(dt: number, s: CabinState) {
    const { lid, hop, nod } = this;
    const n = Math.max(1, Math.ceil(dt / 0.004));
    const h = dt / n;
    for (let i = 0; i < n; i++) {
      // The lid ticks against its latch but stays shut.
      lid.v += (-1800 * lid.a - 9 * lid.v + s.bump * 5.2) * h;
      lid.a += lid.v * h;
      if (lid.a < -0.004) {
        lid.a = -0.004;
        lid.v = Math.abs(lid.v) * 0.45;
      } else if (lid.a > 0.017) {
        lid.a = 0.017;
        lid.v = -Math.abs(lid.v) * 0.3;
      }
      // The cassette leaves the shelf for a moment.
      hop.v += (s.bump * 1.5 - 9.8) * h;
      hop.a += hop.v * h;
      if (hop.a < 0) {
        hop.a = 0;
        hop.v = hop.v < -0.25 ? -hop.v * 0.3 : 0;
      }
      // The mirror nods on its ball joint.
      nod.v += (-2600 * nod.a - 14 * nod.v + s.bump * 1.1) * h;
      nod.a += nod.v * h;
    }
    this.lidGroup.rotation.x = lid.a;
    this.lidGroup.position.y = HINGE.y + 0.111 + lid.v * 0.0004;
    this.tape.position.y = 0.7225 + Math.min(hop.a, 0.03);
    this.tape.rotation.set(hop.a * 4, 0.35 + hop.a * 9, hop.a * 3);

    // The engine shakes the whole car a little; most of all when it idles.
    const idle = s.rpm > 0 ? 0.3 + 0.7 * smooth(1700, 750, s.rpm) : 0;
    const t = s.time;
    const sx = Math.sin(t * 71) * 0.0011 * idle + nod.a * 0.25;
    const sy = Math.sin(t * 53 + 1) * 0.0034 * idle + nod.a * 1.4;
    for (const m of this.looking) m.uniforms.uShake.value.set(sx, sy);
    this.mirror.rotation.set(0.08 + nod.a * 0.6, -0.24, Math.sin(t * 53) * 0.0012 * idle, 'YXZ');
    return idle;
  }

  update(dt: number, s: CabinState) {
    this.wheelSpin.rotation.z = s.wheel;
    this.hands.update(dt, s.wheel, s.reach);
    const idle = this.rattle(dt, s);

    const n = this.needles;
    const k = Math.min(1, dt * 10);
    const go = (o: THREE.Object3D, to: number) => (o.rotation.z += (to - o.rotation.z) * k);
    go(n.tacho, (135 - (clamp(s.rpm, 0, 8000) / 8000) * 270) * DEG + Math.sin(s.time * 44) * 0.006 * idle);
    // A cable-driven speedometer never holds quite still.
    const tremble = (Math.sin(s.time * 17) + Math.sin(s.time * 26.3)) * 0.007 * smooth(12, 70, s.kmh) + this.lid.a * 0.4;
    go(n.speed, (135 - (clamp(s.kmh, 0, 180) / 180) * 270) * DEG + tremble);
    const econ = s.lit * clamp(s.gas * 0.82 + (s.rpm - 900) / 8500, 0.08, 1);
    const volt = s.lit > 0.3 ? (s.rpm > 600 ? 0.62 : 0.38) : 0;
    go(n.econ, (50 - 100 * econ) * DEG);
    go(n.heat, (50 - 100 * (s.lit * clamp(s.heat, 0.12, 0.92))) * DEG);
    go(n.fuel, (50 - 100 * clamp(s.fuel, 0, 1) * s.lit) * DEG + this.swing.x * 0.06);
    go(n.volt, (50 - 100 * volt) * DEG);

    this.clockMin.rotation.z = -((s.clockM % 60) / 60) * Math.PI * 2;
    this.clockHour.rotation.z = -(((s.clockH % 12) + (s.clockM % 60) / 60) / 12) * Math.PI * 2;

    go(this.wiperStalk, -s.wipers * 0.11);
    const gx = s.gear <= 2 ? -0.05 : 0.04;
    const gz = s.gear % 2 === 1 ? -0.065 : 0.055;
    this.stick.x += (gz - this.stick.x) * k;
    this.stick.z += (-gx - this.stick.z) * k;
    // The lever sits straight on the gearbox and shows every shake of the engine.
    this.gearLever.rotation.set(this.stick.x + Math.sin(s.time * 47) * 0.007 * idle, 0, this.stick.z + Math.sin(s.time * 61 + 2) * 0.009 * idle + this.lid.a * 0.2);
    this.handbrakeLever.rotation.x += ((s.hand ? 0.36 : 0) - this.handbrakeLever.rotation.x) * Math.min(1, dt * 14);

    this.updateCluster(s);
    for (const l of this.litMats) l.m.uniforms.uLit.value = s.lit * l.k;
    for (const w of this.wipers) w.rotation.z = this.glass.angle;

    const a = this.swing;
    a.vx += (-62 * a.x + s.ax * 3.2 + s.bump * 0.5 - 1.6 * a.vx) * dt;
    a.vz += (-62 * a.z + s.ay * 3.2 - 1.6 * a.vz) * dt;
    a.x += a.vx * dt;
    a.z += a.vz * dt;
    this.lidGroup.rotation.x = this.lid.a;
    this.lidGroup.position.y = HINGE.y + 0.111 + this.lid.v * 0.0004;
    this.charm.rotation.set(clamp(-a.x, -0.9, 0.9), -0.25 + Math.sin(s.time * 0.7) * 0.22, clamp(a.z, -1, 1));
    this.rosary.rotation.set(clamp(-a.x * 0.6, -0.5, 0.5), -0.24 + Math.sin(s.time * 0.83 + 0.6) * 0.12, clamp(a.z * 0.55, -0.6, 0.6));
  }

  jolt(k: number) {
    this.swing.vx += k * 1.5;
    this.swing.vz += (Math.random() - 0.5) * k * 3.8;
    this.lid.v += k * 1.6;
  }

  reset() {
    this.lidGroup.position.set(HINGE.x, HINGE.y + 0.111, HINGE.z);
    this.hands.reset();
    this.lid.a = 0.0025;
    this.lid.v = this.hop.a = this.hop.v = this.nod.a = this.nod.v = 0;
  }
}
