import * as THREE from 'three';
import type { RGB } from './config';

export type V3 = [number, number, number];

/** Texture rectangle, v grows upwards. */
export interface Rect {
  u0: number;
  v0: number;
  u1: number;
  v1: number;
}

export interface Ring {
  p: V3;
  rx: number;
  ry: number;
  c?: RGB;
}

/** sRGB channel to linear light. */
export const lin = (v: number) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));

export const rgb = (h: number, k = 1): RGB => [
  lin(((h >> 16) & 255) / 255) * k,
  lin(((h >> 8) & 255) / 255) * k,
  lin((h & 255) / 255) * k,
];

const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a: V3): V3 => {
  const l = Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};

/**
 * Collects pieces into a single geometry. Colours are linear light.
 * `emit` in the world: 0..1 glows on its own, above 1 twinkles, negative is a
 * retroreflector. In the cabin it is simply the share of own light.
 */
export class Builder {
  readonly p: number[] = [];
  readonly n: number[] = [];
  readonly c: number[] = [];
  readonly t: number[] = [];
  readonly e: number[] = [];
  readonly s: number[] = [];
  readonly i: number[] = [];
  readonly m = new THREE.Matrix4();
  private k: [number, number, number, number] = [0.6, 0, 0, 1];
  private readonly nm = new THREE.Matrix3();
  private readonly v = new THREE.Vector3();
  private readonly w = new THREE.Vector3();
  private readonly eu = new THREE.Euler(0, 0, 0, 'YXZ');

  constructor(private readonly white: [number, number] = [0.5, 0.5]) {}

  /** Places everything that follows at this position and rotation. */
  at(x: number, y: number, z: number, ry = 0, rx = 0, rz = 0) {
    this.eu.set(rx, ry, rz);
    this.m.makeRotationFromEuler(this.eu).setPosition(x, y, z);
    this.nm.setFromMatrix4(this.m);
    return this;
  }

  home() {
    return this.at(0, 0, 0);
  }

  /** Surface of what follows: roughness, metalness, depth of the grain, ambient occlusion. */
  mat(rough: number, metal = 0, grain = 0, ao = 1) {
    this.k = [rough, metal, grain, ao];
    return this;
  }

  vert(p: V3, n: V3, c: RGB, u: number, v: number, e: number) {
    this.v.set(p[0], p[1], p[2]).applyMatrix4(this.m);
    this.w.set(n[0], n[1], n[2]).applyMatrix3(this.nm).normalize();
    this.p.push(this.v.x, this.v.y, this.v.z);
    this.n.push(this.w.x, this.w.y, this.w.z);
    this.c.push(c[0], c[1], c[2]);
    this.t.push(u, v);
    this.e.push(e);
    this.s.push(this.k[0], this.k[1], this.k[2], this.k[3]);
    return this.p.length / 3 - 1;
  }

  /** Corners go bottom-left, bottom-right, top-right, top-left as seen from the front. */
  quad(a: V3, b: V3, c: V3, d: V3, col: RGB, o: { uv?: Rect; emit?: number; top?: RGB } = {}) {
    const n = norm(cross(sub(b, a), sub(d, a)));
    const e = o.emit ?? 0;
    const r = o.uv ?? { u0: this.white[0], v0: this.white[1], u1: this.white[0], v1: this.white[1] };
    const top = o.top ?? col;
    const k = this.vert(a, n, col, r.u0, r.v0, e);
    this.vert(b, n, col, r.u1, r.v0, e);
    this.vert(c, n, top, r.u1, r.v1, e);
    this.vert(d, n, top, r.u0, r.v1, e);
    this.i.push(k, k + 1, k + 2, k, k + 2, k + 3);
    return this;
  }

  tri(a: V3, b: V3, c: V3, col: RGB, emit = 0) {
    const n = norm(cross(sub(b, a), sub(c, a)));
    const k = this.vert(a, n, col, this.white[0], this.white[1], emit);
    this.vert(b, n, col, this.white[0], this.white[1], emit);
    this.vert(c, n, col, this.white[0], this.white[1], emit);
    this.i.push(k, k + 1, k + 2);
    return this;
  }

  /** Box by centre and size. `taper` shrinks the top, `top` recolours the lid. */
  box(
    cx: number, cy: number, cz: number,
    sx: number, sy: number, sz: number,
    col: RGB,
    o: { emit?: number; top?: RGB; uv?: Rect; taper?: [number, number]; shift?: number } = {},
  ) {
    const x = sx / 2;
    const y = sy / 2;
    const z = sz / 2;
    const [tx, tz] = o.taper ?? [1, 1];
    const s = o.shift ?? 0;
    const A: V3 = [cx - x, cy - y, cz + z];
    const B: V3 = [cx + x, cy - y, cz + z];
    const C: V3 = [cx + x, cy - y, cz - z];
    const D: V3 = [cx - x, cy - y, cz - z];
    const E: V3 = [cx - x * tx, cy + y, cz + z * tz + s];
    const F: V3 = [cx + x * tx, cy + y, cz + z * tz + s];
    const Gg: V3 = [cx + x * tx, cy + y, cz - z * tz + s];
    const H: V3 = [cx - x * tx, cy + y, cz - z * tz + s];
    const q = { emit: o.emit, uv: o.uv };
    this.quad(A, B, F, E, col, q);
    this.quad(B, C, Gg, F, col, q);
    this.quad(C, D, H, Gg, col, q);
    this.quad(D, A, E, H, col, q);
    this.quad(E, F, Gg, H, o.top ?? col, { emit: o.emit });
    this.quad(D, C, B, A, col, { emit: o.emit });
    return this;
  }

  /** Box with rounded edges and matching normals, so every edge catches light. */
  rbox(
    cx: number, cy: number, cz: number,
    sx: number, sy: number, sz: number,
    r: number, col: RGB,
    o: { emit?: number; seg?: number; uv?: Rect } = {},
  ) {
    const H = [sx / 2, sy / 2, sz / 2];
    const rr = Math.max(1e-5, Math.min(r, H[0] * 0.999, H[1] * 0.999, H[2] * 0.999));
    const seg = o.seg ?? 2;
    const L = H.map((h) => {
      const a: number[] = [];
      for (let k = seg; k >= 0; k--) a.push(-(h - rr) - rr * Math.tan(((Math.PI / 4) * k) / seg));
      for (let k = 0; k <= seg; k++) a.push(h - rr + rr * Math.tan(((Math.PI / 4) * k) / seg));
      return a;
    });
    const uv = o.uv ?? { u0: this.white[0], v0: this.white[1], u1: this.white[0], v1: this.white[1] };
    for (const [a, b, w, sg] of [[0, 1, 2, 1], [0, 1, 2, -1], [1, 2, 0, 1], [1, 2, 0, -1], [2, 0, 1, 1], [2, 0, 1, -1]]) {
      const first = this.p.length / 3;
      const nu = L[a].length;
      const nv = L[b].length;
      for (let j = 0; j < nv; j++)
        for (let i = 0; i < nu; i++) {
          const p: V3 = [0, 0, 0];
          p[a] = L[a][i];
          p[b] = L[b][j];
          p[w] = sg * H[w];
          const q = p.map((v, k) => Math.min(H[k] - rr, Math.max(rr - H[k], v))) as V3;
          const n = norm(sub(p, q));
          this.vert(
            [cx + q[0] + n[0] * rr, cy + q[1] + n[1] * rr, cz + q[2] + n[2] * rr], n, col,
            uv.u0 + (uv.u1 - uv.u0) * (L[a][i] / (2 * H[a]) + 0.5), uv.v0 + (uv.v1 - uv.v0) * (L[b][j] / (2 * H[b]) + 0.5), o.emit ?? 0,
          );
        }
      for (let j = 0; j < nv - 1; j++)
        for (let i = 0; i < nu - 1; i++) {
          const k = first + j * nu + i;
          if (sg > 0) this.i.push(k, k + 1, k + nu + 1, k, k + nu + 1, k + nu);
          else this.i.push(k, k + nu + 1, k + 1, k, k + nu, k + nu + 1);
        }
    }
    return this;
  }

  /** Solid of revolution about the local Z axis; the profile runs from back to front. */
  lathe(profile: [number, number][], seg: number, col: RGB, emit = 0) {
    const nn = profile.slice(1).map((q, k) => {
      const dr = q[0] - profile[k][0];
      const dz = q[1] - profile[k][1];
      const l = Math.hypot(dr, dz) || 1;
      return [dz / l, -dr / l];
    });
    const soft = (a: number[], b: number[] | undefined) => {
      if (!b || a[0] * b[0] + a[1] * b[1] < 0.6) return a;
      const l = Math.hypot(a[0] + b[0], a[1] + b[1]);
      return [(a[0] + b[0]) / l, (a[1] + b[1]) / l];
    };
    for (let k = 0; k < nn.length; k++) {
      const first = this.p.length / 3;
      const ends: [[number, number], number[]][] = [[profile[k], soft(nn[k], nn[k - 1])], [profile[k + 1], soft(nn[k], nn[k + 1])]];
      for (const [q, n] of ends)
        for (let j = 0; j <= seg; j++) {
          const a = (j / seg) * Math.PI * 2;
          const c = Math.cos(a);
          const s = Math.sin(a);
          this.vert([q[0] * c, q[0] * s, q[1]], [n[0] * c, n[0] * s, n[1]], col, this.white[0], this.white[1], emit);
        }
      for (let j = 0; j < seg; j++) {
        const a = first + j;
        const b = a + seg + 1;
        this.i.push(a, a + 1, b, a + 1, b + 1, b);
      }
    }
    return this;
  }

  /** Rounded rectangular rim lying in the local XY plane. */
  frame(cx: number, cy: number, cz: number, w: number, h: number, t: number, d: number, r: number, col: RGB, emit = 0) {
    const hw = w / 2 - t / 2;
    const hh = h / 2 - t / 2;
    const path: number[][] = [];
    for (const [x, y, a0] of [[hw - r, hh - r, 0], [r - hw, hh - r, 90], [r - hw, r - hh, 180], [hw - r, r - hh, 270]])
      for (let k = 0; k <= 4; k++) {
        const a = ((a0 + (90 * k) / 4) * Math.PI) / 180;
        path.push([x + Math.cos(a) * r, y + Math.sin(a) * r, Math.cos(a), Math.sin(a)]);
      }
    const e = Math.min(t, d) * 0.3;
    const [T, D] = [t / 2, d / 2];
    const sec = [
      [T, e - D, 0.924, -0.383], [T, D - e, 0.924, 0.383], [T - e, D, 0.383, 0.924], [e - T, D, -0.383, 0.924],
      [-T, D - e, -0.924, 0.383], [-T, e - D, -0.924, -0.383], [e - T, -D, -0.383, -0.924], [T - e, -D, 0.383, -0.924],
    ];
    const first = this.p.length / 3;
    for (const [x, y, nx, ny] of path)
      for (const [o, z, no, nz] of sec) this.vert([cx + x + nx * o, cy + y + ny * o, cz + z], [nx * no, ny * no, nz], col, this.white[0], this.white[1], emit);
    const S = sec.length;
    for (let k = 0; k < path.length; k++)
      for (let j = 0; j < S; j++) {
        const a = first + k * S + j;
        const b = first + ((k + 1) % path.length) * S + j;
        const a1 = first + k * S + ((j + 1) % S);
        const b1 = first + ((k + 1) % path.length) * S + ((j + 1) % S);
        this.i.push(a, b, b1, a, b1, a1);
      }
    return this;
  }

  /** Square bar between two points. `up` hints the orientation of its height. */
  beam(a: V3, b: V3, w: number, h: number, col: RGB, up: V3 = [0, 1, 0], emit = 0) {
    const d = norm(sub(b, a));
    const s = norm(cross(d, up));
    const u = norm(cross(s, d));
    const c = (p: V3, i: number, j: number): V3 => [
      p[0] + (s[0] * i * w) / 2 + (u[0] * j * h) / 2,
      p[1] + (s[1] * i * w) / 2 + (u[1] * j * h) / 2,
      p[2] + (s[2] * i * w) / 2 + (u[2] * j * h) / 2,
    ];
    const o = { emit };
    this.quad(c(a, 1, -1), c(b, 1, -1), c(b, 1, 1), c(a, 1, 1), col, o);
    this.quad(c(b, -1, -1), c(a, -1, -1), c(a, -1, 1), c(b, -1, 1), col, o);
    this.quad(c(a, -1, 1), c(a, 1, 1), c(b, 1, 1), c(b, -1, 1), col, o);
    this.quad(c(a, 1, -1), c(a, -1, -1), c(b, -1, -1), c(b, 1, -1), col, o);
    this.quad(c(a, -1, -1), c(a, 1, -1), c(a, 1, 1), c(a, -1, 1), col, o);
    this.quad(c(b, 1, -1), c(b, -1, -1), c(b, -1, 1), c(b, 1, 1), col, o);
    return this;
  }

  /** Tube through a list of elliptical rings. `side` is the direction of rx. */
  loft(rings: Ring[], side: V3, seg: number, col: RGB, o: { emit?: number; uvs?: boolean; open?: boolean } = {}) {
    const e = o.emit ?? 0;
    const first = this.p.length / 3;
    const last = rings.length - 1;
    const acc: number[] = [0];
    for (let k = 1; k <= last; k++) {
      const d = sub(rings[k].p, rings[k - 1].p);
      acc.push(acc[k - 1] + Math.hypot(d[0], d[1], d[2]));
    }
    for (let k = 0; k <= last; k++) {
      const r = rings[k];
      const t = norm(sub(rings[Math.min(last, k + 1)].p, rings[Math.max(0, k - 1)].p));
      const nn = norm(cross(t, side));
      const s = norm(cross(nn, t));
      const c = r.c ?? col;
      for (let j = 0; j <= seg; j++) {
        const a = (j / seg) * Math.PI * 2;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const p: V3 = [
          r.p[0] + s[0] * ca * r.rx + nn[0] * sa * r.ry,
          r.p[1] + s[1] * ca * r.rx + nn[1] * sa * r.ry,
          r.p[2] + s[2] * ca * r.rx + nn[2] * sa * r.ry,
        ];
        const na = ca * r.ry;
        const nb = sa * r.rx;
        const n: V3 = [s[0] * na + nn[0] * nb, s[1] * na + nn[1] * nb, s[2] * na + nn[2] * nb];
        this.vert(p, n, c, o.uvs ? j / seg : this.white[0], o.uvs ? acc[k] / acc[last] : this.white[1], e);
      }
    }
    const row = seg + 1;
    for (let k = 0; k < last; k++) {
      for (let j = 0; j < seg; j++) {
        const a = first + k * row + j;
        this.i.push(a, a + row, a + 1, a + 1, a + row, a + row + 1);
      }
    }
    if (!o.open) {
      for (const k of [0, last]) {
        const r = rings[k];
        const other = rings[k === 0 ? 1 : last - 1];
        const n = norm(sub(r.p, other.p));
        const c = r.c ?? col;
        const mid = this.vert(r.p, n, c, o.uvs ? 0.5 : this.white[0], o.uvs ? acc[k] / acc[last] : this.white[1], e);
        for (let j = 0; j < seg; j++) this.i.push(mid, first + k * row + j, first + k * row + j + 1);
      }
    }
    return this;
  }

  cyl(a: V3, b: V3, r0: number, r1: number, seg: number, col: RGB, o: { emit?: number } = {}) {
    const d = sub(b, a);
    const side: V3 = Math.abs(d[0]) > Math.abs(d[1]) + Math.abs(d[2]) ? [0, 1, 0] : [1, 0, 0];
    return this.loft([{ p: a, rx: r0, ry: r0 }, { p: b, rx: r1, ry: r1 }], side, seg, col, o);
  }

  ball(cx: number, cy: number, cz: number, rx: number, ry: number, rz: number, seg: number, col: RGB, emit = 0) {
    const first = this.p.length / 3;
    const rows = Math.max(3, Math.round(seg * 0.6));
    for (let k = 0; k <= rows; k++) {
      const f = (k / rows) * Math.PI;
      const y = Math.cos(f);
      const q = Math.sin(f);
      for (let j = 0; j <= seg; j++) {
        const a = (j / seg) * Math.PI * 2;
        const x = Math.cos(a) * q;
        const z = Math.sin(a) * q;
        this.vert([cx + x * rx, cy + y * ry, cz + z * rz], [x / rx, y / ry, z / rz], col, this.white[0], this.white[1], emit);
      }
    }
    const row = seg + 1;
    for (let k = 0; k < rows; k++)
      for (let j = 0; j < seg; j++) {
        const a = first + k * row + j;
        this.i.push(a, a + 1, a + row, a + 1, a + row + 1, a + row);
      }
    return this;
  }

  /** `surf` adds the cabin material channel. */
  build(surf = false): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.t, 2));
    g.setAttribute('emit', new THREE.Float32BufferAttribute(this.e, 1));
    if (surf) g.setAttribute('surf', new THREE.Float32BufferAttribute(this.s, 4));
    g.setIndex(this.i);
    return g;
  }
}
