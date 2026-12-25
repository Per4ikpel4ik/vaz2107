import * as THREE from 'three';
import { clamp, makeRng, noise2 } from './math';

/** The windscreen in car coordinates: base line, direction up the glass and its inner normal. */
export const GLASS = {
  w: 1.28,
  h: 0.574,
  base: new THREE.Vector3(0, 0.93, -0.8),
  up: new THREE.Vector3(0, 0.7493, 0.6622),
  inner: new THREE.Vector3(0, -0.6622, 0.7493),
};

const W = 512;
const H = 230;
/** Wiper pivots in metres on the glass plane; blades sweep up towards the driver's pillar. */
export const PIVOTS: [number, number][] = [[-0.43, -0.014], [0.09, -0.014]];
export const BLADE: [number, number] = [0.12, 0.51];
const REST = 0.045;
const TOP = 1.94;

type Stroke = [number, number][];

/** Finger-drawn capitals on a 1x1 grid. */
const LETTERS: Record<string, { w: number; s: Stroke[] }> = {
  Ж: { w: 1.06, s: [[[0, 1], [0.5, 0.52], [0.02, 0]], [[1.04, 0.98], [0.54, 0.52], [1.06, 0]], [[0.53, 1.04], [0.52, -0.03]]] },
  И: { w: 0.7, s: [[[0, 1], [0.02, 0], [0.68, 0.98], [0.7, 0]]] },
  Г: { w: 0.6, s: [[[0.02, 0], [0, 1], [0.6, 0.97]]] },
  У: { w: 0.72, s: [[[0, 1], [0.38, 0.44]], [[0.72, 1], [0.32, 0.12], [0.16, 0], [0.02, 0.06]]] },
  Л: { w: 0.76, s: [[[0, 0.02], [0.13, 0.12], [0.38, 1], [0.76, 0]]] },
};

/**
 * Snow on the glass, simulated texel by texel. Flakes land, melt slowly and
 * are cleared only where a blade has actually passed.
 */
export class Windshield {
  readonly tex: THREE.DataTexture;
  mode: 0 | 1 | 2 = 0;
  angle = REST;
  /** Blade speed, 0..1, for the motor sound. */
  motion = 0;
  onTurn: (() => void) | null = null;

  private readonly data = new Uint8Array(W * H);
  /** Meltwater on the pane, 0 right behind a blade and slowly rising after it. */
  private readonly wet = new Uint8Array(W * H);
  private readonly buf = new Uint8Array(W * H * 2);
  private readonly rad: Float32Array[] = [];
  private readonly ang: Float32Array[] = [];
  private readonly smear = new Float32Array(64);
  private readonly r = makeRng(8);
  private phase = 0;
  private wait = 0;
  private due = 0;
  private thaw = 0;
  private damp = 0;
  private pushed = 0;

  constructor() {
    this.tex = new THREE.DataTexture(this.buf, W, H, THREE.RGFormat, THREE.UnsignedByteType);
    this.tex.magFilter = this.tex.minFilter = THREE.LinearFilter;
    this.send();
    for (const [px, py] of PIVOTS) {
      const rr = new Float32Array(W * H);
      const aa = new Float32Array(W * H);
      for (let j = 0; j < H; j++)
        for (let i = 0; i < W; i++) {
          const x = ((i + 0.5) / W - 0.5) * GLASS.w - px;
          const y = ((j + 0.5) / H) * GLASS.h - py;
          rr[j * W + i] = Math.hypot(x, y);
          aa[j * W + i] = Math.atan2(y, x);
        }
      this.rad.push(rr);
      this.ang.push(aa);
    }
    // Worn spots of the rubber leave thin arcs behind.
    for (let i = 0; i < 64; i++) this.smear[i] = this.r() < 0.12 ? 0.3 + this.r() * 0.3 : 0.03;
  }

  private send() {
    const { data, wet, buf } = this;
    for (let o = 0, k = 0; o < data.length; o++) {
      buf[k++] = data[o];
      buf[k++] = wet[o];
    }
    this.tex.needsUpdate = true;
  }

  /** Covers the glass with overnight snow and writes the name in it with a finger. */
  frost(word: string, x0: number, x1: number, y0: number, y1: number) {
    const pen = clamp(((x1 - x0) * W) / 42, 2.8, 4.1);
    for (let j = 0; j < H; j++)
      for (let i = 0; i < W; i++) {
        const n = noise2(i / 52, j / 40, 40) * 0.5 + noise2(i / 14, j / 14, 41) * 0.3 + noise2(i / 4, j / 4, 42) * 0.2;
        this.data[j * W + i] = clamp(196 + n * 62 + (this.r() - 0.5) * 16, 0, 252);
      }
    const gap = 0.36;
    const letters = [...word].map((c) => LETTERS[c]);
    const total = letters.reduce((a, l) => a + l.w, 0) + gap * (letters.length - 1);
    const sx = ((x1 - x0) * W) / total;
    const sy = (y1 - y0) * H;
    let cx = x0 * W;
    letters.forEach((l, k) => {
      const tilt = Math.sin(k * 1.9) * 2.5;
      for (const s of l.s) {
        const pts: Stroke = s.map(([a, b]) => [cx + a * sx + (this.r() - 0.5) * 1.8, y0 * H + b * sy + tilt + (this.r() - 0.5) * 1.8]);
        this.stroke(pts, pen);
        const low = pts.reduce((a, b) => (b[1] < a[1] ? b : a));
        if (this.r() < 0.72) this.drip(low[0], low[1], 12 + this.r() * 34);
      }
      cx += (l.w + gap) * sx;
    });
    const uy = y0 * H - 17;
    this.stroke([[x0 * W + 10, uy], [(x0 + (x1 - x0) * 0.4) * W, uy - 4], [x1 * W - 20, uy + 2.5]], 2.4);
    this.wet.fill(0);
    this.send();
  }

  private stroke(pts: Stroke, rad: number) {
    for (let k = 0; k < pts.length - 1; k++) {
      const [ax, ay] = pts[k];
      const [bx, by] = pts[k + 1];
      const n = Math.ceil(Math.hypot(bx - ax, by - ay) * 1.5);
      for (let q = 0; q <= n; q++) {
        const f = q / n;
        const x = ax + (bx - ax) * f + Math.sin(f * 5 + ax) * 0.35;
        const y = ay + (by - ay) * f + Math.cos(f * 4 + ay) * 0.35;
        const R = rad + (this.r() - 0.5) * 0.35;
        for (let j = Math.floor(y - R - 1); j <= y + R + 1; j++)
          for (let i = Math.floor(x - R - 1); i <= x + R + 1; i++) {
            if (i < 0 || j < 0 || i >= W || j >= H) continue;
            const d = Math.hypot(i + 0.5 - x, j + 0.5 - y);
            const o = j * W + i;
            if (d < R) this.data[o] = Math.min(this.data[o], d > R - 0.7 ? 70 : 0);
            else if (d < R + 1 && this.data[o] > 90) this.data[o] = Math.min(255, this.data[o] + 10);
          }
      }
    }
  }

  private drip(x: number, y: number, len: number) {
    for (let k = 0; k < len; k++) {
      const j = Math.floor(y - k);
      const i = Math.floor(x + Math.sin(k * 0.4) * 0.5);
      if (i < 0 || j < 0 || i >= W || j >= H) continue;
      this.data[j * W + i] = Math.min(this.data[j * W + i], 40 + (k / len) * 60);
    }
  }

  clear() {
    this.data.fill(0);
    this.wet.fill(70);
    this.phase = 0;
    this.wait = 0;
    this.angle = REST;
    this.send();
  }

  private flake(i: number, j: number, v: number, big: number) {
    const put = (a: number, b: number, q: number) => {
      if (a < 0 || b < 0 || a >= W || b >= H) return;
      const o = b * W + a;
      this.data[o] = Math.min(250, Math.max(this.data[o], q) + 14);
    };
    put(i, j, v);
    // A loose clump of crystals, never the same twice.
    const n = Math.floor(0.6 + big * big * big * 8);
    for (let k = 0; k < n; k++) {
      const a = this.r() * Math.PI * 2;
      const d = 0.5 + this.r() * (0.5 + big * big * 1.3);
      put(Math.round(i + Math.cos(a) * d), Math.round(j + Math.sin(a) * d), v * (0.5 + this.r() * 0.45));
    }
  }

  /** A shovelful of snow from a bank or a crash. */
  splash(k: number, side: number) {
    const n = Math.round(90 * k);
    for (let q = 0; q < n; q++) {
      const cx = clamp(0.4 + side * 0.24 + (this.r() - 0.5) * 0.9, 0, 1) * W;
      const cy = Math.pow(this.r(), 1.4) * H;
      const R = 1.5 + this.r() * 5;
      for (let j = -Math.ceil(R); j <= R; j++)
        for (let i = -Math.ceil(R); i <= R; i++) {
          if (i * i + j * j > R * R * (0.5 + this.r() * 0.6)) continue;
          const a = Math.floor(cx + i);
          const b = Math.floor(cy + j);
          if (a < 0 || b < 0 || a >= W || b >= H) continue;
          this.data[b * W + a] = Math.min(250, this.data[b * W + a] + 120 + this.r() * 110);
        }
    }
  }

  private wipe(a: number, b: number) {
    const lo = Math.min(a, b) - 0.022;
    const hi = Math.max(a, b) + 0.022;
    const { data, smear, wet } = this;
    let got = 0;
    for (let k = 0; k < 2; k++) {
      const rr = this.rad[k];
      const aa = this.ang[k];
      for (let o = 0; o < data.length; o++) {
        const q = aa[o];
        if (q < lo || q > hi) continue;
        const r = rr[o];
        if (r < BLADE[0] || r > BLADE[1]) continue;
        wet[o] = 8;
        if (data[o] === 0) continue;
        const keep = smear[Math.floor(((r - BLADE[0]) / (BLADE[1] - BLADE[0])) * 63)];
        got += data[o];
        data[o] = data[o] * keep;
      }
    }
    this.pushed += got;
  }

  /** What the blade was carrying stays behind as a ridge where it turned round. */
  private ridge(at: number, dir: number) {
    const k = Math.min(1, this.pushed / 200000) * 0.16;
    this.pushed = 0;
    if (k < 0.02) return;
    const wide = 0.01 + 0.02 * k;
    for (let p = 0; p < 2; p++)
      for (let o = 0; o < this.data.length; o++) {
        const q = (this.ang[p][o] - at) * dir;
        const r = this.rad[p][o];
        if (q < 0 || q > wide || r < BLADE[0] || r > BLADE[1]) continue;
        this.data[o] = Math.max(this.data[o], Math.min(52, this.data[o] * 0.8 + (18 + this.r() * 40) * k));
      }
  }

  update(dt: number, fall: number, speed: number) {
    const before = this.angle;
    if (this.mode > 0 || this.phase > 0) {
      if (this.wait > 0 && this.mode !== 2) this.wait -= dt;
      else {
        const was = this.phase;
        this.phase += dt / (this.mode === 2 ? 0.8 : 1.3);
        if (was < 0.5 && this.phase >= 0.5) {
          this.wipe(before, TOP);
          this.ridge(TOP, 1);
          this.angle = TOP;
          this.onTurn?.();
        }
        if (this.phase >= 1) {
          this.wipe(this.angle, REST);
          this.pushed = 0;
          this.phase = this.mode === 2 ? this.phase - 1 : 0;
          this.wait = this.mode === 1 ? 1.15 : 0;
          this.angle = REST;
          this.onTurn?.();
        }
        const next = REST + (TOP - REST) * (0.5 - 0.5 * Math.cos(this.phase * Math.PI * 2));
        this.wipe(this.angle, next);
        this.angle = next;
      }
    }
    this.motion = Math.min(1, Math.abs(this.angle - before) / Math.max(dt, 0.001) / 7);

    // Flakes stick low on the glass; higher up the airflow tears them away.
    this.due += fall * (70 + speed * 9) * dt;
    while (this.due > 1) {
      this.due -= 1;
      const v = this.r();
      const j = Math.floor((1 - v * v) * H);
      this.flake(Math.floor(this.r() * W), j, 135 + this.r() * 110, this.r());
    }
    // Warm air off the dash clears the glass from below; the top edge stays
    // only lightly dusted, never a solid sheet.
    this.thaw += dt * (15 + speed * 1.4);
    if (this.thaw >= 1) {
      const m = Math.floor(this.thaw);
      this.thaw -= m;
      for (let j = 0; j < H; j++) {
        // More heat at the bottom (vents) and more wind at the very top.
        const k = j < H * 0.3 ? 2.2 : j > H * 0.88 ? 2.6 : 1;
        const n = m * k;
        for (let i = 0; i < W; i++) {
          const o = j * W + i;
          if (this.data[o] > 0) this.data[o] = Math.max(0, this.data[o] - n);
        }
      }
    }
    this.damp += dt * fall * (24 + speed * 2.6);
    if (this.damp >= 4) {
      const m = Math.floor(this.damp);
      this.damp -= m;
      for (let o = 0; o < this.wet.length; o++) this.wet[o] = Math.min(235, this.wet[o] + m);
    }
    this.send();
  }

  /** Share of the driver's view that is blocked, 0..1. */
  blocked() {
    let sum = 0;
    let n = 0;
    for (let j = 88; j < 192; j += 6)
      for (let i = 60; i < 260; i += 8) {
        sum += this.data[j * W + i];
        n++;
      }
    return sum / n / 255;
  }
}
