import * as THREE from 'three';
import frostUrl from '../assets/frost.webp';
import handA from '../assets/hand-a.webp';
import handN from '../assets/hand-n.webp';
import handUrl from '../assets/hand.webp';
import meta from '../assets/meta.json';
import photoA from '../assets/photo-a.webp';
import photoUrl from '../assets/photo.webp';
import roadUrl from '../assets/road.webp';
import snowUrl from '../assets/snow.webp';
import treesA from '../assets/trees-a.webp';
import treesUrl from '../assets/trees.webp';
import type { Rect } from './builder';

const rect = (r: number[]): Rect => ({ u0: r[0], v0: r[1], u1: r[2], v1: r[3] });

/** A cut-out in the atlas together with its width-to-height ratio. */
export interface Cut extends Rect {
  aspect: number;
}
const cuts = (l: number[][]): Cut[] => l.map((r) => ({ ...rect(r), aspect: r[4] }));

export const TREES = {
  fir: cuts(meta.trees.fir),
  pine: cuts(meta.trees.pine),
  birch: cuts(meta.trees.birch),
  bush: cuts(meta.trees.bush),
  line: cuts(meta.trees.line),
};

export const PHOTO = {
  izba: rect(meta.photo.izba),
  panes: meta.photo.panes.map((p) => ({ px: p.px, uv: rect(p.uv) })),
  moose: { ...rect(meta.photo.moose), aspect: meta.photo.moose[4] } as Cut,
  logs: rect(meta.photo.logs),
  white: meta.photo.white as [number, number],
  car: { side: rect(meta.photo.car.side), front: rect(meta.photo.car.front), rear: rect(meta.photo.car.rear) },
};

export interface Assets {
  trees: THREE.Texture;
  photo: THREE.Texture;
  road: THREE.Texture;
  roadN: THREE.Texture;
  snow: THREE.Texture;
  frost: THREE.Texture;
  hand: THREE.Texture;
  handN: THREE.Texture;
}

interface Pixels {
  d: Uint8ClampedArray;
  w: number;
  h: number;
}

async function pixels(url: string): Promise<Pixels> {
  const img = new Image();
  img.src = url;
  await img.decode();
  const c = document.createElement('canvas');
  const w = (c.width = img.naturalWidth);
  const h = (c.height = img.naturalHeight);
  const g = c.getContext('2d', { willReadFrequently: true })!;
  g.drawImage(img, 0, 0);
  const d = g.getImageData(0, 0, w, h).data;
  // Hands the backing store back at once, phones are short of it.
  c.width = c.height = 0;
  return { d, w, h };
}

function tex(data: Uint8Array, w: number, h: number, srgb: boolean, repeat = false) {
  const t = new THREE.DataTexture(data, w, h, THREE.RGBAFormat, THREE.UnsignedByteType);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 8;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.needsUpdate = true;
  return t;
}

/** Joins colour and coverage; rows are flipped so that v grows upwards. */
function join(c: Pixels, a: Pixels | null) {
  const { w, h } = c;
  const out = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) {
    let i = y * w * 4;
    let o = (h - 1 - y) * w * 4;
    for (let x = 0; x < w; x++, i += 4, o += 4) {
      out[o] = c.d[i];
      out[o + 1] = c.d[i + 1];
      out[o + 2] = c.d[i + 2];
      out[o + 3] = a ? a.d[i] : 255;
    }
  }
  return out;
}

/** Relief read from brightness: slopes in RG, height in B, darkness (bare, icy) in A. */
function relief(p: Uint8Array, w: number, h: number, k: number, wrapX: boolean) {
  const l = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) l[i] = p[i * 4] * 0.3 + p[i * 4 + 1] * 0.5 + p[i * 4 + 2] * 0.2;
  const out = new Uint8Array(w * h * 4);
  const X = (x: number) => (wrapX ? (x + w) % w : Math.min(w - 1, Math.max(0, x)));
  for (let y = 0; y < h; y++) {
    const a = ((y - 1 + h) % h) * w;
    const b = ((y + 1) % h) * w;
    for (let x = 0; x < w; x++) {
      const o = y * w + x;
      const gx = (l[y * w + X(x - 1)] - l[y * w + X(x + 1)]) * 0.7 + (l[y * w + X(x - 3)] - l[y * w + X(x + 3)]) * 0.3;
      const gy = (l[a + x] - l[b + x]) * 0.7 + (l[((y - 3 + h) % h) * w + x] - l[((y + 3) % h) * w + x]) * 0.3;
      out[o * 4] = Math.min(255, Math.max(0, 128 + gx * k));
      out[o * 4 + 1] = Math.min(255, Math.max(0, 128 + gy * k));
      out[o * 4 + 2] = l[o];
      out[o * 4 + 3] = Math.min(255, Math.max(0, (150 - l[o]) * 3));
    }
  }
  return out;
}

export async function loadAssets(progress: (f: number) => void): Promise<Assets> {
  const list = [treesUrl, treesA, photoUrl, photoA, roadUrl, snowUrl, frostUrl, handUrl, handA, handN];
  let done = 0;
  const get = async (u: string) => {
    const p = await pixels(u);
    progress(++done / list.length);
    return p;
  };
  // One after another: decoding everything at once doubles the memory peak.
  const t = await get(treesUrl);
  const trees = tex(join(t, await get(treesA)), t.w, t.h, true);
  const f = await get(photoUrl);
  const photo = tex(join(f, await get(photoA)), f.w, f.h, true);
  const r = await get(roadUrl);
  const rd = join(r, null);
  const road = tex(rd, r.w, r.h, true, true);
  const roadN = tex(relief(rd, r.w, r.h, 1.1, false), r.w, r.h, false, true);
  road.wrapS = roadN.wrapS = THREE.ClampToEdgeWrapping;
  const s = await get(snowUrl);
  const snow = tex(relief(join(s, null), s.w, s.h, 2.4, true), s.w, s.h, false, true);
  const z = await get(frostUrl);
  const frost = tex(join(z, null), z.w, z.h, false);
  const h = await get(handUrl);
  const hand = tex(join(h, await get(handA)), h.w, h.h, true);
  const n = await get(handN);
  return { trees, photo, road, roadN, snow, frost, hand, handN: tex(join(n, null), n.w, n.h, false) };
}
