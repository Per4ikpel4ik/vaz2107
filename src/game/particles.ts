import * as THREE from 'three';
import { makeRng } from './math';
import { glowMaterial, snowMaterial, sprayMaterial, type WorldUniforms } from './shaders';

function quads() {
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('corner', new THREE.Float32BufferAttribute([-1, 0, 1, 0, 1, 1, -1, 1], 2));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  // The shaders never read it, but three.js wants a position attribute to exist.
  g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(12), 3));
  return g;
}

const MAX_SNOW = 5200;

/** Falling snow: a box of flakes that wraps around whichever camera looks at it. */
export class Snow {
  readonly mesh: THREE.Mesh;
  private readonly geo = quads();

  constructor(u: WorldUniforms) {
    const r = makeRng(5);
    const seed = new Float32Array(MAX_SNOW * 4);
    for (let i = 0; i < seed.length; i++) seed[i] = r();
    this.geo.setAttribute('seed', new THREE.InstancedBufferAttribute(seed, 4));
    this.mesh = new THREE.Mesh(this.geo, snowMaterial(u));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 6;
  }

  set density(k: number) {
    this.geo.instanceCount = Math.round(MAX_SNOW * Math.min(1, 0.1 + k * 0.9));
  }
}

const MAX_SPRAY = 260;

/** Snow kicked up by the tyres and by hitting a bank. */
export class Spray {
  readonly mesh: THREE.Mesh;
  private readonly geo = quads();
  private readonly pos = new Float32Array(MAX_SPRAY * 3);
  private readonly dat = new Float32Array(MAX_SPRAY * 2);
  private readonly vel = new Float32Array(MAX_SPRAY * 3);
  private readonly life = new Float32Array(MAX_SPRAY);
  private readonly span = new Float32Array(MAX_SPRAY);
  private readonly size = new Float32Array(MAX_SPRAY);
  private next = 0;
  private readonly aPos: THREE.InstancedBufferAttribute;
  private readonly aDat: THREE.InstancedBufferAttribute;

  constructor(u: WorldUniforms) {
    this.aPos = new THREE.InstancedBufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage) as THREE.InstancedBufferAttribute;
    this.aDat = new THREE.InstancedBufferAttribute(this.dat, 2).setUsage(THREE.DynamicDrawUsage) as THREE.InstancedBufferAttribute;
    this.geo.setAttribute('iPos', this.aPos);
    this.geo.setAttribute('iDat', this.aDat);
    this.geo.instanceCount = MAX_SPRAY;
    this.mesh = new THREE.Mesh(this.geo, sprayMaterial(u));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 5;
  }

  emit(x: number, y: number, z: number, vx: number, vy: number, vz: number, size: number, life: number) {
    const i = this.next;
    this.next = (i + 1) % MAX_SPRAY;
    this.pos[i * 3] = x;
    this.pos[i * 3 + 1] = y;
    this.pos[i * 3 + 2] = z;
    this.vel[i * 3] = vx;
    this.vel[i * 3 + 1] = vy;
    this.vel[i * 3 + 2] = vz;
    this.life[i] = this.span[i] = life;
    this.size[i] = size;
  }

  clear() {
    this.life.fill(0);
  }

  update(dt: number) {
    const drag = Math.exp(-2.4 * dt);
    for (let i = 0; i < MAX_SPRAY; i++) {
      if (this.life[i] <= 0) {
        this.dat[i * 2 + 1] = 0;
        this.dat[i * 2] = 0;
        continue;
      }
      this.life[i] -= dt;
      const k = i * 3;
      this.vel[k] *= drag;
      this.vel[k + 1] = this.vel[k + 1] * drag - 3.2 * dt;
      this.vel[k + 2] *= drag;
      this.pos[k] += this.vel[k] * dt;
      this.pos[k + 1] += this.vel[k + 1] * dt;
      this.pos[k + 2] += this.vel[k + 2] * dt;
      const f = Math.max(0, this.life[i] / this.span[i]);
      this.dat[i * 2] = this.size[i] * (1.9 - f);
      this.dat[i * 2 + 1] = f * f * 0.5;
    }
    this.aPos.needsUpdate = true;
    this.aDat.needsUpdate = true;
  }
}

const MAX_GLOW = 240;

export class Glows {
  readonly mesh: THREE.Mesh;
  private readonly geo = quads();
  private readonly pos = new Float32Array(MAX_GLOW * 4);
  private readonly col = new Float32Array(MAX_GLOW * 3);
  private readonly aPos: THREE.InstancedBufferAttribute;
  private readonly aCol: THREE.InstancedBufferAttribute;
  private n = 0;

  constructor(u: WorldUniforms) {
    this.aPos = new THREE.InstancedBufferAttribute(this.pos, 4).setUsage(THREE.DynamicDrawUsage) as THREE.InstancedBufferAttribute;
    this.aCol = new THREE.InstancedBufferAttribute(this.col, 3).setUsage(THREE.DynamicDrawUsage) as THREE.InstancedBufferAttribute;
    this.geo.setAttribute('iPos', this.aPos);
    this.geo.setAttribute('iCol', this.aCol);
    this.mesh = new THREE.Mesh(this.geo, glowMaterial(u));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 7;
  }

  begin() {
    this.n = 0;
  }

  add(x: number, y: number, z: number, size: number, r: number, g: number, b: number) {
    if (this.n >= MAX_GLOW) return;
    const i = this.n++;
    this.pos.set([x, y, z, size], i * 4);
    this.col.set([r, g, b], i * 3);
  }

  end() {
    this.geo.instanceCount = this.n;
    this.aPos.needsUpdate = true;
    this.aCol.needsUpdate = true;
  }
}
