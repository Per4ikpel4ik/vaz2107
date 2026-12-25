import * as THREE from 'three';
import { rgb } from './builder';
import { DEG, clamp, damp, lerp, noise2, wrapPi } from './math';

/** The photograph of the grip, in metres around the centre of the rim it holds. */
const PIC = { x0: -0.0709, x1: 0.0818, y0: -0.0961, y1: 0.0489 };
/** Direction of the rim in the picture, and where the forearm leaves the wrist. */
const TUBE = 23.8 * DEG;
const WRIST = new THREE.Vector2(-0.0146, -0.0598);
const FOREARM = Math.atan2(-0.673, -0.739);

/** A gently domed card: enough parallax to sit round the rim. */
function grip(): THREE.BufferGeometry {
  const N = 10;
  const p: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  for (let j = 0; j <= N; j++)
    for (let i = 0; i <= N; i++) {
      const x = lerp(PIC.x0, PIC.x1, i / N);
      const y = lerp(PIC.y0, PIC.y1, j / N);
      p.push(x, y, 0.016 * Math.max(0, 1 - (x * x + y * y) / 0.0075));
      uv.push(i / N, j / N);
    }
  for (let j = 0; j < N; j++)
    for (let i = 0; i < N; i++) {
      const a = j * (N + 1) + i;
      idx.push(a, a + 1, a + N + 2, a, a + N + 2, a + N + 1);
    }
  const n = p.length / 3;
  const g = new THREE.BufferGeometry();
  const fill = (v: number[]) => Float32Array.from({ length: n * v.length }, (_, i) => v[i % v.length]);
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('normal', new THREE.BufferAttribute(fill([0, 0, 1]), 3));
  g.setAttribute('color', new THREE.BufferAttribute(fill([1.3, 1.22, 1.16]), 3));
  g.setAttribute('emit', new THREE.BufferAttribute(fill([0]), 1));
  g.setAttribute('surf', new THREE.BufferAttribute(fill([0.46, 0, 0, 0.92]), 4));
  g.setIndex(idx);
  return g;
}

/** Leather jacket sleeve from the wrist (z = 0) to the elbow (z = 1), creased where it bends. */
function sleeve(seed: number): THREE.BufferGeometry {
  const L = 0.52;
  const rows = 84;
  const seg = 40;
  const radius = (z: number, a: number) => {
    const m = z * L;
    if (m < 0.03) return 0.0345 + Math.sin(a * 34) * 0.0009;
    const jacket = lerp(0.0425, 0.066, Math.pow(z, 0.75));
    const hem = m < 0.044 ? Math.sqrt(clamp((m - 0.03) / 0.014, 0, 1)) : 1;
    const twist = noise2(z * 5, Math.cos(a) * 1.2 + 4, seed) * 5;
    const fold = Math.sin(z * 62 + Math.sin(a + 0.6) * 2.4 + twist) * 0.5 + Math.sin(z * 33 - Math.cos(a) * 1.7 + twist * 0.6) * 0.5;
    const soft = noise2(z * 13, Math.cos(a) * 2 + 7, seed + 1) + noise2(z * 13, Math.sin(a) * 2 + 9, seed + 2) - 1;
    const stitch = m > 0.046 && m < 0.0495 ? -0.0012 : 0;
    return lerp(0.036, jacket + (fold * 0.0032 + soft * 0.0055) * (0.45 + z * 0.8) + stitch, hem);
  };
  const p: number[] = [];
  const n: number[] = [];
  const c: number[] = [];
  const s: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  const hide = rgb(0x3b2d23);
  const knit = rgb(0x222226);
  for (let i = 0; i <= rows; i++) {
    const z = Math.pow(i / rows, 1.25);
    for (let j = 0; j <= seg; j++) {
      const a = (j / seg) * Math.PI * 2;
      const r = radius(z, a);
      const dz = (radius(z + 0.004, a) - radius(z - 0.004, a)) / (0.008 * L);
      const da = (radius(z, a + 0.03) - radius(z, a - 0.03)) / 0.06 / r;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      p.push(ca * r, sa * r, z);
      n.push(ca + sa * da, sa - ca * da, -dz * L);
      const cuff = z * L < 0.031;
      const worn = cuff ? 1 : 0.75 + noise2(z * 9, a * 1.3, seed + 5) * 0.55 + clamp((r - lerp(0.0425, 0.066, Math.pow(z, 0.75))) * 90, -0.25, 0.3);
      const k = cuff ? knit : hide;
      c.push(k[0] * worn, k[1] * worn, k[2] * worn);
      s.push(cuff ? 0.95 : 0.44, 0, cuff ? 0.5 : 0.3, 0.95);
      uv.push(0.5, 0.5);
    }
  }
  for (let i = 0; i < rows; i++)
    for (let j = 0; j < seg; j++) {
      const a = i * (seg + 1) + j;
      idx.push(a, a + 1, a + seg + 1, a + 1, a + seg + 2, a + seg + 1);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  g.setAttribute('surf', new THREE.Float32BufferAttribute(s, 4));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('emit', new THREE.Float32BufferAttribute(new Float32Array(p.length / 3), 1));
  g.setIndex(idx);
  return g;
}

export type Reach = 'none' | 'radio' | 'gear' | 'brake';

interface Hand {
  side: 1 | -1;
  card: THREE.Mesh;
  arm: THREE.Mesh;
  elbow: THREE.Vector3;
  lo: number;
  hi: number;
  rest: number;
  /** Rim angle this hand has hold of, and where it is on the circle now. */
  grip: number;
  phi: number;
  /** 0 while holding, otherwise progress of letting go and taking hold again. */
  move: number;
  from: number;
  to: number;
  idle: number;
  away: number;
}

/**
 * Two hands on the wheel. Each turns with the rim until its arm runs out of
 * travel, then lets go and takes a fresh grip.
 */
export class Hands {
  readonly group = new THREE.Group();
  private readonly hands: Hand[] = [];
  private readonly cx = new THREE.Vector3();
  private readonly cy = new THREE.Vector3();
  private readonly cz = new THREE.Vector3();
  private readonly mat = new THREE.Matrix4();
  private readonly target: Record<Exclude<Reach, 'none'>, THREE.Vector3>;

  constructor(
    skin: THREE.Material,
    jacket: THREE.Material,
    private readonly centre: THREE.Vector3,
    private readonly R: number,
    tilt: number,
    radio: THREE.Vector3,
    gear: THREE.Vector3,
  ) {
    this.cx.set(1, 0, 0);
    this.cy.set(0, Math.cos(tilt), -Math.sin(tilt));
    this.cz.set(0, Math.sin(tilt), Math.cos(tilt));
    const g = grip();
    for (const side of [-1, 1] as const) {
      const card = new THREE.Mesh(g, skin);
      card.scale.x = -side;
      card.renderOrder = 3;
      const arm = new THREE.Mesh(sleeve(side + 20), jacket);
      this.group.add(card, arm);
      const rest = side < 0 ? 156 * DEG : 24 * DEG;
      this.hands.push({
        side, card, arm,
        elbow: side < 0 ? new THREE.Vector3(-0.6, 0.6, 0.1) : new THREE.Vector3(-0.07, 0.59, 0.12),
        lo: side < 0 ? 102 * DEG : -16 * DEG,
        hi: side < 0 ? 196 * DEG : 78 * DEG,
        rest, grip: rest, phi: rest, move: 0, from: rest, to: rest, idle: 0, away: 0,
      });
    }
    this.target = {
      radio: radio.clone().add(new THREE.Vector3(-0.055, 0.03, 0.045)),
      gear: gear.clone().add(new THREE.Vector3(-0.015, 0.03, 0.03)),
      brake: new THREE.Vector3(0.05, 0.58, -0.05),
    };
  }

  update(dt: number, wheel: number, reach: Reach) {
    const [left, right] = this.hands;
    for (const h of this.hands) {
      const other = h === left ? right : left;
      const gone = h.side > 0 && reach !== 'none';
      h.away = damp(h.away, gone ? 1 : 0, gone ? 11 : 9, dt);
      if (h.move > 0) {
        h.move += dt / 0.21;
        const f = clamp(h.move, 0, 1);
        h.phi = lerp(h.from, h.to, f * f * (3 - 2 * f));
        if (h.move >= 1) {
          h.move = 0;
          h.grip = h.phi - wheel;
          h.idle = 0;
        }
        continue;
      }
      h.phi = h.grip + wheel;
      const free = other.move === 0;
      const over = h.phi > h.hi ? h.phi - h.hi : h.phi < h.lo ? h.phi - h.lo : 0;
      if (over !== 0 && (free || Math.abs(over) > 0.65 || other.away > 0.4)) {
        h.from = clamp(h.phi, h.lo - 0.5, h.hi + 0.5);
        h.to = h.rest - Math.sign(over) * 0.5;
        h.move = 0.001;
      } else if (Math.abs(wheel) < 0.35 && Math.abs(h.phi - h.rest) > 0.4) {
        h.idle += dt;
        if (h.idle > 0.5 && free) {
          h.from = h.phi;
          h.to = h.rest;
          h.move = 0.001;
        }
      } else h.idle = 0;
      if (h.away > 0.5) {
        h.grip = h.rest - wheel;
        h.phi = h.rest;
      }
    }
    for (const h of this.hands) this.pose(h, reach);
  }

  private readonly p = new THREE.Vector3();
  private readonly t = new THREE.Vector3();
  private readonly o = new THREE.Vector3();
  private readonly n = new THREE.Vector3();
  private readonly x = new THREE.Vector3();
  private readonly y = new THREE.Vector3();
  private readonly w = new THREE.Vector3();
  private readonly z = new THREE.Vector3();
  private lastReach: Exclude<Reach, 'none'> = 'radio';

  private pose(h: Hand, reach: Reach) {
    const { p, t, o, n, x, y, w, z } = this;
    const c = Math.cos(h.phi);
    const s = Math.sin(h.phi);
    const lift = h.move > 0 ? Math.sin(clamp(h.move, 0, 1) * Math.PI) : 0;
    const m = -h.side;
    n.copy(this.cz);
    // Along the rim towards the thumb, and away from the hub.
    t.copy(this.cx).multiplyScalar(s * m).addScaledVector(this.cy, -c * m);
    o.copy(this.cx).multiplyScalar(c).addScaledVector(this.cy, s);
    p.copy(this.centre).addScaledVector(o, this.R + lift * 0.03).addScaledVector(n, 0.012 + lift * 0.05);

    let k = 0;
    if (h.side > 0 && h.away > 0.002) {
      if (reach !== 'none') this.lastReach = reach;
      k = h.away * h.away * (3 - 2 * h.away);
      p.lerp(this.target[this.lastReach], k);
      p.addScaledVector(n, Math.sin(k * Math.PI) * 0.05);
    }

    // The hand gives half-way between the rim and the pull of its own forearm.
    z.copy(h.elbow).sub(p);
    const want = Math.atan2(z.dot(o), z.dot(t));
    const turn = clamp(wrapPi(want - (FOREARM - TUBE)) * lerp(0.5, 0.95, Math.max(k, lift * 0.5)), -0.75, 0.75) - TUBE;
    x.copy(t).multiplyScalar(Math.cos(turn)).addScaledVector(o, Math.sin(turn));
    y.copy(t).multiplyScalar(-Math.sin(turn)).addScaledVector(o, Math.cos(turn));

    w.copy(p).addScaledVector(x, WRIST.x).addScaledVector(y, WRIST.y).addScaledVector(n, 0.004);
    this.mat.makeBasis(t.copy(x).multiplyScalar(m), y, n);
    h.card.quaternion.setFromRotationMatrix(this.mat);
    h.card.position.copy(p);

    z.copy(h.elbow).sub(w);
    const len = z.length();
    z.divideScalar(len);
    x.set(1, 0, 0).addScaledVector(z, -z.x).normalize();
    y.crossVectors(z, x);
    this.mat.makeBasis(x, y, z);
    h.arm.position.copy(w).addScaledVector(z, 0.002);
    h.arm.quaternion.setFromRotationMatrix(this.mat);
    h.arm.scale.set(1, 1, len);
  }

  reset() {
    for (const h of this.hands) {
      h.grip = h.phi = h.rest;
      h.move = h.away = h.idle = 0;
    }
  }
}
