import * as THREE from 'three';
import type { Rect } from './builder';
import { makeRng, noise2 } from './math';

type Ctx = CanvasRenderingContext2D;

export function canvas(w: number, h: number): [HTMLCanvasElement, Ctx] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')!];
}

export function toTex(c: HTMLCanvasElement, mip = true) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = mip ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter;
  t.generateMipmaps = mip;
  t.anisotropy = mip ? 8 : 1;
  return t;
}

export function whiteTexture() {
  const t = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1);
  t.needsUpdate = true;
  return t;
}

/** Relief of pressed vinyl: small irregular pebbles with grooves between them. Tiles. */
export function grainTexture() {
  const S = 256;
  const N = 24;
  const r = makeRng(307);
  const pts = Array.from({ length: N * N }, () => [r(), r()]);
  const h = new Float32Array(S * S);
  for (let y = 0; y < S; y++)
    for (let x = 0; x < S; x++) {
      const u = (x / S) * N;
      const v = (y / S) * N;
      const i = Math.floor(u);
      const j = Math.floor(v);
      let a = 9;
      let b = 9;
      for (let q = -1; q <= 1; q++)
        for (let p = -1; p <= 1; p++) {
          const s = pts[((j + q + N) % N) * N + ((i + p + N) % N)];
          const d = Math.hypot(i + p + s[0] - u, j + q + s[1] - v);
          if (d < a) {
            b = a;
            a = d;
          } else if (d < b) b = d;
        }
      const e = Math.min(1, (b - a) * 2.4);
      h[y * S + x] = e * (2 - e);
    }
  const d = new Uint8Array(S * S * 4);
  for (let y = 0; y < S; y++)
    for (let x = 0; x < S; x++) {
      const o = y * S + x;
      const gx = h[y * S + ((x + S - 1) % S)] - h[y * S + ((x + 1) % S)];
      const gy = h[((y + S - 1) % S) * S + x] - h[((y + 1) % S) * S + x];
      d[o * 4] = Math.max(0, Math.min(255, 128 + gx * 210));
      d[o * 4 + 1] = Math.max(0, Math.min(255, 128 + gy * 210));
      d[o * 4 + 2] = h[o] * 255;
      d[o * 4 + 3] = 255;
    }
  const t = new THREE.DataTexture(d, S, S, THREE.RGBAFormat, THREE.UnsignedByteType);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

export type PropKey =
  | 'white' | 'mosaic' | 'concrete' | 'brick'
  | 'curveL' | 'curveR' | 'moose' | 'slip' | 'wind' | 'chevL' | 'chevR' | 'bus'
  | 'town0' | 'town1' | 'town2' | 'town3';

export interface PropAtlas {
  tex: THREE.Texture;
  uv: Record<PropKey, Rect>;
  white: [number, number];
}

/** Road signs and masonry, drawn on a 256 grid at four times its resolution. */
export function propAtlas(): PropAtlas {
  const S = 256;
  const K = 4;
  const [c, g] = canvas(S * K, S * K);
  g.scale(K, K);
  const r = makeRng(31);
  const uv = {} as Record<PropKey, Rect>;
  const area = (k: PropKey, x: number, y: number, w: number, h: number, draw: () => void) => {
    uv[k] = { u0: (x + 0.4) / S, v0: 1 - (y + h - 0.4) / S, u1: (x + w - 0.4) / S, v1: 1 - (y + 0.4) / S };
    g.save();
    g.beginPath();
    g.rect(x, y, w, h);
    g.clip();
    g.translate(x, y);
    draw();
    g.restore();
  };
  const fill = (x: number, y: number, w: number, h: number, col: string) => {
    g.fillStyle = col;
    g.fillRect(x, y, w, h);
  };
  const shade = (v: number, a = 1, b = 1) => `rgb(${v | 0},${(v * a) | 0},${(v * b) | 0})`;
  const shape = (d: string, col = '#17171a') => {
    g.fillStyle = col;
    g.fill(new Path2D(d));
  };

  area('white', 0, 0, 12, 12, () => fill(0, 0, 12, 12, '#fff'));

  area('mosaic', 0, 16, 64, 32, () => {
    fill(0, 0, 64, 32, '#4a4b4d');
    for (let i = 0; i < 64; i++)
      for (let j = 0; j < 32; j++) {
        const d = Math.hypot(i - 32, j - 31);
        const ray = Math.sin(Math.atan2(j - 31, i - 32) * 11) > 0;
        const base = d < 11 ? [226, 170, 58] : d < 29 && ray ? [186, 82, 48] : [62, 108, 142];
        const k = 0.78 + r() * 0.34;
        fill(i + 0.08, j + 0.08, 0.84, 0.84, `rgb(${(base[0] * k) | 0},${(base[1] * k) | 0},${(base[2] * k) | 0})`);
      }
  });
  area('concrete', 68, 16, 32, 32, () => {
    for (let i = 0; i < 128; i++)
      for (let j = 0; j < 128; j++) fill(i / 4, j / 4, 0.26, 0.26, shade(116 + noise2(i / 9, j / 14, 5) * 40 + (r() - 0.5) * 22, 1, 0.97));
  });
  area('brick', 104, 16, 32, 32, () => {
    fill(0, 0, 32, 32, '#8b867e');
    for (let j = 0; j < 8; j++)
      for (let i = -1; i < 5; i++) {
        const k = 0.7 + r() * 0.45;
        fill(i * 8 + (j % 2) * 4 + 0.3, j * 4 + 0.3, 7.4, 3.4, `rgb(${(132 * k) | 0},${(66 * k) | 0},${(50 * k) | 0})`);
      }
  });

  const warning = (draw: () => void) => {
    g.lineJoin = 'round';
    g.fillStyle = '#c4261c';
    g.strokeStyle = '#c4261c';
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(24, 4);
    g.lineTo(45, 43);
    g.lineTo(3, 43);
    g.closePath();
    g.fill();
    g.stroke();
    g.fillStyle = '#eeece2';
    g.beginPath();
    g.moveTo(24, 11);
    g.lineTo(39, 40);
    g.lineTo(9, 40);
    g.closePath();
    g.fill();
    g.strokeStyle = g.fillStyle = '#17171a';
    draw();
  };
  const curve = (m: number) => {
    g.lineWidth = 3.4;
    g.beginPath();
    g.moveTo(24 - m * 4, 38.5);
    g.lineTo(24 - m * 4, 31);
    g.quadraticCurveTo(24 - m * 4, 24.5, 24 + m * 3, 22.5);
    g.stroke();
    g.beginPath();
    g.moveTo(24 + m * 1.6, 18);
    g.lineTo(24 + m * 8.5, 21);
    g.lineTo(24 + m * 3.6, 26.8);
    g.fill();
  };
  area('curveL', 0, 56, 48, 48, () => warning(() => curve(-1)));
  area('curveR', 50, 56, 48, 48, () => warning(() => curve(1)));
  area('moose', 100, 56, 48, 48, () => warning(() => {
    shape('M14.5 25.5l2.2-2.6 3 .6 2.4-2.2 7.4-.4 3.6 1.4 1.5 3-.3 4.2.6 3.6.5 5.6h-1.5l-.9-5.4-1.7-3.6-3.4.6-4.6-.2-.6 3.2.4 5.4h-1.5l-.8-5.2-.9-4.2-2-2.6-2.2.4z');
    shape('M17.6 23.2l-3.6-4 1.9.3-.9-3.1 2.5 2.4.4-3.3 1.6 3.4 2.1-2.8-.1 3.6-1.7 3.6z');
  }));
  area('slip', 150, 56, 48, 48, () => warning(() => {
    shape('M18.5 25.5l2-4.4q.4-.9 1.4-.9h5.4q1 0 1.4.9l1.8 4.4q1 .3 1 1.5v3.2h-1.4v1.6h-2.4v-1.6h-6.6v1.6h-2.4v-1.6h-1.4v-3.2q0-1.2 1.2-1.5zm2 0h8l-1.3-3.3h-5.4z');
    g.lineWidth = 1.5;
    for (const k of [0, 8.6]) {
      g.beginPath();
      g.moveTo(17.4 + k, 39);
      g.quadraticCurveTo(22 + k, 37.2, 18.8 + k, 35.6);
      g.quadraticCurveTo(16 + k, 34.2, 20 + k, 32.8);
      g.stroke();
    }
  }));
  area('wind', 200, 56, 48, 48, () => warning(() => {
    fill(16.4, 20, 1.5, 19, '#17171a');
    shape('M18.4 20.6l16.4 2.7v3.2l-16.4 3.4z');
    shape('M22 21.2l3.4.6v6.7l-3.4.7zM28.6 22.3l3 .5v4.4l-3 .6z', '#eeece2');
  }));

  const chevron = (m: number) => {
    fill(0, 0, 48, 48, '#c4261c');
    g.fillStyle = '#f0ede4';
    for (const k of [0, 22]) {
      const q = (v: number) => (m > 0 ? v : 48 - v);
      g.beginPath();
      g.moveTo(q(3 + k), 3);
      g.lineTo(q(13 + k), 3);
      g.lineTo(q(24 + k), 24);
      g.lineTo(q(13 + k), 45);
      g.lineTo(q(3 + k), 45);
      g.lineTo(q(14 + k), 24);
      g.fill();
    }
  };
  area('chevL', 0, 108, 48, 48, () => chevron(-1));
  area('chevR', 50, 108, 48, 48, () => chevron(1));
  area('bus', 100, 108, 32, 48, () => {
    fill(0, 0, 32, 48, '#1f4f9c');
    fill(3, 8, 26, 30, '#f0ede4');
    shape('M7 16q0-2 2-2h14q2 0 2 2v13h-2v2.5h-3.4V29h-7.2v2.5H9V29H7z');
    shape('M9 16.4h14v6H9z', '#f0ede4');
  });
  ['СОСНОВКА', 'ОЗЁРКИ', 'БЕРЁЗОВО', 'ЛОСИНОЕ'].forEach((name, i) => {
    area(`town${i}` as PropKey, 140, 108 + i * 30, 96, 28, () => {
      fill(0, 0, 96, 28, '#f0ede4');
      g.strokeStyle = '#17171a';
      g.lineWidth = 1.6;
      g.strokeRect(2, 2, 92, 24);
      g.fillStyle = '#17171a';
      g.font = '700 17px "PT Sans Narrow", "Arial Narrow", sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(name, 48, 15, 84);
    });
  });
  return { tex: toTex(c), uv, white: [6 / S, 1 - 6 / S] };
}

/** Cloth banner across the road with the name of the next stretch. */
export function bannerTexture(line: string) {
  const [c, g] = canvas(1024, 128);
  g.fillStyle = '#8e2420';
  g.fillRect(0, 0, 1024, 128);
  for (let x = 0; x < 1024; x += 3) {
    g.fillStyle = `rgba(0,0,0,${0.1 * noise2(x / 60, 3, 7) + 0.04 * noise2(x / 4, 9, 7)})`;
    g.fillRect(x, 0, 3, 128);
  }
  g.fillStyle = '#efe3cc';
  g.fillRect(8, 9, 1008, 3);
  g.fillRect(8, 116, 1008, 3);
  g.font = '700 92px "PT Sans Narrow", "Arial Narrow", sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(line, 512, 68, 960);
  return toTex(c);
}
