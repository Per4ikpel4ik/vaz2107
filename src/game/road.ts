import { clamp, lerp, makeRng, noise1, noise2, smooth, type Rng } from './math';
import { levelSpec, type LevelSpec } from './config';

/** Distance between centre-line samples, metres. */
export const DS = 3;

/**
 * Heading h follows three.js yaw: 0 looks down -Z and positive turns left.
 * Lateral offset t is positive to the right of the centre line.
 */
export interface Sample {
  s: number;
  x: number;
  y: number;
  z: number;
  h: number;
  k: number;
  w: number;
  lvl: number;
  /** Snowbank height on the left and on the right. */
  bl: number;
  br: number;
}

export interface Ice { s0: number; s1: number; t0: number; t1: number }
export interface Bend { s0: number; s1: number; k: number }
export interface Span { lvl: number; s0: number; s1: number }

const START = -120;

export class Road {
  samples: Sample[] = [];
  ices: Ice[] = [];
  bends: Bend[] = [];
  spans: Span[] = [];
  readonly seed: number;
  /** Rally stage: narrower, rougher forest track. */
  wild = false;

  private rng: Rng;
  private k = 0;
  private kt = 0;
  private left = 0;
  private wasBend = true;
  private lastDir = 1;
  private x = 0;
  private z = -START;
  private h = 0;
  private s = START;
  private w: number;
  private lvl: number;
  private end: number;
  private iceNext = 70;

  constructor(seed: number, startLevel: number) {
    this.seed = seed;
    this.rng = makeRng(seed);
    this.lvl = startLevel;
    const spec = levelSpec(startLevel);
    this.w = spec.halfWidth;
    this.end = spec.length;
    this.spans.push({ lvl: startLevel, s0: 0, s1: spec.length });
    this.left = -START + 40;
    this.push();
    this.ensure(700);
  }

  get firstS() {
    return this.samples[0].s;
  }

  get lastS() {
    return this.samples[this.samples.length - 1].s;
  }

  private elevation(s: number) {
    const flat = smooth(0, 80, s + 40);
    return ((noise1(s / 210, this.seed) - 0.5) * 8 + (noise1(s / 66, this.seed + 9) - 0.5) * 1.8) * flat;
  }

  private push() {
    const { s } = this;
    this.samples.push({
      s,
      x: this.x,
      y: this.elevation(s),
      z: this.z,
      h: this.h,
      k: this.k,
      w: this.w,
      lvl: this.lvl,
      bl: 0.42 + 0.42 * noise1(s / 7, this.seed + 3),
      br: 0.42 + 0.42 * noise1(s / 7, this.seed + 4),
    });
  }

  private plan(spec: LevelSpec) {
    const toEnd = this.end - this.s;
    if (toEnd < 58) {
      this.kt = 0;
      this.left = toEnd + 34;
      this.wasBend = false;
      return;
    }
    if (this.wasBend) {
      this.wasBend = false;
      this.kt = 0;
      this.left = Math.min(lerp(spec.straight[0], spec.straight[1], this.rng()), toEnd - 30);
      return;
    }
    this.wasBend = true;
    const R = lerp(spec.minR, spec.maxR, Math.pow(this.rng(), 1.25)) * (this.wild ? 0.78 : 1);
    let angle = lerp(spec.bend[0], spec.bend[1], this.rng()) * (this.wild ? 1.18 : 1);
    let dir = this.rng() < 0.74 ? -this.lastDir : this.lastDir;
    if (Math.abs(this.h) > 0.5) dir = -Math.sign(this.h);
    // The heading stays inside a cone, so the road can never cross itself.
    const room = 1.12 - dir * this.h;
    if (room < 0.3) dir = -dir;
    angle = Math.min(angle, 1.12 - dir * this.h);
    this.lastDir = dir;
    this.kt = dir / R;
    this.left = Math.min(angle * R, toEnd - 48);
    this.bends.push({ s0: this.s, s1: this.s + this.left, k: this.kt });
  }

  private step() {
    const spec = levelSpec(this.lvl);
    if (this.left <= 0) this.plan(spec);
    this.left -= DS;

    const rate = (DS * Math.max(Math.abs(this.kt), Math.abs(this.k), 1 / 110)) / 17;
    this.k += clamp(this.kt - this.k, -rate, rate);
    const hm = this.h + this.k * DS * 0.5;
    this.x -= Math.sin(hm) * DS;
    this.z -= Math.cos(hm) * DS;
    this.h += this.k * DS;
    this.s += DS;
    this.w += clamp(spec.halfWidth * (this.wild ? 0.8 : 1) - this.w, -0.05, 0.05);

    if (spec.ice > 0 && this.s > this.iceNext && this.end - this.s > 60) {
      const len = lerp(9, 24, this.rng());
      const r = this.rng();
      const w = this.w;
      if (r < 0.4) this.ices.push({ s0: this.s, s1: this.s + len, t0: -w * 0.96, t1: w * 0.96 });
      else if (r < 0.7) this.ices.push({ s0: this.s, s1: this.s + len, t0: -w * 0.94, t1: w * 0.12 });
      else this.ices.push({ s0: this.s, s1: this.s + len, t0: -w * 0.12, t1: w * 0.94 });
      this.iceNext = this.s + len + lerp(110, 26, spec.ice) * (0.6 + this.rng() * 0.8);
    } else if (spec.ice === 0) {
      this.iceNext = this.s + 60;
    }

    this.push();

    if (this.s >= this.end) {
      this.lvl++;
      const next = levelSpec(this.lvl);
      this.spans.push({ lvl: this.lvl, s0: this.end, s1: this.end + next.length });
      this.end += next.length;
    }
  }

  ensure(s: number) {
    while (this.s < s) this.step();
  }

  /** Forget everything further back than s. */
  prune(s: number) {
    let n = 0;
    while (n < this.samples.length && this.samples[n].s < s) n++;
    if (n > 24) this.samples.splice(0, n);
    while (this.ices.length && this.ices[0].s1 < s) this.ices.shift();
    while (this.bends.length && this.bends[0].s1 < s - 60) this.bends.shift();
    while (this.spans.length > 1 && this.spans[0].s1 < s - 60) this.spans.shift();
  }

  index(s: number) {
    return clamp(Math.floor((s - this.samples[0].s) / DS), 0, this.samples.length - 2);
  }

  at(s: number): Sample {
    const i = this.index(s);
    const a = this.samples[i];
    const b = this.samples[i + 1];
    const f = clamp((s - a.s) / DS, 0, 1);
    return {
      s,
      x: lerp(a.x, b.x, f),
      y: lerp(a.y, b.y, f),
      z: lerp(a.z, b.z, f),
      h: lerp(a.h, b.h, f),
      k: lerp(a.k, b.k, f),
      w: lerp(a.w, b.w, f),
      lvl: a.lvl,
      bl: lerp(a.bl, b.bl, f),
      br: lerp(a.br, b.br, f),
    };
  }

  /** World position of a point given in road coordinates. */
  point(s: number, t: number) {
    const p = this.at(s);
    return { x: p.x + Math.cos(p.h) * t, y: p.y, z: p.z - Math.sin(p.h) * t, h: p.h, w: p.w };
  }

  /** Nearest road coordinates to a world point, searched around a known s. */
  project(x: number, z: number, near: number): { s: number; t: number } {
    const c = this.index(near);
    const lo = Math.max(0, c - 9);
    const hi = Math.min(this.samples.length - 2, c + 9);
    let best = Infinity;
    let bi = c;
    for (let i = lo; i <= hi + 1; i++) {
      const p = this.samples[i];
      const d = (p.x - x) ** 2 + (p.z - z) ** 2;
      if (d < best) {
        best = d;
        bi = i;
      }
    }
    const p = this.samples[bi];
    const dx = x - p.x;
    const dz = z - p.z;
    const along = -Math.sin(p.h) * dx - Math.cos(p.h) * dz;
    const side = Math.cos(p.h) * dx - Math.sin(p.h) * dz;
    // Second-order correction keeps s smooth inside tight bends.
    const scale = 1 / Math.max(0.35, 1 + p.k * side);
    const ds = clamp(along * scale, -DS, DS);
    return { s: p.s + ds, t: side + 0.5 * p.k * ds * ds };
  }

  iceAt(s: number, t: number) {
    for (const p of this.ices) {
      if (p.s0 > s) break;
      if (s <= p.s1 && t >= p.t0 && t <= p.t1) return true;
    }
    return false;
  }

  /** Samples that can influence the ground around a point. */
  nearby(x: number, z: number, r: number): Sample[] {
    const r2 = r * r;
    return this.samples.filter((p) => (p.x - x) ** 2 + (p.z - z) ** 2 < r2);
  }

  /**
   * Height of the open country. Near the road it settles to road level and
   * dips slightly, so the road strip always lies on top of it.
   */
  ground(x: number, z: number, list: Sample[]): { y: number; d: number; lvl: number } {
    let sum = 1e-5;
    let acc = 0;
    let best = 1e9;
    let near: Sample | null = null;
    for (const p of list) {
      const d2 = (p.x - x) ** 2 + (p.z - z) ** 2;
      if (d2 < best) {
        best = d2;
        near = p;
      }
      if (d2 < 10000) {
        const q = 1 - d2 / 10000;
        const w = (q * q * q) / (d2 * d2 * 0.01 + 4);
        sum += w;
        acc += w * p.y;
      }
    }
    const d = Math.sqrt(best);
    const w = near ? near.w : 5;
    const hills =
      (noise2(x / 95, z / 95, this.seed + 21) * 15 + noise2(x / 34, z / 34, this.seed + 22) * 3.5 - 6) *
      smooth(16, 95, d);
    const lumps = (noise2(x / 9, z / 9, this.seed + 23) - 0.5) * 0.7 * smooth(9, 20, d);
    const dip = 0.55 * (1 - smooth(w + 2, w + 5.6, d));
    return { y: acc / sum + hills + lumps - dip, d, lvl: near ? near.lvl : 0 };
  }
}
