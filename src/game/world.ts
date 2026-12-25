import * as THREE from 'three';
import { PHOTO, TREES, type Assets, type Cut } from './assets';
import { Builder, rgb, type Rect, type V3 } from './builder';
import { levelSpec, type RGB } from './config';
import { hash2, lerp, makeRng, noise2, smooth, type Rng } from './math';
import { DS, type Road, type Sample } from './road';
import {
  iceMaterial, lineMaterial, propMaterial, roadMaterial, skyMaterial, smokeMaterial, terrainMaterial, treeMaterial,
  type WorldUniforms,
} from './shaders';
import { bannerTexture, propAtlas, type PropAtlas, type PropKey } from './textures';

const CELL = 48;
const GRID = 8;
const STEP = CELL / GRID;
const STRIP = 60;
/** Distance between rows of the road mesh. */
const ROW = 1.2;
const MAX_TREES = 7000;
const TREE_FLOATS = 10;
/** Everything that throws a shadow in the headlights. */
export const CASTER = 1;

export interface Lamp {
  x: number;
  y: number;
  z: number;
  s: number;
  col: RGB;
  rad: number;
  dir: V3;
  /** Cosine of the cone, below -1 for a lamp that shines all round. */
  cone: number;
}

interface Glow {
  x: number;
  y: number;
  z: number;
  size: number;
  col: RGB;
}

interface Chunk {
  mesh: THREE.Mesh;
  trees: number[];
}

interface Strip {
  group: THREE.Group;
  lamps: Lamp[];
  glows: Glow[];
  own: { dispose(): void }[];
  /** Chimney tops with a fire under them, x y z in strip coordinates. */
  smoke: number[];
}

const SNOW: RGB = [0.76, 0.8, 0.86];
const BULBS: RGB[] = [rgb(0xff3a22), rgb(0xffb52a), rgb(0x2fd070), rgb(0x3a92ff), rgb(0xff62a8)];
/** Metres per pixel of the house photograph, its ridge and its footing. */
const PX = 0.0049;
const RIDGE = 768;
const FOOT = 1452;

export class World {
  readonly scene = new THREE.Scene();
  readonly props: PropAtlas;
  readonly propMat: THREE.ShaderMaterial;
  readonly photoMat: THREE.ShaderMaterial;
  private road!: Road;
  private readonly terrainMat: THREE.ShaderMaterial;
  private readonly roadMat: THREE.ShaderMaterial;
  private readonly iceMat: THREE.ShaderMaterial;
  private readonly lineMat: THREE.ShaderMaterial;
  private readonly smokeMat: THREE.ShaderMaterial;
  private parked: { geo: THREE.BufferGeometry; mat: THREE.Material } | null = null;
  private readonly chunks = new Map<string, Chunk>();
  private readonly strips = new Map<number, Strip>();
  private readonly treeGeo = new THREE.InstancedBufferGeometry();
  private readonly treeBuf = new Float32Array(MAX_TREES * TREE_FLOATS);
  private readonly treeIb: THREE.InstancedInterleavedBuffer;
  private readonly gridIndex: THREE.BufferAttribute;
  private dirty = false;

  constructor(private readonly u: WorldUniforms, art: Assets) {
    this.props = propAtlas();
    this.terrainMat = terrainMaterial(u, art.snow);
    this.roadMat = roadMaterial(u, art.road, art.roadN, art.snow);
    this.iceMat = iceMaterial(u);
    this.lineMat = lineMaterial(u);
    this.smokeMat = smokeMaterial(u);
    this.propMat = propMaterial(u, this.props.tex);
    this.photoMat = propMaterial(u, art.photo);

    const sky = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2), skyMaterial(u));
    sky.frustumCulled = false;
    sky.renderOrder = -10;
    this.scene.add(sky);

    const idx: number[] = [];
    for (let j = 0; j < GRID; j++)
      for (let i = 0; i < GRID; i++) {
        const a = j * (GRID + 1) + i;
        idx.push(a, a + GRID + 1, a + 1, a + 1, a + GRID + 1, a + GRID + 2);
      }
    this.gridIndex = new THREE.BufferAttribute(new Uint16Array(idx), 1);

    this.treeGeo.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0], 3));
    this.treeGeo.setIndex([0, 1, 2, 0, 2, 3]);
    this.treeIb = new THREE.InstancedInterleavedBuffer(this.treeBuf, TREE_FLOATS, 1);
    this.treeIb.setUsage(THREE.DynamicDrawUsage);
    this.treeGeo.setAttribute('iPos', new THREE.InterleavedBufferAttribute(this.treeIb, 3, 0));
    this.treeGeo.setAttribute('iSize', new THREE.InterleavedBufferAttribute(this.treeIb, 2, 3));
    this.treeGeo.setAttribute('iUv', new THREE.InterleavedBufferAttribute(this.treeIb, 4, 5));
    this.treeGeo.setAttribute('iTint', new THREE.InterleavedBufferAttribute(this.treeIb, 1, 9));
    this.treeGeo.instanceCount = 0;
    const tm = new THREE.Mesh(this.treeGeo, treeMaterial(u, art.trees));
    tm.frustumCulled = false;
    tm.renderOrder = 2;
    tm.layers.enable(CASTER);
    this.scene.add(tm);
  }

  /** Cars standing in the yards share one model. */
  setParked(geo: THREE.BufferGeometry, mat: THREE.Material) {
    this.parked = { geo, mat };
  }

  reset(road: Road) {
    for (const c of this.chunks.values()) {
      this.scene.remove(c.mesh);
      c.mesh.geometry.dispose();
    }
    this.chunks.clear();
    for (const s of this.strips.values()) this.drop(s);
    this.strips.clear();
    this.road = road;
    this.dirty = true;
  }

  private drop(s: Strip) {
    this.scene.remove(s.group);
    for (const o of s.own) o.dispose();
  }

  /** Streams the landscape around the car. `budget` caps the work per frame. */
  update(x: number, z: number, s: number, budget: number) {
    const view = Math.min(330, this.u.uFog.value + 24);
    this.road.ensure(s + view * 2 + 90);
    this.road.prune(s - 230);

    const a = Math.floor((s - 130) / STRIP);
    const b = Math.floor((s + view) / STRIP);
    for (let k = a; k <= b; k++) if (!this.strips.has(k)) this.strips.set(k, this.buildStrip(k));
    for (const [k, v] of this.strips)
      if (k < a - 1 || k > b + 3) {
        this.drop(v);
        this.strips.delete(k);
      }

    const h = this.road.at(s).h;
    const fx = -Math.sin(h);
    const fz = -Math.cos(h);
    const n = Math.ceil(view / CELL);
    const cx = Math.floor(x / CELL);
    const cz = Math.floor(z / CELL);
    const want: { i: number; j: number; d: number }[] = [];
    for (let j = cz - n; j <= cz + n; j++)
      for (let i = cx - n; i <= cx + n; i++) {
        const dx = (i + 0.5) * CELL - x;
        const dz = (j + 0.5) * CELL - z;
        const d = Math.hypot(dx, dz);
        if (d > view + CELL * 0.7) continue;
        if (dx * fx + dz * fz < -110) continue;
        if (!this.chunks.has(`${i},${j}`)) want.push({ i, j, d });
      }
    want.sort((p, q) => p.d - q.d);
    for (const w of want.slice(0, budget)) {
      this.chunks.set(`${w.i},${w.j}`, this.buildChunk(w.i, w.j));
      this.dirty = true;
    }
    for (const [k, c] of this.chunks) {
      const dx = c.mesh.position.x + CELL / 2 - x;
      const dz = c.mesh.position.z + CELL / 2 - z;
      if (Math.hypot(dx, dz) > view + CELL * 2 || dx * fx + dz * fz < -200) {
        this.scene.remove(c.mesh);
        c.mesh.geometry.dispose();
        this.chunks.delete(k);
        this.dirty = true;
      }
    }

    if (this.dirty) {
      this.dirty = false;
      let o = 0;
      for (const c of this.chunks.values()) {
        const take = Math.min(c.trees.length, this.treeBuf.length - o);
        for (let k = 0; k < take; k++) this.treeBuf[o + k] = c.trees[k];
        o += take;
      }
      this.treeGeo.instanceCount = o / TREE_FLOATS;
      this.treeIb.needsUpdate = true;
    }
  }

  /** Street lamps and halos of every strip currently in view. */
  *visible(): Generator<Strip> {
    for (const s of this.strips.values()) yield s;
  }

  // -------------------------------------------------------------------------
  // Open country
  // -------------------------------------------------------------------------

  private buildChunk(ci: number, cj: number): Chunk {
    const { road } = this;
    const x0 = ci * CELL;
    const z0 = cj * CELL;
    const list = road.nearby(x0 + CELL / 2, z0 + CELL / 2, 100 + CELL * 0.75);
    const N = GRID + 3;
    const hs = new Float32Array(N * N);
    for (let j = 0; j < N; j++)
      for (let i = 0; i < N; i++) hs[j * N + i] = road.ground(x0 + (i - 1) * STEP, z0 + (j - 1) * STEP, list).y;

    const V = GRID + 1;
    const pos = new Float32Array(V * V * 3);
    const nor = new Float32Array(V * V * 3);
    for (let j = 0; j < V; j++)
      for (let i = 0; i < V; i++) {
        const k = j * V + i;
        const c = (j + 1) * N + i + 1;
        pos[k * 3] = i * STEP;
        pos[k * 3 + 1] = hs[c];
        pos[k * 3 + 2] = j * STEP;
        const nx = (hs[c - 1] - hs[c + 1]) / (2 * STEP);
        const nz = (hs[c - N] - hs[c + N]) / (2 * STEP);
        const l = Math.hypot(nx, 1, nz);
        nor[k * 3] = nx / l;
        nor[k * 3 + 1] = 1 / l;
        nor[k * 3 + 2] = nz / l;
      }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    g.setIndex(this.gridIndex);
    g.computeBoundingSphere();
    const mesh = new THREE.Mesh(g, this.terrainMat);
    mesh.position.set(x0, 0, z0);
    this.scene.add(mesh);
    return { mesh, trees: this.plant(ci, cj, x0, z0, list) };
  }

  private plant(ci: number, cj: number, x0: number, z0: number, list: Sample[]) {
    const out: number[] = [];
    const { road } = this;
    const r = makeRng((hash2(ci, cj, road.seed) * 4294967296) >>> 0);
    const put = (x: number, y: number, z: number, h: number, set: Cut[], tint: number) => {
      const c = set[Math.floor(r() * set.length)];
      const flip = r() < 0.5;
      const w = h * c.aspect * (0.92 + r() * 0.16);
      out.push(x, y, z, w, h, flip ? c.u1 : c.u0, c.v0, flip ? c.u0 : c.u1, c.v1, tint);
    };

    const NN = 8;
    for (let j = 0; j < NN; j++)
      for (let i = 0; i < NN; i++) {
        const x = x0 + ((i + r()) / NN) * CELL;
        const z = z0 + ((j + r()) / NN) * CELL;
        const roll = r();
        const q = road.ground(x, z, list);
        const spec = levelSpec(q.lvl);
        if (q.d < (road.wild ? spec.halfWidth * 0.8 + 3.4 : spec.halfWidth + 5.2)) continue;
        const patch = noise2(x / 62, z / 62, road.seed + 50);
        const edge = 1.02 - spec.forest;
        let dens = (smooth(edge - 0.1, edge + 0.2, patch) * 0.9 + 0.015) * (this.road.wild ? 1.85 : 1);
        if (q.d > 190) dens *= 0.4;
        if (roll > dens) {
          if (roll > 0.965 && q.d < 60) put(x, q.y - 0.12, z, 1.5 + r() * 1.3, TREES.bush, 0.8 + r() * 0.3);
          continue;
        }
        const pickv = r();
        const [f, p] = spec.trees;
        const tint = 0.72 + r() * 0.36;
        if (pickv < f) put(x, q.y - 0.35, z, 6.5 + r() * r() * 11, TREES.fir, tint);
        else if (pickv < f + p) put(x, q.y - 0.3, z, 12 + r() * 7, TREES.pine, tint);
        else put(x, q.y - 0.25, z, 8 + r() * 6.5, TREES.birch, tint);
        // Young growth fills the gaps under the grown trees.
        if (r() < 0.22) put(x + (r() - 0.5) * 4, q.y - 0.2, z + (r() - 0.5) * 4, 1.8 + r() * 2.4, r() < 0.6 ? TREES.fir : TREES.bush, tint);
      }

    // Distant forest edge, a strip of silhouettes along the horizon.
    for (let k = 0; k < 2; k++) {
      const x = x0 + r() * CELL;
      const z = z0 + r() * CELL;
      const q = road.ground(x, z, list);
      const forest = levelSpec(q.lvl).forest;
      if (q.d > 105 && noise2(x / 120, z / 120, road.seed + 60) > 0.6 - forest * 0.35) put(x, q.y - 0.8, z, 11 + r() * 5, TREES.line, 0.8);
    }
    return out;
  }

  // -------------------------------------------------------------------------
  // The road and everything standing next to it
  // -------------------------------------------------------------------------

  private buildStrip(k: number): Strip {
    const { road } = this;
    const s0 = Math.max(k * STRIP, road.firstS + DS);
    const s1 = (k + 1) * STRIP;
    const org = road.at(s0);
    const group = new THREE.Group();
    group.position.set(org.x, 0, org.z);
    this.scene.add(group);
    const strip: Strip = { group, lamps: [], glows: [], own: [], smoke: [] };
    const add = (g: THREE.BufferGeometry, m: THREE.Material, casts = false) => {
      const mesh = new THREE.Mesh(g, m);
      if (casts) mesh.layers.enable(CASTER);
      group.add(mesh);
      strip.own.push(g);
      return mesh;
    };
    const list = road.nearby(org.x, org.z, 185);
    this.surface(road, s0, s1, org, list, add);

    // --- ice ---
    const ip: number[] = [];
    const iu: number[] = [];
    const ii: number[] = [];
    for (const q of road.ices) {
      if (q.s0 < s0 || q.s0 >= s1) continue;
      const n = Math.ceil((q.s1 - q.s0) / 2);
      const base = ip.length / 3;
      for (let i = 0; i <= n; i++) {
        const s = lerp(q.s0, q.s1, i / n);
        const p = road.at(s);
        for (let j = 0; j <= 3; j++) {
          const t = lerp(q.t0, q.t1, j / 3);
          ip.push(p.x + Math.cos(p.h) * t - org.x, p.y + 0.085, p.z - Math.sin(p.h) * t - org.z);
          iu.push((j / 3) * 2 - 1, (i / n) * 2 - 1);
        }
      }
      for (let i = 0; i < n; i++)
        for (let j = 0; j < 3; j++) {
          const a = base + i * 4 + j;
          ii.push(a, a + 1, a + 4, a + 1, a + 5, a + 4);
        }
    }
    if (ii.length) {
      const ig = new THREE.BufferGeometry();
      ig.setAttribute('position', new THREE.Float32BufferAttribute(ip, 3));
      ig.setAttribute('uv', new THREE.Float32BufferAttribute(iu, 2));
      ig.setIndex(ii);
      add(ig, this.iceMat).renderOrder = 1;
    }

    // --- props ---
    const b = new Builder(this.props.white);
    const ph = new Builder(PHOTO.white);
    const wires: number[] = [];
    this.furnish(strip, b, ph, wires, k, s0, s1, org, list, add);
    if (b.i.length) add(b.build(), this.propMat, true);
    if (ph.i.length) add(ph.build(), this.photoMat, true);
    if (strip.smoke.length) {
      const N = 12;
      const n = strip.smoke.length / 3;
      const g = new THREE.InstancedBufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(12), 3));
      g.setAttribute('corner', new THREE.Float32BufferAttribute([-1, 0, 1, 0, 1, 1, -1, 1], 2));
      g.setIndex([0, 1, 2, 0, 2, 3]);
      const pos = new Float32Array(n * N * 3);
      const seed = new Float32Array(n * N * 2);
      for (let i = 0; i < n; i++)
        for (let j = 0; j < N; j++) {
          const o = i * N + j;
          for (let c = 0; c < 3; c++) pos[o * 3 + c] = strip.smoke[i * 3 + c];
          seed[o * 2] = (j + hash2(i, j, k)) / N;
          seed[o * 2 + 1] = hash2(j, i, k + 7);
        }
      g.setAttribute('iPos', new THREE.InstancedBufferAttribute(pos, 3));
      g.setAttribute('iSeed', new THREE.InstancedBufferAttribute(seed, 2));
      g.instanceCount = n * N;
      const m = new THREE.Mesh(g, this.smokeMat);
      m.frustumCulled = false;
      m.renderOrder = 4;
      group.add(m);
      strip.own.push(g);
    }
    if (wires.length) {
      const wg = new THREE.BufferGeometry();
      wg.setAttribute('position', new THREE.Float32BufferAttribute(wires, 3));
      group.add(new THREE.LineSegments(wg, this.lineMat));
      strip.own.push(wg);
    }
    return strip;
  }

  /** Carriageway and the snow the plough has thrown to both sides of it. */
  private surface(road: Road, s0: number, s1: number, org: Sample, list: Sample[], add: (g: THREE.BufferGeometry, m: THREE.Material) => THREE.Mesh) {
    const rows = Math.max(1, Math.round((s1 - s0) / ROW));
    const ds = (s1 - s0) / rows;
    const out = road.wild
      ? [4.4, 3.5, 2.9, 2.4, 1.95, 1.55, 1.2, 0.9, 0.55, 0.22]
      : [6, 4.4, 3.4, 2.7, 2.1, 1.65, 1.25, 0.9, 0.55, 0.22];
    const half = [0.94, 0.7, 0.46, 0.22];
    const C = (out.length + half.length) * 2 + 1;
    const bank = (d: number, side: number, s: number, y: number, h: number, far: number) => {
      const m = lerp(far, y, 0.6) + h * 0.5;
      let v: number;
      if (d < 0.95) v = y + 0.05 + (0.86 * h - 0.05) * smooth(0.08, 0.95, d);
      else if (d < 1.9) v = y + h * (0.86 + 0.14 * smooth(0.95, 1.9, d));
      else if (d < 3.4) v = lerp(y + h, m, smooth(1.9, 3.4, d));
      else v = lerp(m, far, (d - 3.4) / 2.6);
      const clods = (noise2(s * 0.85 + side * 40, d * 1.5, 71) - 0.5) * 0.42 + (noise2(s * 2.3 + side * 9, d * 3.4, 72) - 0.5) * 0.2;
      return v + clods * smooth(0.12, 0.8, d) * (1 - smooth(3.8, 5.8, d)) * (h + 0.12);
    };
    // One extra row at either end lets neighbouring strips agree on their normals.
    const P = new Float32Array((rows + 3) * C * 3);
    const T = new Float32Array((rows + 3) * C);
    const A = new Float32Array((rows + 3) * 2);
    const S = new Float32Array(rows + 3);
    for (let i = -1; i <= rows + 1; i++) {
      const s = s0 + i * ds;
      const p = road.at(s);
      const rx = Math.cos(p.h);
      const rz = -Math.sin(p.h);
      const gl = road.ground(p.x - rx * (p.w + 6), p.z - rz * (p.w + 6), list).y - 0.4;
      const gr = road.ground(p.x + rx * (p.w + 6), p.z + rz * (p.w + 6), list).y - 0.4;
      A[(i + 1) * 2] = rx;
      A[(i + 1) * 2 + 1] = rz;
      S[i + 1] = s;
      let j = 0;
      const put = (t: number, y: number) => {
        const o = ((i + 1) * C + j) * 3;
        P[o] = p.x + rx * t - org.x;
        P[o + 1] = y;
        P[o + 2] = p.z + rz * t - org.z;
        T[(i + 1) * C + j++] = t / p.w;
      };
      for (const d of out) put(-(p.w + d), bank(d, 0, s, p.y, p.bl, gl));
      for (const f of half) put(-f * p.w, p.y + 0.06 - 0.03 * f);
      put(0, p.y + 0.06);
      for (const f of [...half].reverse()) put(f * p.w, p.y + 0.06 - 0.03 * f);
      for (const d of [...out].reverse()) put(p.w + d, bank(d, 1, s, p.y, p.br, gr));
    }
    const n = (rows + 1) * C;
    const pos = new Float32Array(n * 3);
    const nor = new Float32Array(n * 3);
    const uv = new Float32Array(n * 2);
    const across = new Float32Array(n * 2);
    const at = (i: number, j: number, k: number) => P[(i * C + j) * 3 + k];
    for (let i = 0; i <= rows; i++)
      for (let j = 0; j < C; j++) {
        const o = i * C + j;
        const q = i + 1;
        const l = Math.max(0, j - 1);
        const r = Math.min(C - 1, j + 1);
        const ax = at(q, r, 0) - at(q, l, 0);
        const ay = at(q, r, 1) - at(q, l, 1);
        const az = at(q, r, 2) - at(q, l, 2);
        const bx = at(q + 1, j, 0) - at(q - 1, j, 0);
        const by = at(q + 1, j, 1) - at(q - 1, j, 1);
        const bz = at(q + 1, j, 2) - at(q - 1, j, 2);
        const nx = ay * bz - az * by;
        const ny = az * bx - ax * bz;
        const nz = ax * by - ay * bx;
        const e = Math.sign(ny) / (Math.hypot(nx, ny, nz) || 1);
        for (let c = 0; c < 3; c++) pos[o * 3 + c] = at(q, j, c);
        nor[o * 3] = nx * e;
        nor[o * 3 + 1] = ny * e;
        nor[o * 3 + 2] = nz * e;
        uv[o * 2] = T[q * C + j];
        uv[o * 2 + 1] = S[q];
        across[o * 2] = A[q * 2];
        across[o * 2 + 1] = A[q * 2 + 1];
      }
    const idx: number[] = [];
    for (let i = 0; i < rows; i++)
      for (let j = 0; j < C - 1; j++) {
        const a = i * C + j;
        idx.push(a, a + 1, a + C, a + 1, a + C + 1, a + C);
      }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.setAttribute('across', new THREE.BufferAttribute(across, 2));
    g.setIndex(idx);
    add(g, this.roadMat);
  }

  private furnish(
    strip: Strip, b: Builder, ph: Builder, wires: number[], k: number, s0: number, s1: number, org: Sample, list: Sample[],
    add: (g: THREE.BufferGeometry, m: THREE.Material) => THREE.Mesh,
  ) {
    const { road, props } = this;
    const r = makeRng((hash2(k, 5, road.seed) * 4294967296) >>> 0);
    const uv = props.uv;
    /** Puts both builders at road coordinates; -Z then runs down the road. */
    const go: Go = (s, t, dy = 0, turn = 0) => {
      const p = road.point(s, t);
      b.at(p.x - org.x, p.y + dy, p.z - org.z, p.h + turn);
      ph.at(p.x - org.x, p.y + dy, p.z - org.z, p.h + turn);
      return p;
    };
    const every = (step: number, f: (s: number, n: number) => void) => {
      for (let n = Math.ceil(s0 / step); n * step < s1; n++) f(n * step, n);
    };
    const soil: Soil = (s, t) => {
      const p = road.point(s, t);
      return road.ground(p.x, p.z, list).y - p.y;
    };

    // Lights of farms far across the fields.
    for (let i = 0; i < 2; i++) {
      const q = hash2(k, 20 + i, road.seed);
      if (q > 0.42) continue;
      const p = road.point(s0 + q * 130, (i ? 1 : -1) * (150 + q * 420));
      const y = road.ground(p.x, p.z, list).y;
      strip.glows.push({ x: p.x, y: y + 2.5 + q * 7, z: p.z, size: 0.3, col: q < 0.12 ? [3.2, 3.6, 4.4] : [7.5, 3.8, 1.25] });
    }

    // Marker posts keep the edge readable at night.
    every(road.wild ? 60 : 24, (s, n) => {
      for (const side of [-1, 1]) {
        const p = road.at(s);
        const h = side < 0 ? p.bl : p.br;
        go(s, side * (p.w + 1.5), h * 0.7);
        const lean = (hash2(n, side, 4) - 0.5) * 0.12;
        b.m.multiply(new THREE.Matrix4().makeRotationZ(lean));
        b.cyl([0, -0.4, 0], [0, 0.8, 0], 0.056, 0.05, 10, rgb(0xd9dde4));
        b.cyl([0, 0.52, 0], [0, 0.7, 0], 0.057, 0.055, 10, rgb(0x121317));
        b.ball(0, 0.81, 0, 0.064, 0.035, 0.064, 8, SNOW);
        b.quad([-0.032, 0.55, 0.059], [0.032, 0.55, 0.059], [0.032, 0.67, 0.059], [-0.032, 0.67, 0.059], side > 0 ? rgb(0xff4a22) : rgb(0xf5f2e6), { emit: -9 });
      }
    });

    // Power line on wooden poles.
    const armY = 7.1;
    every(42, (s, n) => {
      const t = road.at(s).w + 7.4;
      const y = soil(s, t);
      go(s, t, y);
      const lean = (hash2(n, 3, 8) - 0.5) * 0.3;
      b.cyl([0, -0.6, 0], [lean, 7.7, 0], 0.15, 0.105, 10, rgb(0x5a4f45));
      b.cyl([0.85, -0.6, 0.1], [0.75, 1.9, 0.02], 0.13, 0.12, 8, rgb(0x8d8b86));
      b.box(lean, armY, 0, 2, 0.12, 0.11, rgb(0x4a4038), { top: SNOW });
      for (const x of [-0.85, 0, 0.85]) b.cyl([x + lean, armY + 0.05, 0], [x + lean, armY + 0.25, 0], 0.045, 0.03, 8, rgb(0xb9c2cf));
      const t2 = road.at(s + 42).w + 7.4;
      const p = road.point(s, t);
      const q = road.point(s + 42, t2);
      const y2 = soil(s + 42, t2);
      for (const x of [-0.85, 0, 0.85]) {
        const A: V3 = [p.x + Math.cos(p.h) * x - org.x, p.y + y + armY + 0.26, p.z - Math.sin(p.h) * x - org.z];
        const B: V3 = [q.x + Math.cos(q.h) * x - org.x, q.y + y2 + armY + 0.26, q.z - Math.sin(q.h) * x - org.z];
        for (let i = 0; i < 12; i++)
          for (const f of [i / 12, (i + 1) / 12])
            wires.push(lerp(A[0], B[0], f), lerp(A[1], B[1], f) - Math.sin(f * Math.PI) * 0.9, lerp(A[2], B[2], f));
      }
    });

    const sign = (s: number, t: number, rect: Rect, size = 0.92, low = 1.55) => {
      go(s, t, soil(s, t) * 0.5);
      b.cyl([0, -0.3, -0.05], [0, low + size * 0.92, -0.05], 0.034, 0.034, 8, rgb(0x8d9298));
      b.quad([-size / 2, low, 0], [size / 2, low, 0], [size / 2, low + size, 0], [-size / 2, low + size, 0], [1, 1, 1], { uv: rect, emit: -5 });
      b.ball(0, low + size + 0.01, -0.02, size * 0.2, 0.05, 0.05, 8, SNOW);
    };

    for (const c of road.bends) {
      const R = 1 / Math.abs(c.k);
      if (R > 78) continue;
      const at = c.s0 - 26;
      if (at >= s0 && at < s1 && at > 14) sign(at, road.at(at).w + 2.6, c.k > 0 ? uv.curveL : uv.curveR);
      if (R < 60) {
        const outer = c.k > 0 ? 1 : -1;
        for (let s = c.s0 + 12; s < c.s1 + 5; s += 11) {
          if (s < s0 || s >= s1) continue;
          sign(s, outer * (road.at(s).w + 2.1), c.k > 0 ? uv.chevL : uv.chevR, 0.82, 0.85);
        }
      }
    }

    for (const span of road.spans) {
      const spec = levelSpec(span.lvl);
      const warn = span.s0 + 46;
      if (warn >= s0 && warn < s1) {
        const w = road.at(warn).w + 2.6;
        if (spec.moose > 0) sign(warn, w, uv.moose, 1.1);
        else if (spec.wind > 0.5) sign(warn, w, uv.wind, 1.1);
        else if (spec.ice > 0) sign(warn, w, uv.slip, 1.1);
      }

      // Name board where the houses begin.
      for (const at of span.s0 === 0 ? [span.s1 - 112, 30] : [span.s1 - 112])
        if (at >= s0 && at < s1) {
          const t = road.at(at).w + 2.9;
          go(at, t, soil(at, t) * 0.5);
          for (const m of [-1, 1]) b.cyl([m * 0.62, -0.3, -0.04], [m * 0.62, 2.25, -0.04], 0.032, 0.032, 8, rgb(0x8d9298));
          b.quad([-0.8, 1.72, 0], [0.8, 1.72, 0], [0.8, 2.2, 0], [-0.8, 2.2, 0], [1, 1, 1], { uv: uv[`town${(span.lvl + (at === 30 ? 3 : 0)) % 4}` as PropKey], emit: -5 });
          b.rbox(0, 2.225, -0.01, 1.5, 0.055, 0.05, 0.022, SNOW);
        }

      // Bus stop somewhere in the middle of the stretch.
      const stop = span.s0 + spec.length * 0.42;
      if (false && stop >= s0 && stop < s1) this.busStop(b, go, stop, soil);

      // Villages: lamps and houses around the end of every stretch.
      const spots: number[] = [];
      for (const d of [-88, -62, -36, -10, 16, 42]) spots.push(span.s1 + d);
      if (span.s0 === 0) spots.push(14, 40, 66);
      spots.forEach((_s, _i) => { /* villages removed: only the road remains */ });
      const yards: number[] = [];
      for (const d of [-96, -72, -48, -24, 24, 48]) yards.push(span.s1 + d);
      if (span.s0 === 0) yards.push(22, 50);
      for (const s of [] as number[]) {
        if (s < s0 || s >= s1) continue;
        for (const side of [-1, 1]) if (r() < 0.8) this.house(strip, b, ph, go, s + r() * 5, side * (road.at(s).w + 15 + r() * 7), side, soil, r);
      }
      if (span.s1 >= s0 && span.s1 < s1) this.gate(b, wires, go, span.s1, span.lvl + 1, org, strip, add);
    }

    // Lone houses along the way.
    every(34, (s, n) => {
      const spec = levelSpec(road.at(s).lvl);
      const span = road.spans.find((q) => s >= q.s0 && s < q.s1);
      if (!span || s < 90 || span.s1 - s < 125 || s - span.s0 < 70) return;
      if (false && hash2(n, 9, road.seed) < spec.village * 0.62) {
        const side = hash2(n, 10, road.seed) < 0.5 ? -1 : 1;
        this.house(strip, b, ph, go, s, side * (road.at(s).w + 15 + r() * 9), side, soil, r);
      }
    });
  }

  /** Log house with a photographed front, lit from inside. */
  private house(strip: Strip, b: Builder, ph: Builder, go: Go, s: number, t: number, side: number, soil: Soil, r: Rng) {
    const y = soil(s, t);
    // Local +Z looks at the road.
    const p = go(s, t, y, side > 0 ? -Math.PI / 2 : Math.PI / 2);
    const D = 6.4 + r() * 2.4;
    const z = D / 2;
    const X = (px: number) => (px - RIDGE) * PX;
    const Y = (py: number) => (FOOT - py) * PX;
    const wear = 0.72 + r() * 0.4;
    const tint: RGB = [[wear, wear, wear], [wear * 0.74, wear * 0.86, wear], [wear, wear * 0.9, wear * 0.72], [wear * 0.8, wear * 0.92, wear * 0.8]][Math.floor(r() * 4)] as RGB;

    // Front, with its carved boards, corner logs and the edge of the roof cut out of the picture.
    ph.quad([X(20), 0, z], [X(1518), 0, z], [X(1518), Y(81), z], [X(20), Y(81), z], tint, { uv: PHOTO.izba });
    // Walls of whole logs, tiled from one photograph.
    const w = X(1338);
    const top = Y(792);
    const L = PHOTO.logs;
    const cols = Math.round(D / 1.6);
    const wall: RGB = [tint[0] * 0.8, tint[1] * 0.8, tint[2] * 0.8];
    for (const m of [-1, 1])
      for (let j = 0; j < 4; j++)
        for (let i = 0; i < cols; i++) {
          const a = lerp(-z, z, i / cols);
          const c = lerp(-z, z, (i + 1) / cols);
          const y0 = lerp(-0.7, top, j / 4);
          const y1 = lerp(-0.7, top, (j + 1) / 4);
          const flip = (i + j) % 2 === 0;
          const q = { uv: { u0: flip ? L.u0 : L.u1, v0: L.v0, u1: flip ? L.u1 : L.u0, v1: L.v1 } };
          if (m > 0) ph.quad([w, y0, c], [w, y0, a], [w, y1, a], [w, y1, c], wall, q);
          else ph.quad([-w, y0, a], [-w, y0, c], [-w, y1, c], [-w, y1, a], wall, q);
        }
    ph.quad([w, -0.7, -z], [-w, -0.7, -z], [-w, top, -z], [w, top, -z], [wall[0] * 0.3, wall[1] * 0.3, wall[2] * 0.3]);
    b.quad([X(20), -0.7, z - 0.01], [X(1518), -0.7, z - 0.01], [X(1518), 0.02, z - 0.01], [X(20), 0.02, z - 0.01], SNOW);
    b.tri([-w, top, -z], [0, Y(130), -z], [w, top, -z], rgb(0x2a211b));

    // Roof under a thick quilt of snow with rolled eaves.
    const ex = X(1500);
    const ey = Y(742);
    const ry = Y(104);
    const outline: [number, number][] = [
      [-ex + 0.12, ey - 0.02], [-ex, ey + 0.05], [-ex + 0.04, ey + 0.2], [-ex + 0.3, ey + 0.4], [-ex * 0.5, lerp(ey, ry, 0.5) + 0.22], [-0.35, ry - 0.06],
      [0, ry + 0.06],
      [0.35, ry - 0.06], [ex * 0.5, lerp(ey, ry, 0.5) + 0.22], [ex - 0.3, ey + 0.4], [ex - 0.04, ey + 0.2], [ex, ey + 0.05], [ex - 0.12, ey - 0.02],
    ];
    const len = 7;
    const first = b.p.length / 3;
    const seed = Math.floor(r() * 1000);
    for (let i = 0; i <= len; i++) {
      const zz = lerp(-z - 0.45, z - 0.03, i / len);
      outline.forEach(([ox, oy], j) => {
        const a = outline[Math.max(0, j - 1)];
        const c = outline[Math.min(outline.length - 1, j + 1)];
        const sag = i === len ? 0 : (noise2(ox * 1.3, zz * 0.9, seed) - 0.5) * 0.16;
        b.vert([ox, oy + sag, zz], [-(c[1] - a[1]), c[0] - a[0], 0], SNOW, this.props.white[0], this.props.white[1], 0);
      });
    }
    for (let i = 0; i < len; i++)
      for (let j = 0; j < outline.length - 1; j++) {
        const a = first + i * outline.length + j;
        b.i.push(a, a + outline.length, a + 1, a + 1, a + outline.length, a + outline.length + 1);
      }
    const slope = rgb(0x3a2f28);
    b.quad([-ex + 0.1, ey - 0.03, z - 0.05], [-ex + 0.1, ey - 0.03, -z - 0.4], [0, ry - 0.2, -z - 0.4], [0, ry - 0.2, z - 0.05], slope);
    b.quad([ex - 0.1, ey - 0.03, -z - 0.4], [ex - 0.1, ey - 0.03, z - 0.05], [0, ry - 0.2, z - 0.05], [0, ry - 0.2, -z - 0.4], slope);
    const cx = w * 0.4;
    const cy = lerp(ry, ey, 0.35);
    b.box(cx, cy + 0.5, -z * 0.25, 0.62, 1.9, 0.62, [1, 1, 1], { uv: this.props.uv.brick });
    b.rbox(cx, cy + 1.52, -z * 0.25, 0.74, 0.2, 0.74, 0.09, SNOW);

    // Windows: each pane is lit or dark on its own.
    const home = r() < 0.88;
    let glow = 0;
    PHOTO.panes.forEach((q, i) => {
      const [x0, y0, x1, y1] = q.px;
      const on = home && r() < (i === 3 ? 0.3 : 0.8);
      if (on) glow++;
      const warm = 1.5 + r() * 1.3;
      const col: RGB = on ? [2.3 * warm, 1.45 * warm, 0.72 * warm] : [0.05, 0.06, 0.08];
      ph.quad([X(x0), Y(y1), z + 0.02], [X(x1), Y(y1), z + 0.02], [X(x1), Y(y0), z + 0.02], [X(x0), Y(y0), z + 0.02], col, { uv: q.uv, emit: on ? 1 : 0 });
    });
    if (glow) {
      const f = side > 0 ? -1 : 1;
      const nx = Math.cos(p.h) * f;
      const nz = -Math.sin(p.h) * f;
      const k = 1.7 * glow;
      strip.lamps.push({ x: p.x + nx * (z + 0.2), y: p.y + y + 1.6, z: p.z + nz * (z + 0.2), s, col: [k, k * 0.52, k * 0.19], rad: 15, dir: [nx, -0.15, nz], cone: -0.15 });
    }
    // Somebody is home, so the stove is going.
    if (home) {
      const top = new THREE.Vector3(cx, cy + 1.75, -z * 0.25).applyMatrix4(b.m);
      strip.smoke.push(top.x, top.y, top.z);
    }

    // Firewood stacked by the wall, cut ends towards the road.
    const pile = Math.floor(r() * 1000);
    if (r() < 0.6) {
      const bark = rgb(0x3d3028);
      const cut = rgb(0xa98558);
      for (let j = 0; j < 4; j++)
        for (let i = 0; i < 7; i++) {
          const q = hash2(i, j, pile);
          const lx = -w - 0.3 - i * 0.2 - (j % 2) * 0.1;
          const rr = 0.082 + q * 0.018;
          const e = 0.65 + q * 0.6;
          b.loft([
            { p: [lx, 0.02 + j * 0.172, z - 0.3 + q * 0.05], rx: rr, ry: rr, c: [cut[0] * e, cut[1] * e, cut[2] * e] },
            { p: [lx, 0.02 + j * 0.172, z - 0.33], rx: rr, ry: rr, c: bark }, { p: [lx, 0.02 + j * 0.172, z - 0.85], rx: rr, ry: rr, c: bark },
          ], [1, 0, 0], 8, bark);
        }
      b.rbox(-w - 0.95, 0.72, z - 0.58, 1.62, 0.17, 0.66, 0.075, SNOW);
    }
    // A bench under the windows.
    if (r() < 0.5) {
      const bx = w * 0.42;
      for (const m of [-1, 1]) b.cyl([bx + m * 0.6, -0.3, z + 0.42], [bx + m * 0.6, 0.4, z + 0.42], 0.09, 0.09, 8, rgb(0x3d3028));
      b.rbox(bx, 0.43, z + 0.42, 1.5, 0.05, 0.3, 0.015, rgb(0x4a3a2c));
      b.rbox(bx, 0.495, z + 0.42, 1.46, 0.09, 0.28, 0.04, SNOW);
    }
    // The children's snowman.
    if (r() < 0.32) {
      const sx = (r() - 0.5) * 5;
      const sz = z + 1.7 + r() * 0.8;
      b.ball(sx, 0.3, sz, 0.42, 0.4, 0.42, 14, SNOW);
      b.ball(sx, 0.88, sz, 0.3, 0.29, 0.3, 12, SNOW);
      b.ball(sx, 1.31, sz, 0.2, 0.2, 0.2, 12, SNOW);
      b.cyl([sx, 1.32, sz + 0.18], [sx, 1.3, sz + 0.37], 0.03, 0.004, 6, rgb(0xd0601c));
      b.cyl([sx, 1.47, sz], [sx, 1.7, sz], 0.15, 0.12, 10, rgb(0x5d6066));
      for (const m of [-1, 1]) b.cyl([sx + m * 0.26, 0.96, sz], [sx + m * 0.64, 1.2, sz + 0.06], 0.012, 0.008, 5, rgb(0x2b211a));
    }
    // A car put away for the night.
    if (this.parked && r() < 0.36) {
      const at = new THREE.Vector3(w + 2.5 + r() * 0.8, 0.02, z - 2 + r() * 1.5).applyMatrix4(b.m);
      const car = new THREE.Mesh(this.parked.geo, this.parked.mat);
      car.position.copy(at);
      car.rotation.y = p.h + (side > 0 ? -Math.PI / 2 : Math.PI / 2) + (r() - 0.5) * 0.3;
      car.layers.enable(CASTER);
      strip.group.add(car);
    }

    // Picket fence facing the road, a third of it buried.
    const fz = Math.abs(t) - this.road.at(s).w - 6.4;
    if (fz > z + 1) {
      const fy = -y * 0.4;
      const wood: RGB = [0.16 * tint[0], 0.15 * tint[1], 0.135 * tint[2]];
      for (const m of [-1, 1]) {
        const c = m * 5.3;
        for (const h of [0.32, 0.78]) b.box(c, fy + h, fz - 0.04, 7.4, 0.08, 0.05, wood, { top: SNOW });
        for (let i = 0; i < 40; i++) {
          const q = hash2(i, Math.round(s) + m, 12);
          if (q < 0.04) continue;
          const x = c - 3.6 + i * 0.185;
          const h = 1.02 + q * 0.1;
          const k = 0.75 + q * 0.5;
          b.box(x, fy + h / 2 - 0.2, fz + 0.01, 0.105, h + 0.4, 0.024, [wood[0] * k, wood[1] * k, wood[2] * k], { top: SNOW });
        }
        for (const e of [-3.75, 0, 3.75]) b.cyl([c + e, fy - 0.4, fz - 0.09], [c + e, fy + 1.12, fz - 0.09], 0.07, 0.065, 8, wood);
      }
    }
  }

  private busStop(b: Builder, go: Go, s: number, soil: Soil) {
    const uv = this.props.uv;
    const t = this.road.at(s).w + 4.6;
    go(s, t, soil(s, t) * 0.5, -Math.PI / 2);
    const wall = { uv: uv.concrete };
    b.quad([-2.2, 0, -0.9], [2.2, 0, -0.9], [2.2, 2.4, -0.9], [-2.2, 2.4, -0.9], [1, 1, 1], { uv: uv.mosaic });
    for (const m of [-1, 1]) b.box(m * 2.2, 1.2, -0.2, 0.16, 2.4, 1.6, [1, 1, 1], wall);
    b.box(0, 2.5, -0.1, 5, 0.18, 2.2, [0.9, 0.9, 0.9], wall);
    b.rbox(0, 2.7, -0.1, 4.9, 0.26, 2.1, 0.12, SNOW);
    b.rbox(0, 0.5, -0.55, 3.4, 0.07, 0.4, 0.02, rgb(0x5a4030));
    b.rbox(0, 0.565, -0.55, 3.3, 0.08, 0.36, 0.035, SNOW);
    b.cyl([3.2, -0.3, 0.8], [3.2, 2.9, 0.8], 0.035, 0.035, 8, rgb(0x8b9099));
    b.quad([2.9, 2, 0.86], [3.5, 2, 0.86], [3.5, 2.9, 0.86], [2.9, 2.9, 0.86], [1, 1, 1], { uv: uv.bus, emit: -5 });
  }

  /** End of a stretch: a garland and a banner across the road. */
  private gate(
    b: Builder, wires: number[], go: Go, s: number, next: number, org: Sample, strip: Strip,
    add: (g: THREE.BufferGeometry, m: THREE.Material) => THREE.Mesh,
  ) {
    const w = this.road.at(s).w + 2.2;
    const top = 6;
    const p = go(s, 0);
    for (const m of [-1, 1]) b.cyl([m * w, -0.4, 0], [m * w, top + 0.3, 0], 0.12, 0.09, 10, rgb(0x4d4239));
    const N = 34;
    const hang = (f: number) => top - Math.sin(f * Math.PI) * 0.75;
    for (let i = 0; i <= N; i++) {
      const f = i / N;
      const x = lerp(-w, w, f);
      if (i < N)
        for (const q of [f, (i + 1) / N]) {
          const X = lerp(-w, w, q);
          wires.push(p.x + Math.cos(p.h) * X - org.x, p.y + hang(q), p.z - Math.sin(p.h) * X - org.z);
        }
      if (i === 0 || i === N) continue;
      const c = BULBS[i % BULBS.length];
      b.ball(x, hang(f) - 0.09, 0.03, 0.05, 0.075, 0.05, 8, [c[0] * 9, c[1] * 9, c[2] * 9], 1.01 + (i % 4));
      if (i % 3 === 0)
        strip.glows.push({ x: p.x + Math.cos(p.h) * x, y: p.y + hang(f) - 0.1, z: p.z - Math.sin(p.h) * x, size: 0.22, col: [c[0] * 1.6, c[1] * 1.6, c[2] * 1.6] });
    }
    const tex = bannerTexture(`УРОВЕНЬ ${next + 1}  ${levelSpec(next).name.toUpperCase()}`);
    const mat = this.propMat.clone();
    mat.uniforms = { ...this.u, uMap: { value: tex } };
    const cloth = new Builder([0.02, 0.5]);
    cloth.at(p.x - org.x, p.y, p.z - org.z, p.h);
    const bw = 3.5;
    cloth.quad([-bw, 4.12, 0.02], [bw, 4.12, 0.02], [bw, 5.02, 0.02], [-bw, 5.02, 0.02], [1, 1, 1], { uv: { u0: 0, v0: 0, u1: 1, v1: 1 }, emit: -1.6 });
    add(cloth.build(), mat);
    strip.own.push(tex, mat);
    for (const m of [-1, 1])
      for (const y of [4.12, 5.02]) {
        const a = m * bw;
        const c = m * w;
        wires.push(p.x + Math.cos(p.h) * a - org.x, p.y + y, p.z - Math.sin(p.h) * a - org.z);
        wires.push(p.x + Math.cos(p.h) * c - org.x, p.y + y + 0.35, p.z - Math.sin(p.h) * c - org.z);
      }
  }
}

type Go = (s: number, t: number, dy?: number, turn?: number) => { x: number; y: number; z: number; h: number; w: number };
type Soil = (s: number, t: number) => number;
