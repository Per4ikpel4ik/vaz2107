import * as THREE from 'three';
import type { V3 } from './builder';

/** Signed distance to a solid: negative inside. */
export type Field = (x: number, y: number, z: number) => number;

/** Union with a fillet of roughly k metres. */
export const smin = (a: number, b: number, k: number) => {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return (a < b ? a : b) - h * h * k * 0.25;
};

/** Intersection (or a cut, with one side negated) with a rounded edge. */
export const smax = (a: number, b: number, k: number) => -smin(-a, -b, k);

/** Rounded box around the origin, half sizes given. */
export function rbox(x: number, y: number, z: number, hx: number, hy: number, hz: number, r: number) {
  const qx = Math.abs(x) - hx + r;
  const qy = Math.abs(y) - hy + r;
  const qz = Math.abs(z) - hz + r;
  const ox = qx > 0 ? qx : 0;
  const oy = qy > 0 ? qy : 0;
  const oz = qz > 0 ? qz : 0;
  const m = qx > qy ? (qx > qz ? qx : qz) : qy > qz ? qy : qz;
  return Math.sqrt(ox * ox + oy * oy + oz * oz) + (m < 0 ? m : 0) - r;
}

/** Flat tapered bar in the XY plane between two points: half widths w0..w1, half thickness h. */
export function bar(
  x: number, y: number, z: number,
  ax: number, ay: number, az: number, bx: number, by: number, bz: number,
  w0: number, w1: number, h: number, r: number,
) {
  const dx = bx - ax;
  const dy = by - ay;
  const l2 = dx * dx + dy * dy;
  let f = ((x - ax) * dx + (y - ay) * dy) / l2;
  const over = f < 0 ? -f : f > 1 ? f - 1 : 0;
  f = f < 0 ? 0 : f > 1 ? 1 : f;
  const l = Math.sqrt(l2);
  const side = Math.abs(((x - ax) * dy - (y - ay) * dx) / l) - (w0 + (w1 - w0) * f) + r;
  const up = Math.abs(z - (az + (bz - az) * f)) - h + r;
  const o = over * l;
  const s = side > 0 ? side : 0;
  const u = up > 0 ? up : 0;
  const m = side > up ? side : up;
  return Math.sqrt(s * s + u * u + o * o) + (m < 0 ? m : 0) - r;
}

/** Distance to a closed polygon in 2D, negative inside. */
export function polygon(px: number, py: number, pts: [number, number][]) {
  let d = 1e9;
  let sign = 1;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [ax, ay] = pts[i];
    const [bx, by] = pts[j];
    const ex = bx - ax;
    const ey = by - ay;
    const wx = px - ax;
    const wy = py - ay;
    const t = Math.min(1, Math.max(0, (wx * ex + wy * ey) / (ex * ex + ey * ey)));
    const qx = wx - ex * t;
    const qy = wy - ey * t;
    d = Math.min(d, qx * qx + qy * qy);
    const a = py >= ay;
    const b = py < by;
    const c = ex * wy > ey * wx;
    if ((a && b && c) || (!a && !b && !c)) sign = -sign;
  }
  return sign * Math.sqrt(d);
}

/** Writes linear r, g, b, roughness, metalness and grain depth for a surface point. */
export type Paint = (x: number, y: number, z: number, nx: number, ny: number, nz: number, out: number[]) => void;

/**
 * Turns a field into a smooth mesh (surface nets). Vertices are pulled exactly
 * onto the surface and take their normals from the field, so even a coarse grid
 * shades like a moulded part. Occlusion is read from the field as well.
 */
export function mesh(f: Field, lo: V3, hi: V3, cell: number, paint: Paint, ao = 1): THREE.BufferGeometry {
  const nx = Math.ceil((hi[0] - lo[0]) / cell) + 1;
  const ny = Math.ceil((hi[1] - lo[1]) / cell) + 1;
  const nz = Math.ceil((hi[2] - lo[2]) / cell) + 1;
  const v = new Float32Array(nx * ny * nz);
  for (let k = 0; k < nz; k++)
    for (let j = 0; j < ny; j++) {
      const row = (k * ny + j) * nx;
      const y = lo[1] + j * cell;
      const z = lo[2] + k * cell;
      let i = 0;
      while (i < nx) {
        const d = f(lo[0] + i * cell, y, z);
        v[row + i++] = d;
        // Far from the surface only the sign matters, so jump ahead.
        let skip = Math.floor((Math.abs(d) * 0.8) / cell) - 1;
        const fill = d > 0 ? cell * 1.6 : -cell * 1.6;
        while (skip-- > 0 && i < nx) v[row + i++] = fill;
      }
    }

  const id = new Int32Array(nx * ny * nz).fill(-1);
  const P: number[] = [];
  const step = [1, nx, nx * ny];
  const corner = [0, 1, nx, nx + 1, nx * ny, nx * ny + 1, nx * ny + nx, nx * ny + nx + 1];
  const EDGE = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let k = 0; k < nz - 1; k++)
    for (let j = 0; j < ny - 1; j++)
      for (let i = 0; i < nx - 1; i++) {
        const o = (k * ny + j) * nx + i;
        let neg = 0;
        for (const c of corner) if (v[o + c] < 0) neg++;
        if (neg === 0 || neg === 8) continue;
        let sx = 0;
        let sy = 0;
        let sz = 0;
        let n = 0;
        for (const [a, b] of EDGE) {
          const va = v[o + corner[a]];
          const vb = v[o + corner[b]];
          if (va < 0 === vb < 0) continue;
          const t = va / (va - vb);
          sx += (a & 1) + ((b & 1) - (a & 1)) * t;
          sy += ((a >> 1) & 1) + (((b >> 1) & 1) - ((a >> 1) & 1)) * t;
          sz += (a >> 2) + ((b >> 2) - (a >> 2)) * t;
          n++;
        }
        id[o] = P.length / 3;
        P.push(lo[0] + (i + sx / n) * cell, lo[1] + (j + sy / n) * cell, lo[2] + (k + sz / n) * cell);
      }

  const I: number[] = [];
  for (let k = 0; k < nz - 1; k++)
    for (let j = 0; j < ny - 1; j++)
      for (let i = 0; i < nx - 1; i++) {
        const o = (k * ny + j) * nx + i;
        const inside = v[o] < 0;
        const at = [i, j, k];
        for (let a = 0; a < 3; a++) {
          if (v[o + step[a]] < 0 === inside) continue;
          const b = (a + 1) % 3;
          const c = (a + 2) % 3;
          if (at[b] === 0 || at[c] === 0) continue;
          const q0 = id[o];
          const q1 = id[o - step[b]];
          const q2 = id[o - step[b] - step[c]];
          const q3 = id[o - step[c]];
          if (q0 < 0 || q1 < 0 || q2 < 0 || q3 < 0) continue;
          if (inside) I.push(q0, q1, q2, q0, q2, q3);
          else I.push(q0, q2, q1, q0, q3, q2);
        }
      }

  const n = P.length / 3;
  const N = new Float32Array(n * 3);
  const C = new Float32Array(n * 3);
  const S = new Float32Array(n * 4);
  const h = cell * 0.35;
  const out = [0, 0, 0, 0, 0, 0];
  for (let q = 0; q < n; q++) {
    let x = P[q * 3];
    let y = P[q * 3 + 1];
    let z = P[q * 3 + 2];
    let gx = 0;
    let gy = 1;
    let gz = 0;
    for (let it = 0; it < 2; it++) {
      const a = f(x + h, y - h, z - h);
      const b = f(x - h, y - h, z + h);
      const c = f(x - h, y + h, z - h);
      const d = f(x + h, y + h, z + h);
      gx = a - b - c + d;
      gy = -a - b + c + d;
      gz = -a + b - c + d;
      const l = Math.sqrt(gx * gx + gy * gy + gz * gz) || 1;
      gx /= l;
      gy /= l;
      gz /= l;
      if (it === 0) {
        const e = Math.max(-cell, Math.min(cell, f(x, y, z)));
        x -= gx * e;
        y -= gy * e;
        z -= gz * e;
      }
    }
    P[q * 3] = x;
    P[q * 3 + 1] = y;
    P[q * 3 + 2] = z;
    N[q * 3] = gx;
    N[q * 3 + 1] = gy;
    N[q * 3 + 2] = gz;
    let occ = 0;
    if (ao > 0)
      for (const s of [0.012, 0.03, 0.065, 0.12]) occ += Math.max(0, s - f(x + gx * s, y + gy * s, z + gz * s)) / s;
    paint(x, y, z, gx, gy, gz, out);
    C[q * 3] = out[0];
    C[q * 3 + 1] = out[1];
    C[q * 3 + 2] = out[2];
    S[q * 4] = out[3];
    S[q * 4 + 1] = out[4];
    S[q * 4 + 2] = out[5];
    S[q * 4 + 3] = Math.max(0.04, 1 - occ * 0.3 * ao);
  }

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(N, 3));
  g.setAttribute('color', new THREE.BufferAttribute(C, 3));
  g.setAttribute('surf', new THREE.BufferAttribute(S, 4));
  g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2).fill(0.5), 2));
  g.setAttribute('emit', new THREE.BufferAttribute(new Float32Array(n), 1));
  g.setIndex(I);
  return g;
}
