import * as THREE from 'three';
import { PHOTO } from './assets';
import { Builder, rgb } from './builder';
import type { Car } from './car';
import { levelSpec, type RGB } from './config';
import { clamp, damp, lerp, makeRng, type Rng } from './math';
import type { Glows } from './particles';
import type { Road } from './road';
import { mesh, polygon, smax } from './sdf';
import { CASTER } from './world';

type Kind = 'sedan' | 'van' | 'truck' | 'moose';

interface Actor {
  kind: Kind;
  mesh: THREE.Mesh;
  live: boolean;
  s: number;
  t: number;
  /** Speed along the road, negative towards us. */
  v: number;
  vt: number;
  /** Extra yaw after a knock. */
  yaw: number;
  spin: number;
  hit: boolean;
  /** Seconds since the knock; wrecks stop being solid soon after it. */
  age: number;
  passed: boolean;
  /** Moose: honked at and leaving. */
  scared: boolean;
  x: number;
  y: number;
  z: number;
}

export type TrafficEvent =
  | { type: 'crash'; power: number; kind: Kind }
  | { type: 'near' }
  | { type: 'scared' };

const SNOW = rgb(0xe2e8f0);
const RUBBER = rgb(0x17171a);
const CHROME = rgb(0x9aa0a8);
const GLASS = rgb(0x1a2028);
/** Filaments, far brighter than anything they light. */
const LAMP: RGB = [26, 21, 13];
const RED: RGB = [2.6, 0.12, 0.05];

/** Outline of the photographed car, metres. Side view: z runs towards the boot. */
const Z = (px: number) => 2.06 - ((px - 1066) / 846) * 4.12;
const Y = (py: number) => ((726 - py) / 292) * 1.42;
const PROFILE = ([
  [1070, 640], [1070, 612], [1080, 606], [1077, 565], [1084, 550], [1102, 541], [1222, 525], [1262, 482], [1290, 453], [1312, 443], [1370, 438],
  [1470, 436], [1550, 439], [1588, 447], [1625, 480], [1672, 519], [1700, 529], [1800, 537], [1868, 549], [1890, 558], [1897, 572], [1897, 612],
  [1910, 622], [1910, 645], [1893, 652], [1880, 664], [1700, 678], [1360, 678], [1150, 664], [1100, 655],
] as [number, number][]).map(([x, y]) => [Z(x), Y(y)] as [number, number]);
const FRONT: [number, number][] = (() => {
  const h: [number, number][] = [
    [0.38, 1.42], [0.47, 1.39], [0.535, 1.3], [0.63, 0.98], [0.7, 0.9], [0.775, 0.8], [0.805, 0.66], [0.81, 0.5], [0.8, 0.4], [0.74, 0.32], [0.6, 0.28],
  ];
  return [...h, ...[...h].reverse().map(([x, y]) => [-x, y] as [number, number])];
})();

/**
 * A saloon carved out of its own side and front silhouettes, then dressed in
 * the same photographs. Triangles take the view that faces them best.
 */
function saloon(tint: RGB, lit = true): THREE.BufferGeometry {
  const wheels = [Z(1265), Z(1789)];
  const g = mesh(
    (x, y, z) => {
      let d = smax(polygon(z, y, PROFILE), polygon(x, y, FRONT), 0.09);
      for (const c of wheels) {
        const r = Math.hypot(z - c, y - 0.29) - 0.29;
        const w = Math.abs(Math.abs(x) - 0.67) - 0.1;
        d = Math.min(d, Math.max(r, w));
      }
      return d;
    },
    [-0.95, -0.08, -2.2], [0.95, 1.52, 2.2], 0.055, () => undefined, 0,
  ).toNonIndexed();
  const p = g.getAttribute('position');
  const n = g.getAttribute('normal');
  const uv = g.getAttribute('uv') as THREE.BufferAttribute;
  const c = g.getAttribute('color') as THREE.BufferAttribute;
  const { side, front, rear } = PHOTO.car;
  for (let i = 0; i < p.count; i += 3) {
    const nz = (n.getZ(i) + n.getZ(i + 1) + n.getZ(i + 2)) / 3;
    const ny = (n.getY(i) + n.getY(i + 1) + n.getY(i + 2)) / 3;
    const y = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3;
    const nx = Math.abs(n.getX(i) + n.getX(i + 1) + n.getX(i + 2)) / 3;
    const lid = ny > 0.72 && y > 0.7;
    const end = !lid && Math.abs(nz) > nx * 1.15 + Math.max(0, -ny);
    const view = end ? (nz < 0 ? front : rear) : side;
    for (let k = i; k < i + 3; k++) {
      const x = p.getX(k);
      const v = clamp(p.getY(k) / 1.42, 0.004, 0.996);
      if (lid) {
        uv.setXY(k, PHOTO.white[0], PHOTO.white[1]);
        const snowy = lit ? (ny > 0.93 ? 1 : 0.25) : ny > 0.8 ? 1 : 0.7;
        c.setXYZ(k, lerp(0.42 * tint[0], SNOW[0], snowy), lerp(0.37 * tint[1], SNOW[1], snowy), lerp(0.27 * tint[2], SNOW[2], snowy));
        continue;
      }
      const u = end ? (nz < 0 ? 0.5 - x / 1.69 : 0.5 + x / 1.625) : (2.06 - p.getZ(k)) / 4.12;
      const q = clamp(u, 0.004, 0.996);
      uv.setXY(k, lerp(view.u0, view.u1, q), lerp(view.v0, view.v1, v));
      c.setXYZ(k, tint[0], tint[1], tint[2]);
    }
  }
  g.deleteAttribute('surf');

  const b = new Builder(PHOTO.white);
  for (const m of [-1, 1]) {
    for (const [x, r] of [[0.665, 0.074], [0.482, 0.074]]) {
      b.at(m * x, 0.63, -2.0, Math.PI);
      b.lathe([[r, -0.02], [r, 0.02], [0, 0.034]], 14, lit ? LAMP : [0.2, 0.2, 0.2], lit ? 1 : 0);
    }
    b.home().rbox(m * 0.7, 0.67, 2.03, 0.1, 0.27, 0.05, 0.015, lit ? RED : [0.12, 0.01, 0.01], { emit: lit ? 1 : 0 });
  }
  const l = b.build().toNonIndexed();
  const out = new THREE.BufferGeometry();
  for (const k of ['position', 'normal', 'color', 'uv', 'emit']) {
    const A = g.getAttribute(k) as THREE.BufferAttribute;
    const B = l.getAttribute(k) as THREE.BufferAttribute;
    const d = new Float32Array(A.array.length + B.array.length);
    d.set(A.array as Float32Array);
    d.set(B.array as Float32Array, A.array.length);
    out.setAttribute(k, new THREE.BufferAttribute(d, A.itemSize));
  }
  return out;
}

/** Every vehicle looks down -Z. */
function van(b: Builder) {
  const c = rgb(0x6b7a60);
  b.rbox(0, 1.02, 0.05, 1.86, 1.05, 4.2, 0.16, c, { seg: 3 });
  b.rbox(0, 1.55, 0.1, 1.72, 0.85, 4.0, 0.2, c, { seg: 3 });
  b.rbox(0, 1.98, 0.1, 1.52, 0.12, 3.7, 0.055, SNOW);
  for (const m of [-1, 1]) {
    b.rbox(m * 0.41, 1.53, -1.91, 0.7, 0.44, 0.02, 0.008, GLASS);
    b.rbox(m * 0.41, 1.53, 2.1, 0.6, 0.4, 0.02, 0.008, GLASS);
    for (const z of [-1.2, -0.2, 0.8]) b.rbox(m * 0.862, 1.52, z, 0.02, 0.4, 0.72, 0.008, GLASS);
    b.at(m * 0.62, 0.92, -2.05, Math.PI).lathe([[0.115, -0.03], [0.115, 0.012], [0.095, 0.02]], 14, CHROME);
    b.lathe([[0.094, 0.004], [0.094, 0.014], [0, 0.03]], 14, LAMP, 1);
    b.home().rbox(m * 0.8, 0.92, 2.15, 0.1, 0.24, 0.04, 0.012, RED, { emit: 1 });
    for (const z of [-1.3, 1.25]) b.cyl([m * 0.7, 0.36, z], [m * 0.94, 0.36, z], 0.37, 0.36, 18, RUBBER);
  }
  b.rbox(0, 0.52, -2.12, 1.75, 0.14, 0.1, 0.03, rgb(0x24272b));
  b.rbox(0, 0.52, 2.16, 1.7, 0.12, 0.08, 0.03, rgb(0x24272b));
}

function truck(b: Builder) {
  const c = rgb(0x3f6c96);
  b.rbox(0, 1.12, -2.45, 1.5, 0.78, 1.55, 0.13, c, { seg: 3 });
  b.rbox(0, 1.52, -2.4, 1.34, 0.07, 1.3, 0.03, SNOW);
  b.rbox(0, 1.02, -3.22, 1.2, 0.56, 0.05, 0.02, rgb(0x15171a));
  for (let i = -5; i <= 5; i++) b.rbox(i * 0.1, 1.02, -3.25, 0.028, 0.5, 0.03, 0.01, rgb(0xb9bdc4));
  b.rbox(0, 0.6, -3.28, 2.25, 0.2, 0.14, 0.04, rgb(0xb9bdc4));
  b.rbox(0, 1.62, -1.1, 2.08, 1.5, 1.32, 0.13, c, { seg: 3 });
  b.rbox(0, 2.4, -1.1, 1.85, 0.12, 1.15, 0.05, SNOW);
  b.rbox(0, 1.96, -1.765, 1.76, 0.54, 0.02, 0.008, GLASS);
  b.box(0, 1.3, 1.6, 2.35, 0.82, 3.9, rgb(0x5e4f3c));
  for (let i = 0; i < 7; i++) for (const m of [-1, 1]) b.box(m * 1.185, 1.3, -0.2 + i * 0.6, 0.03, 0.82, 0.07, rgb(0x3c342a));
  b.rbox(0, 1.8, 1.6, 2.24, 0.36, 3.8, 0.16, SNOW, { seg: 3 });
  for (const m of [-1, 1]) {
    b.at(m * 0.9, 0.98, -3.22, Math.PI).lathe([[0.14, -0.1], [0.14, 0.02], [0.112, 0.03]], 14, c);
    b.lathe([[0.11, 0.01], [0.11, 0.022], [0, 0.04]], 14, LAMP, 1);
    b.home().rbox(m * 0.95, 0.82, 3.57, 0.2, 0.15, 0.04, 0.012, RED, { emit: 1 });
    b.rbox(m * 1.0, 0.72, -2.3, 0.36, 0.09, 1.3, 0.03, c);
    for (const z of [-2.3, 1.4, 2.5]) b.cyl([m * 0.82, 0.5, z], [m * 1.14, 0.5, z], 0.5, 0.49, 20, RUBBER);
  }
}

/** A photograph on a card; it always turns to the driver. */
function moose(): THREE.BufferGeometry {
  const b = new Builder(PHOTO.white);
  const h = 2.42;
  const w = h * PHOTO.moose.aspect;
  b.quad([-w / 2, -0.04, 0], [w / 2, -0.04, 0], [w / 2, h, 0], [-w / 2, h, 0], [0.85, 0.85, 0.85], { uv: PHOTO.moose });
  const x = (0.1216 - 0.5) * w;
  const y = 0.7115 * h;
  b.quad([x - 0.016, y - 0.013, 0.01], [x + 0.016, y - 0.013, 0.01], [x + 0.016, y + 0.013, 0.01], [x - 0.016, y + 0.013, 0.01], [1, 0.72, 0.3], { emit: -30 });
  return b.build();
}

const BODY: Record<Kind, { r: number; at: number[] }> = {
  sedan: { r: 0.86, at: [-1.15, 0, 1.15] },
  van: { r: 0.98, at: [-1.15, 0, 1.15] },
  truck: { r: 1.18, at: [-2.2, 0, 2.2] },
  moose: { r: 0.62, at: [-0.6, 0.3] },
};

export class Traffic {
  readonly group = new THREE.Group();
  private readonly pool: Actor[] = [];
  /** A saloon left for the night, lamps off, under a day's snow. */
  readonly parked = saloon([0.55, 0.57, 0.62], false);
  private rng: Rng = makeRng(1);
  private nextCar = 0;
  private nextMoose = 0;

  /** `photo` and `lacquer` draw from the photo atlas, `paint` from the plain one. */
  constructor(photo: THREE.Material, lacquer: THREE.Material, paint: THREE.Material, white: [number, number]) {
    const make = (kind: Kind, geo: THREE.BufferGeometry, mat: THREE.Material) => {
      const m = new THREE.Mesh(geo, mat);
      m.visible = false;
      m.layers.enable(CASTER);
      this.group.add(m);
      this.pool.push({
        kind, mesh: m, live: false, s: 0, t: 0, v: 0, vt: 0, yaw: 0, spin: 0, hit: false, age: 0, passed: false, scared: false, x: 0, y: 0, z: 0,
      });
    };
    const built = (f: (b: Builder) => void) => {
      const b = new Builder(white);
      f(b);
      return b.build();
    };
    for (const c of [[1, 1, 1], [0.42, 0.13, 0.11], [0.3, 0.42, 0.55], [0.86, 0.95, 1.05]] as RGB[]) make('sedan', saloon(c), lacquer);
    const v = built(van);
    make('van', v, paint);
    make('van', v, paint);
    make('truck', built(truck), paint);
    const deer = moose();
    for (let i = 0; i < 3; i++) make('moose', deer, photo);
  }

  reset(seed: number, s: number) {
    this.rng = makeRng(seed + 99);
    for (const a of this.pool) {
      a.live = false;
      a.mesh.visible = false;
    }
    this.nextCar = s + 160;
    this.nextMoose = s + 190;
  }

  /** True when something is close enough ahead to be worth honking at. */
  ahead(car: Car, kind: Kind, range: number) {
    return this.pool.some((a) => a.live && a.kind === kind && !a.scared && !a.hit && a.s > car.s && a.s - car.s < range);
  }

  private free(match: (k: Kind) => boolean) {
    const f = this.pool.filter((a) => !a.live && match(a.kind));
    return f.length ? f[Math.floor(this.rng() * f.length)] : null;
  }

  update(dt: number, car: Car, road: Road, honk: boolean, far: number, emit: (e: TrafficEvent) => void) {
    const front = car.s + Math.min(300, far + 10);
    while (this.nextCar < front) {
      const spec = levelSpec(road.at(this.nextCar).lvl);
      if (spec.traffic <= 0) {
        this.nextCar += 60;
        continue;
      }
      const a = this.free((k) => k !== 'moose');
      if (a) {
        const p = road.at(this.nextCar);
        const same = this.rng() < 0.22;
        a.live = true;
        a.s = this.nextCar;
        a.t = same ? p.w * 0.46 : -p.w * 0.48;
        a.v = same ? 6.5 + this.rng() * 2 : -(9.5 + this.rng() * 4.5);
        a.vt = a.yaw = a.spin = 0;
        a.hit = a.passed = a.scared = false;
      }
      this.nextCar += (1000 / spec.traffic) * lerp(0.55, 1.35, this.rng());
    }
    while (this.nextMoose < front) {
      const spec = levelSpec(road.at(this.nextMoose).lvl);
      if (spec.moose <= 0) {
        this.nextMoose += 60;
        continue;
      }
      const a = this.free((k) => k === 'moose');
      if (a) {
        const p = road.at(this.nextMoose);
        const side = this.rng() < 0.5 ? -1 : 1;
        a.live = true;
        a.s = this.nextMoose;
        a.t = side * p.w * (0.2 + this.rng() * 0.75);
        a.v = 0;
        a.vt = -side * 0.55;
        a.yaw = a.spin = 0;
        a.hit = a.passed = a.scared = false;
      }
      this.nextMoose += (1000 / spec.moose) * lerp(0.6, 1.3, this.rng());
    }

    for (const a of this.pool) {
      if (!a.live) continue;
      if (a.s < car.s - 55 || a.s > car.s + 420 || a.s < road.firstS + 4 || a.s > road.lastS - 6) {
        a.live = false;
        a.mesh.visible = false;
        continue;
      }
      const w = road.at(a.s).w;
      if (a.kind === 'moose') {
        if (honk && !a.scared && !a.hit && a.s - car.s < 75 && a.s > car.s - 4) {
          a.scared = true;
          a.vt = (a.t >= 0 ? 1 : -1) * 5.5;
          emit({ type: 'scared' });
        }
        if (!a.scared && !a.hit && Math.abs(a.t) > w * 0.8) a.vt = -Math.sign(a.t) * 0.55;
      } else if (!a.hit) {
        // Same-lane traffic yields to a car sitting right on its nose.
        const gap = a.s - car.s;
        const lane = a.v < 0 ? -w * 0.5 : w * 0.47;
        const shy = gap > 0 && gap < 45 && Math.abs(car.t - a.t) < 2 ? Math.sign(lane) * 0.5 : 0;
        a.t = damp(a.t, lane + shy, 1.2, dt);
      }
      a.s += a.v * dt;
      a.t += a.vt * dt;
      a.yaw += a.spin * dt;
      if (a.hit) {
        a.age += dt;
        a.v = damp(a.v, 0, 1.6, dt);
        a.vt = damp(a.vt, Math.sign(a.t || 1) * (Math.abs(a.t) < w + 1.4 ? 3.2 : 0), 2, dt);
        a.spin = damp(a.spin, 0, 1.8, dt);
      }

      const p = road.point(a.s, a.t);
      const over = Math.abs(a.t) - w;
      const hop = a.kind === 'moose' && a.scared ? Math.abs(Math.sin(a.t * 2.2)) * 0.35 : 0;
      a.x = p.x;
      a.z = p.z;
      a.y = p.y + clamp(over * 0.45, 0, 0.6) + hop;
      let yaw = p.h + a.yaw;
      if (a.kind === 'moose') yaw += a.vt > 0 ? -Math.PI / 2 : Math.PI / 2;
      else if (a.v < 0 || a.hit) yaw += Math.PI;
      const slope = (road.at(a.s + 1.5).y - road.at(a.s - 1.5).y) / 3;
      a.mesh.position.set(a.x, a.y, a.z);
      if (a.kind === 'moose') {
        // The card looks at the driver, mirrored to whichever way the animal walks, and rocks as it steps.
        const face = Math.atan2(car.x - a.x, car.z - a.z);
        const step = a.t * (a.scared ? 2.2 : 3.1);
        a.mesh.rotation.set(0, face, Math.sin(step) * (a.scared ? 0.07 : 0.022) + (a.hit ? Math.min(1.3, a.age * 2.6) : 0), 'YXZ');
        a.mesh.scale.x = a.vt > 0 ? -1 : 1;
      } else a.mesh.rotation.set(Math.atan(slope) * (a.v < 0 ? -1 : 1), yaw, 0, 'YXZ');
      a.mesh.visible = true;

      this.collide(a, yaw, car, road, emit);

      if (!a.passed && a.s < car.s - 1.5) {
        a.passed = true;
        if (!a.hit && a.kind !== 'moose' && a.v < 0 && Math.abs(a.t - car.t) < 2.7 && car.speed > 9) emit({ type: 'near' });
      }
    }
  }

  /** Makes room around a car that has just been put back on the road. */
  clear(s: number) {
    for (const a of this.pool)
      if (a.live && Math.abs(a.s - s) < 16) {
        a.live = false;
        a.mesh.visible = false;
      }
  }

  private collide(a: Actor, yaw: number, car: Car, road: Road, emit: (e: TrafficEvent) => void) {
    if (Math.abs(a.s - car.s) > 8 || (a.hit && a.age > 1)) return;
    const body = BODY[a.kind];
    const fx = -Math.sin(yaw);
    const fz = -Math.cos(yaw);
    const cx = -Math.sin(car.h);
    const cz = -Math.cos(car.h);
    for (const q of body.at)
      for (const k of [1.2, 0, -1.2]) {
        const dx = car.x + cx * k - (a.x - fx * q);
        const dz = car.z + cz * k - (a.z - fz * q);
        const d = Math.hypot(dx, dz) || 0.01;
        const min = body.r + 0.84;
        if (d >= min) continue;
        const nx = dx / d;
        const nz = dz / d;
        car.x += nx * (min - d);
        car.z += nz * (min - d);
        const p = road.at(a.s);
        const ax = -Math.sin(p.h) * a.v;
        const az = -Math.cos(p.h) * a.v;
        const vn = (car.vx - ax) * nx + (car.vz - az) * nz;
        if (vn >= 0) continue;
        if (a.hit || vn > -0.4) {
          // Leaning on something that is already there: no bounce, just no way through.
          car.vx -= nx * vn;
          car.vz -= nz * vn;
          continue;
        }
        const heavy = a.kind === 'truck' ? 0.95 : a.kind === 'moose' ? 0.42 : 0.6;
        car.vx -= nx * vn * heavy * 1.15;
        car.vz -= nz * vn * heavy * 1.15;
        const lever = cz * nx - cx * nz;
        car.r += clamp(lever * k * -vn * 0.16, -2.2, 2.2);
        a.hit = true;
        a.age = 0;
        a.v *= a.kind === 'truck' ? 0.6 : 0.2;
        const side = Math.cos(p.h) * -nx - Math.sin(p.h) * -nz;
        a.vt = clamp(side * -vn * 0.45, -6, 6);
        a.spin = clamp(side * -vn * 0.12 * (k >= 0 ? 1 : -1), -2.5, 2.5) * (a.kind === 'truck' ? 0.3 : 1);
        emit({ type: 'crash', power: -vn, kind: a.kind });
      }
  }

  /** Bulbs worth a halo, and up to `n` beams: position, colour, reach, direction, cone. */
  lights(car: Car, glows: Glows, n: number, put: (p: number[], col: RGB, rad: number, dir: number[], cone: number) => void) {
    const on = this.pool.filter((a) => a.live && a.kind !== 'moose').sort((a, b) => Math.abs(a.s - car.s) - Math.abs(b.s - car.s));
    for (const a of on) {
      const y = a.mesh.rotation.y;
      const fx = -Math.sin(y);
      const fz = -Math.cos(y);
      const nose = a.kind === 'truck' ? 3.3 : 2.1;
      const wide = a.kind === 'truck' ? 0.9 : 0.62;
      const high = a.kind === 'truck' ? 0.98 : a.kind === 'van' ? 0.92 : 0.63;
      const facing = a.v < 0 || a.hit;
      const e = facing ? nose : -nose;
      for (const m of [-1, 1]) {
        const x = a.x + fx * e + fz * m * wide;
        const z = a.z + fz * e - fx * m * wide;
        if (facing) glows.add(x, a.y + high, z, 0.14, 14, 11.5, 7.6);
        else glows.add(x, a.y + high, z, 0.1, 1.6, 0.07, 0.03);
      }
      if (n-- > 0) put([a.x + fx * nose, a.y + high, a.z + fz * nose], [105, 88, 60], 75, [fx, -0.035, fz], 0.86);
    }
  }
}
