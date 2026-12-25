import * as THREE from 'three';
import type { Assets } from './assets';
import { Cabin, EYE } from './cabin';
import { Car, type Controls } from './car';
import { levelSpec, paletteAt, type RGB } from './config';
import type { Reach } from './hands';
import { Input, type Action } from './input';
import { DEG, clamp, damp, hash2, lerp, noise1, smooth, wrapPi } from './math';
import { Glows, Snow, Spray } from './particles';
import { Pipeline, QUALITY } from './post';
import { Road } from './road';
import { NL, makeWorldUniforms, propMaterial } from './shaders';
import { Sound } from './sound';
import { Traffic, type TrafficEvent } from './traffic';
import { World, type Lamp } from './world';
import { BLADE, PIVOTS } from './windshield';

export type Phase = 'menu' | 'starting' | 'drive' | 'paused' | 'over';
export type Mode = 'timed' | 'free';

export interface Note {
  id: number;
  kind: 'level' | 'drift' | 'bad' | 'bonus';
  title: string;
  sub?: string;
  until: number;
}

export interface Result {
  score: number;
  best: boolean;
  metres: number;
  drift: number;
  angle: number;
  level: number;
  levelName: string;
}

export interface HudRadio {
  on: boolean;
  name: string;
  freq: string;
  song: string;
  trackCount: number;
  stamp: number;
  muted: boolean;
}

export interface Hud {
  phase: Phase;
  mode: Mode;
  score: number;
  time: number;
  level: number;
  levelName: string;
  progress: number;
  left: number;
  kmh: number;
  drift: { pts: number; mult: number; angle: number; keep: number } | null;
  wipers: 0 | 1 | 2;
  blocked: boolean;
  /** Driven distance, run clock, engine, gear and the bend coming up. */
  metres: number;
  elapsed: number;
  rpm: number;
  gear: number;
  manual: boolean;
  high: boolean;
  muted: boolean;
  turn: { dir: number; dist: number; rec: number } | null;
  radio: HudRadio;
  note: Note | null;
  toast: Note | null;
  tip: string | null;
  result: Result | null;
  px: number;
}

export interface Saved {
  best: number;
  open: number;
  radio: number;
  engine: number;
  radioOn: boolean;
  fine: boolean;
  /** Picture quality step, -1 for the automatic choice. */
  quality: number;
}

const KEY = 'zhiguli.v2';
const LEGACY_KEY = 'zhiguli.v1';
const H = 1 / 120;

export function load(): Saved {
  const d: Saved = { best: 0, open: 0, radio: 0.75, engine: 0.7, radioOn: true, fine: true, quality: -1 };
  try {
    const old = JSON.parse(localStorage.getItem(LEGACY_KEY) ?? '{}');
    const cur = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    return { ...d, best: old.best ?? 0, open: old.open ?? 0, ...cur };
  } catch {
    return d;
  }
}

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export class Game {
  readonly input = new Input();
  readonly sound: Sound;
  saved = load();
  hud: Hud;
  /** Set by UI so pressing M or tapping «СВОЯ» on the 3D radio can open the file picker. */
  onPickMusic: (() => void) | null = null;

  private readonly renderer: THREE.WebGLRenderer;
  private readonly u = makeWorldUniforms();
  private readonly world: World;
  private readonly pipe: Pipeline;
  private readonly cabin: Cabin;
  private readonly cam = new THREE.PerspectiveCamera(58, 16 / 9, 0.4, 700);
  private readonly rear = new THREE.PerspectiveCamera(15, 3.7, 0.4, 500);
  private readonly snow = new Snow(this.u);
  private readonly spray = new Spray(this.u);
  private readonly glows = new Glows(this.u);
  private readonly traffic: Traffic;
  private road!: Road;
  private readonly car = new Car();

  private raf = 0;
  private slow = 0;
  private frames = 0;
  private settle = 1;
  /** Index into QUALITY. */
  private level3d = 0;
  private before = 0;
  private tried = 0;
  private fixed = false;
  private manualQ = false;
  /** Pointer look-around, in units of the screen. */
  private mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  private high = false;
  private size = '';
  private dt = 0;
  private last = 0;
  private acc = 0;
  private clock = 0;
  private frameNo = 0;
  private hudAt = 0;
  private readonly subs = new Set<() => void>();
  private notes = 0;

  // Run state
  private phase: Phase = 'menu';
  private mode: Mode = 'timed';
  /** Second mode: snow rally off-road on the bumps. */
  private offroad = false;
  private first = 0;
  private level = 0;
  private score = 0;
  private time = 0;
  private given = 1;
  private rolling = false;
  private t0 = 0;
  private odo = 0;
  private lit = 0;
  private running = false;
  private power = 0;
  private heatVal = 0.15;
  private bestDrift = 0;
  private bestAngle = 0;
  private stuck = 0;
  private reachT = 0;
  private reach: Reach = 'none';
  private lastGear = 1;
  private overAt = 0;
  private fade = 0;
  private readonly tips = new Set<string>();
  private drift = { on: false, pts: 0, time: 0, mult: 1, dir: 0, links: 0, grace: 0, angle: 0 };

  private env = { snow: 0.25, fog: 330, dusk: 1, wind: 0, aurora: 0 };

  // Camera rig
  private look = 0;
  private wheel = 0;
  private shake = 0;
  /** Body on its springs: height, speed, acceleration, and the hardest knock of this frame. */
  private readonly susp = { y: 0, v: 0, a: 0, peak: 0 };
  private rattled = 0;
  private readonly body = { y: 0, pitch: 0, roll: 0 };
  private readonly head = { x: 0, z: 0, roll: 0 };
  private readonly mCar = new THREE.Matrix4();
  private readonly mTmp = new THREE.Matrix4();
  private readonly mInv = new THREE.Matrix4();
  private readonly eu = new THREE.Euler(0, 0, 0, 'YXZ');
  private readonly q = new THREE.Quaternion();
  private readonly v = new THREE.Vector3();
  private readonly one = new THREE.Vector3(1, 1, 1);
  private baseYaw = 0;
  private titled = -1;
  private onAir = '';
  private hudPx = 2;

  constructor(private readonly canvas: HTMLCanvasElement, art: Assets) {
    THREE.ColorManagement.enabled = false;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
    this.renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    this.renderer.autoClear = false;
    this.renderer.setPixelRatio(1);
    this.pipe = new Pipeline(this.renderer, this.u);
    this.world = new World(this.u, art);

    this.sound = new Sound(this.saved);
    this.sound.setChangeListener(() => {
      this.publish({ radio: { ...this.sound.info(), stamp: this.clock || 0.01 } });
    });
    this.cabin = new Cabin(art, this.pipe.mirror.texture, this.u, { value: this.mCar }, { value: this.cam.position });
    this.cabin.glass.onTurn = () => this.sound.wiperTurn();
    this.cabin.scene.add(this.pipe.pane);
    const g = this.pipe.glass;
    g.tMask.value = this.cabin.glass.tex;
    g.tFrost.value = art.frost;
    g.uPiv.value.set(PIVOTS[0][0], PIVOTS[0][1], PIVOTS[1][0], PIVOTS[1][1]);
    g.uBlade.value.set(BLADE[0], BLADE[1]);

    const lacquer = propMaterial(this.u, art.photo, true);
    this.traffic = new Traffic(this.world.photoMat, lacquer, propMaterial(this.u, this.world.props.tex, true), this.world.props.white);
    this.world.setParked(this.traffic.parked, lacquer);
    this.world.scene.add(this.snow.mesh, this.spray.mesh, this.glows.mesh, this.traffic.group);

    this.hud = {
      phase: 'menu',
      mode: 'timed',
      score: 0,
      time: 0,
      level: 0,
      levelName: levelSpec(0).name,
      progress: 0,
      left: 0,
      kmh: 0,
      drift: null,
      wipers: 0,
      blocked: false,
      metres: 0,
      elapsed: 0,
      rpm: 0,
      gear: 1,
      manual: false,
      high: false,
      muted: false,
      turn: null,
      radio: { ...this.sound.info(), stamp: 0 },
      note: null,
      toast: null,
      tip: null,
      result: null,
      px: 2,
    };
    this.input.onAction = this.act;
    document.addEventListener('visibilitychange', this.away);
    if (this.saved.quality >= 0 && this.saved.quality < QUALITY.length) {
      this.level3d = this.saved.quality;
      this.manualQ = true;
    }
    this.canvas.addEventListener('pointermove', this.pointerLook);
    this.menu(0);
    this.resize();
  }

  private pointerLook = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || this.phase !== 'drive') return;
    const r = this.canvas.getBoundingClientRect();
    this.mouse.tx = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
    this.mouse.ty = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1);
  };

  private away = () => {
    if (document.hidden) this.pause();
  };

  // -------------------------------------------------------------------------
  // Store for the interface
  // -------------------------------------------------------------------------

  subscribe = (f: () => void) => {
    this.subs.add(f);
    return () => this.subs.delete(f);
  };

  snapshot = () => this.hud;

  private publish(p: Partial<Hud> = {}) {
    const span = this.road.spans.find((q) => q.lvl === this.level);
    const d = this.drift;
    let turn: { dir: number; dist: number; rec: number } | null = null;
    for (const b of this.road.bends) {
      const d = b.s0 - this.car.s;
      if (d <= 0) continue;
      if (d > 460) break;
      turn = { dir: b.k > 0 ? 1 : -1, dist: Math.round(d), rec: Math.round(Math.sqrt((0.62 * 9.81) / Math.abs(b.k)) * 3.6) };
      break;
    }
    this.hud = {
      ...this.hud,
      turn,
      metres: Math.round(this.odo),
      elapsed: this.phase === 'menu' ? 0 : Math.max(0, this.clock - this.t0),
      rpm: this.running ? this.car.rpm : 0,
      gear: this.car.gear,
      manual: this.car.manual !== null,
      high: this.high,
      muted: this.sound.muted,
      phase: this.phase,
      mode: this.mode,
      score: Math.round(this.score),
      time: Math.max(0, this.time),
      level: this.level,
      levelName: levelSpec(this.level).name,
      progress: span ? clamp((this.car.s - span.s0) / (span.s1 - span.s0), 0, 1) : 0,
      left: span ? Math.max(0, span.s1 - this.car.s) : 0,
      kmh: this.car.speed * 3.6,
      drift: d.on ? { pts: Math.round(d.pts), mult: d.mult, angle: Math.round(d.angle / DEG), keep: clamp(d.grace / 0.8, 0, 1) } : null,
      wipers: this.cabin.glass.mode,
      radio: p.radio ?? { ...this.sound.info(), stamp: this.hud.radio.stamp },
      note: this.hud.note && this.hud.note.until > this.clock ? this.hud.note : null,
      toast: this.hud.toast && this.hud.toast.until > this.clock ? this.hud.toast : null,
      px: this.hudPx,
      ...p,
    };
    for (const f of this.subs) f();
  }

  private save(p: Partial<Saved>) {
    this.saved = { ...this.saved, ...p };
    try {
      localStorage.setItem(KEY, JSON.stringify(this.saved));
    } catch {
      /* private mode */
    }
  }

  private note(kind: Note['kind'], title: string, sub: string | undefined, secs: number) {
    const n: Note = { id: ++this.notes, kind, title, sub, until: this.clock + secs };
    if (kind === 'level') this.hud.note = n;
    else this.hud.toast = n;
  }

  // -------------------------------------------------------------------------
  // Flow
  // -------------------------------------------------------------------------

  menu(level = this.first, wild = false) {
    this.offroad = wild;
    this.phase = 'menu';
    this.build(level);
    this.running = false;
    this.power = 0;
    this.heatVal = 0.15;
    this.cabin.glass.mode = 0;
    this.cabin.glass.clear();
    this.title();
    this.sound.engineOff();
    this.publish({ result: null, note: null, toast: null, tip: null });
  }

  private title() {
    const k = smooth(0.75, 1.45, this.cam.aspect);
    this.titled = k;
    this.cabin.glass.frost('ЖИГУЛИ', lerp(0.145, 0.105, k), lerp(0.4, 0.44, k), lerp(0.56, 0.52, k), 0.81);
  }

  private build(level: number) {
    const seed = (Math.random() * 1e9) | 0;
    this.first = this.level = level;
    this.road = new Road(seed, level);
    this.road.wild = this.offroad;
    this.world.reset(this.road);
    this.car.place(this.road, 0);
    this.traffic.reset(seed, 0);
    this.spray.clear();
    this.cabin.reset();
    const l = levelSpec(level);
    this.env = { snow: l.snow, fog: l.fog, dusk: l.dusk, wind: l.wind, aurora: l.aurora };
    this.weather();
    this.world.update(this.car.x, this.car.z, 0, 400);
    this.score = this.odo = this.bestDrift = this.bestAngle = this.stuck = 0;
    this.time = this.given = l.time;
    this.rolling = false;
    this.look = this.wheel = this.shake = 0;
    this.susp.y = this.susp.v = this.susp.a = this.susp.peak = 0;
    this.lastGear = 1;
    this.resetDrift();
    this.body.y = this.road.at(0).y;
    this.fade = 0;
  }

  start(level: number, mode: Mode) {
    this.mode = mode;
    this.offroad = mode === 'timed';
    (document.activeElement as HTMLElement | null)?.blur?.();
    if (this.phase !== 'menu' || level !== this.first || this.road.wild !== this.offroad) this.menu(level, this.offroad);
    this.phase = 'starting';
    this.t0 = this.clock;
    this.sound.wake();
    this.sound.starter();
    this.publish({ result: null });
  }

  restart() {
    this.start(this.first, this.mode);
  }

  pause() {
    if (this.phase !== 'drive') return;
    this.phase = 'paused';
    this.input.drop();
    this.sound.hush(true);
    this.publish();
  }

  resume() {
    if (this.phase !== 'paused') return;
    this.phase = 'drive';
    (document.activeElement as HTMLElement | null)?.blur?.();
    this.sound.hush(false);
    this.publish();
  }

  private finish() {
    this.phase = 'over';
    this.overAt = this.clock;
    this.running = false;
    this.bankDrift();
    this.sound.stall();
    const best = this.score > this.saved.best;
    if (best) this.save({ best: Math.round(this.score) });
    this.publish({
      note: null,
      toast: null,
      tip: null,
      result: {
        score: Math.round(this.score),
        best,
        metres: Math.round(this.odo),
        drift: Math.round(this.bestDrift),
        angle: Math.round(this.bestAngle / DEG),
        level: this.level,
        levelName: levelSpec(this.level).name,
      },
    });
  }

  /** Loads user MP3 / WAV / OGG / M4A / FLAC files into the 1-DIN stereo. */
  loadMusic(files: FileList | File[]) {
    const count = this.sound.loadFiles(files);
    if (!count) return;
    this.save({ radioOn: true });
    if (this.phase === 'drive') this.grab('radio', 0.65);
    this.tips.add('radio');
    const info = this.sound.info();
    if (this.phase === 'drive') {
      this.note('bonus', 'Своя музыка включена', info.song, 2.5);
    }
    this.publish({ radio: { ...info, stamp: this.clock || 0.01 } });
  }

  /** Whether the playlist plays in random order. */
  get shuffle() {
    return this.sound.shuffle;
  }

  /** Switch the head unit on or off. Switching on with an empty player opens the file picker. */
  setRadioMode(mode: 'off' | 'user') {
    if (mode === 'user' && this.sound.tracks.length === 0) {
      this.onPickMusic?.();
      return;
    }
    if (this.phase === 'drive') this.grab('radio', 0.55);
    this.sound.setMode(mode);
    this.save({ radioOn: this.sound.on });
    this.tips.add('radio');
    this.publish({ radio: { ...this.sound.info(), stamp: this.clock || 0.01 } });
  }

  act = (a: Action) => {
    switch (a) {
      case 'pause':
        if (this.phase === 'paused') this.resume();
        else this.pause();
        break;
      case 'start':
        if (this.phase === 'menu') this.start(this.first, this.mode);
        else if (this.phase === 'over' && this.clock - this.overAt > 1) this.restart();
        else if (this.phase === 'paused') this.resume();
        break;
      case 'wipers':
        if (this.phase !== 'drive') break;
        this.cabin.glass.mode = ((this.cabin.glass.mode + 1) % 3) as 0 | 1 | 2;
        this.sound.click();
        this.tips.add('wipers');
        break;
      case 'radio':
      case 'radioBack':
        if (this.sound.tracks.length === 0) {
          this.onPickMusic?.();
          break;
        }
        if (this.phase === 'drive') this.grab('radio', 0.58);
        if (a === 'radio') this.sound.next();
        else this.sound.prev();
        this.save({ radioOn: this.sound.on });
        this.tips.add('radio');
        this.publish({ radio: { ...this.sound.info(), stamp: this.clock || 0.01 } });
        break;
      case 'gearUp':
      case 'gearDown': {
        if (this.phase !== 'drive') break;
        const base = this.car.manual ?? this.car.gear;
        const g = clamp(base + (a === 'gearUp' ? 1 : -1), 1, 5);
        this.car.manual = g;
        this.sound.click();
        this.note('bonus', `Передача ${g}`, 'ручная КПП · Q / E', 1.3);
        this.tips.add('gear');
        break;
      }
      case 'high':
        this.high = !this.high;
        this.sound.click();
        this.tips.add('high');
        break;
      case 'restart':
        if (this.phase !== 'menu') this.start(this.first, this.mode);
        break;
      case 'power':
        if (this.phase === 'drive') this.grab('radio', 0.55);
        this.sound.toggle();
        this.save({ radioOn: this.sound.on });
        this.tips.add('radio');
        this.publish({ radio: { ...this.sound.info(), stamp: this.clock || 0.01 } });
        break;
      case 'musicMode':
        this.setRadioMode(this.sound.on ? 'off' : 'user');
        break;
      case 'shuffle':
        this.sound.setShuffle(!this.sound.shuffle);
        this.publish({ radio: { ...this.sound.info(), stamp: this.clock || 0.01 } });
        break;
      case 'louder':
      case 'quieter':
        this.volume('radio', clamp(this.saved.radio + (a === 'louder' ? 0.1 : -0.1), 0, 1));
        this.publish({ radio: { ...this.sound.info(), stamp: this.clock || 0.01 } });
        break;
    }
    this.publish();
  };

  /** Picture quality picked by the driver; -1 hands the choice back to the monitor. */
  setQuality(i: number) {
    this.manualQ = i >= 0;
    this.level3d = clamp(i, 0, QUALITY.length - 1);
    this.save({ quality: this.manualQ ? i : -1 });
    this.size = '';
    this.resize();
    this.publish();
  }

  setGearMode(auto: boolean) {
    this.car.manual = auto ? null : this.car.gear;
    this.publish();
  }

  toggleSound() {
    this.sound.setMuted(!this.sound.muted);
    this.publish();
  }

  /** One frame straight to a picture, the way a dash cam would. */
  grabFrame(): string {
    this.render();
    return this.canvas.toDataURL('image/png');
  }

  volume(which: 'radio' | 'engine', v: number) {
    this.save({ [which]: v });
    this.sound.setVolume(which, v);
    this.publish();
  }

  setFine(fine: boolean) {
    this.save({ fine });
    this.resize();
    this.publish();
  }

  private grab(what: Exclude<Reach, 'none'>, secs: number) {
    this.reach = what;
    this.reachT = secs;
  }

  /** Click or tap directly on the 3D 1-DIN stereo in the VAZ-2107 center console. */
  tap(clientX: number, clientY: number, test = false): boolean {
    if (this.phase !== 'drive' && this.phase !== 'menu') return false;
    const r = this.canvas.getBoundingClientRect();
    const p = new THREE.Vector2(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
    const ray = new THREE.Raycaster();
    ray.setFromCamera(p, this.cabin.cam);
    const hit = ray.intersectObject(this.cabin.radioFace)[0];
    if (!hit) return false;
    if (!test) {
      const u = hit.uv?.x ?? 0.5;
      if (u < 0.24) this.act('power');
      else if (u < 0.44) this.act('radioBack');
      else if (u < 0.62) this.act('radio');
      else if (u < 0.8) this.act('shuffle');
      else this.setRadioMode('user');
    }
    return true;
  }

  // -------------------------------------------------------------------------
  // Rules
  // -------------------------------------------------------------------------

  private resetDrift() {
    this.drift = { on: false, pts: 0, time: 0, mult: 1, dir: 0, links: 0, grace: 0, angle: 0 };
  }

  private bankDrift() {
    const d = this.drift;
    const total = Math.round(d.pts * d.mult);
    this.resetDrift();
    if (total < 80) return;
    this.score += total;
    this.bestDrift = Math.max(this.bestDrift, total);
    const secs = this.mode === 'timed' ? Math.min(5, Math.floor(total / 1000)) : 0;
    this.time += secs;
    const word = total > 12000 ? 'Легенда' : total > 6000 ? 'Ямщик!' : total > 2800 ? 'Мастер' : total > 1000 ? 'Красиво' : 'Есть боком';
    this.note('drift', `${word} +${total.toLocaleString('ru-RU')}`, secs ? `+${secs} с` : undefined, 2);
    this.sound.ding(Math.min(4, Math.floor(total / 1200)));
  }

  private loseDrift(title: string) {
    const lost = Math.round(this.drift.pts * this.drift.mult);
    this.resetDrift();
    this.note('bad', title, lost > 80 ? `занос сгорел: ${lost.toLocaleString('ru-RU')}` : undefined, 1.8);
  }

  private rules(dt: number, c: Controls) {
    const { car } = this;
    const span = this.road.spans.find((q) => q.lvl === this.level);

    if (!this.rolling && (c.gas > 0 || this.clock - this.t0 > 7)) this.rolling = true;
    if (this.rolling && this.mode === 'timed') this.time -= dt;
    const gone = Math.max(0, car.u) * dt;
    this.odo += gone;
    this.score += gone;

    const d = this.drift;
    const a = Math.abs(car.slip);
    if (a > (d.on ? 0.2 : 0.27) && car.speed > 6.5 && car.u > 1 && car.bank < 0.35) {
      const dir = Math.sign(car.slip);
      if (!d.on) {
        d.on = true;
        d.dir = dir;
      }
      if (dir !== d.dir && a > 0.27) {
        d.dir = dir;
        d.links++;
      }
      d.time += dt;
      d.grace = 0.8;
      d.angle = a;
      d.pts += car.speed * (a / DEG) * dt * 0.62;
      d.mult = Math.min(8, 1 + d.links + Math.floor(d.time / 4));
      if (car.speed > 8) this.bestAngle = Math.max(this.bestAngle, Math.min(a, 1.4));
    } else if (d.on) {
      d.grace -= dt;
      d.angle = a;
      if (d.grace <= 0) this.bankDrift();
    }

    if (car.hit > 2.2) {
      const k = clamp(car.hit / 8, 0.25, 1.3);
      this.cabin.glass.splash(k, car.hitSide);
      this.shake = Math.max(this.shake, k);
      this.cabin.jolt(k);
      this.sound.bank(k);
      this.throwSnow(k, car.hitSide);
      if (car.hit > 3.4 && this.drift.on) this.loseDrift('В сугроб');
    }
    car.hit = 0;

    if (span && car.s >= span.s1) {
      this.level++;
      const l = levelSpec(this.level);
      this.score += 1000 * this.level;
      if (this.mode === 'timed') {
        this.time = Math.min(this.time, 25) + l.time;
        this.given = this.time;
      }
      if (this.level > this.saved.open && this.level < 8) this.save({ open: this.level });
      this.note('level', `Уровень ${this.level + 1}. ${l.name}`, l.hint, 5);
      this.sound.checkpoint();
    }

    const off = Math.abs(wrapPi(car.h - this.road.at(car.s).h));
    if ((car.speed < 1.6 && c.gas > 0 && (car.bank > 0.15 || off > 1.3)) || off > 2.3) this.stuck += dt;
    else this.stuck = 0;
    if (this.stuck > 1.6) {
      this.stuck = 0;
      const s = car.s;
      const p = this.road.at(s);
      car.place(this.road, s);
      this.body.y = p.y;
      this.fade = 0.15;
      this.resetDrift();
      this.note('bonus', 'Вытолкали на дорогу', undefined, 1.6);
    }

    if (this.mode === 'timed' && this.time <= 0) this.finish();
  }

  /** Springs: the body rides over frozen ruts, and every so often over a real pothole. */
  private suspend(dt: number) {
    const { car, susp } = this;
    const seed = this.road.seed;
    const lump = (s: number) => {
      const cell = Math.floor(s / 9);
      const h = hash2(cell, 3, seed);
      let y = (noise1(s * 1.9, 31) - 0.5) * 0.02 + (noise1(s * 0.5, 32) - 0.5) * 0.03;
      if (h < 0.32) {
        const d = (s - (cell + 0.25 + hash2(cell, 5, seed) * 0.5) * 9) / 0.5;
        y += Math.exp(-d * d) * (h < 0.1 ? -0.085 : 0.03 + h * 0.13);
      }
      return y;
    };
    const verge = car.bank > 0.05 ? (noise1(car.s * 3.1, 33) - 0.5) * 0.13 * Math.min(1, car.bank * 3) : 0;
    const roughK = this.offroad ? 2.15 : 1;
    const washboard = this.offroad ? Math.sin(car.s * 2.35) * 0.012 * smooth(2, 14, car.speed) : 0;
    const target = ((lump(car.s + 1.25) * 0.6 + lump(car.s - 1.2) * 0.4) * roughK + verge + washboard) * smooth(0.5, 5, car.speed);
    const a = 150 * (target - susp.y) - 7 * susp.v;
    susp.v += a * dt;
    susp.y += susp.v * dt;
    susp.a = a;
    susp.peak = Math.max(susp.peak, Math.abs(a));
  }

  private readonly onTraffic = (e: TrafficEvent) => {
    if (this.phase !== 'drive') return;
    if (e.type === 'crash') {
      const k = clamp(e.power / 14, 0.35, 1.5);
      this.shake = Math.max(this.shake, k * 1.3);
      this.cabin.jolt(k * 1.6);
      this.cabin.glass.splash(k * 0.7, 0);
      this.sound.crash(k, e.kind === 'moose');
      this.loseDrift(e.kind === 'moose' ? 'Лось!' : 'Приехали');
      if (this.mode === 'timed') this.time -= 3;
    } else if (e.type === 'near') {
      this.score += 300;
      this.note('bonus', 'Впритирку +300', undefined, 1.5);
      this.sound.swish();
    } else {
      this.score += 200;
      this.tips.add('horn');
      this.note('bonus', 'Лось ушёл +200', undefined, 1.6);
    }
  };

  private tip(): string | null {
    const touch = matchMedia('(pointer: coarse)').matches;
    if (this.phase !== 'drive') return null;
    const run = this.clock - this.t0;
    if (!this.rolling) return touch ? 'Газ справа, руль слева' : 'Газ: ↑ или W. Руль: ← → или A D';
    if (this.cabin.glass.mode === 0 && this.cabin.glass.blocked() > 0.3) return touch ? 'Включи дворники' : 'Дворники: E';
    if (!this.tips.has('horn') && this.traffic.ahead(this.car, 'moose', 70)) return touch ? 'Посигналь лосю' : 'Лось! Сигнал: H';
    if (this.first === 0 && this.level === 0 && run > 7 && run < 13 && this.bestDrift === 0)
      return touch ? 'В повороте нажми «Ручник» и держи руль' : 'В повороте: пробел и руль, потом газ';
    if (this.car.manual !== null && !this.tips.has('gear') && run > 14 && run < 20)
      return touch ? 'Ручная КПП: ▲▼ справа' : 'Ручная КПП: Q — вниз, E — вверх';
    if (!this.tips.has('radio') && run > 20 && run < 26)
      return touch ? 'Магнитола сверху: своя музыка, выкл, треки' : 'Магнитола: Y/U треки, T выкл, M плеер';
    return null;
  }

  // -------------------------------------------------------------------------
  // Frame
  // -------------------------------------------------------------------------

  run() {
    this.last = performance.now();
    const loop = (now: number) => {
      this.raf = requestAnimationFrame(loop);
      const real = (now - this.last) / 1000;
      const dt = Math.min(0.1, Math.max(0, real));
      this.last = now;
      this.frame(dt);
      this.pace(real);
    };
    this.raf = requestAnimationFrame(loop);
  }

  /** Steps the picture down when the machine cannot keep up, and never back into a level that has failed. */
  private pace(real: number) {
    if (real > 0.25 || document.hidden) {
      this.slow = 0;
      this.frames = 0;
      return;
    }
    this.slow += real;
    if (++this.frames < 50) return;
    const avg = this.slow / this.frames;
    this.slow = this.frames = 0;
    if (this.settle > 0) {
      this.settle--;
      return;
    }
    const go = (n: number) => {
      this.level3d = n;
      this.settle = 1;
      this.resize();
    };
    if (this.manualQ) return;
    if (this.tried > 0) {
      // A step down that bought nothing means the display is capped, not the graphics card.
      const helped = avg < this.tried * 0.9;
      this.tried = 0;
      if (!helped) {
        this.fixed = true;
        go(this.before);
        return;
      }
    }
    if (!this.fixed && avg > 1 / 42 && this.level3d < QUALITY.length - 1) {
      this.tried = avg;
      this.before = this.level3d;
      go(Math.min(QUALITY.length - 1, this.level3d + (avg > 1 / 24 ? 2 : 1)));
    }
  }

  frame(dt: number) {
    const live = this.phase !== 'paused';
    const t = live ? dt : 0;
    this.clock += t;
    this.input.poll(dt);
    if (this.phase === 'starting') this.ignition();

    const idle = this.phase !== 'drive';
    const c: Controls = idle
      ? { steer: this.phase === 'over' ? this.input.controls.steer : 0, gas: 0, brake: this.phase === 'over' ? 0.25 : 0, hand: false }
      : this.input.controls;
    this.power = damp(this.power, this.running ? 1 : 0, 6, t);
    const menuPower = this.phase === 'menu' && this.sound.parkedListen && this.sound.on ? 0.35 : 0;
    this.lit = damp(
      this.lit,
      this.phase === 'menu' ? menuPower : this.phase === 'starting' && this.clock - this.t0 < 0.25 ? 0 : this.phase === 'starting' && !this.running ? 0.48 : 1,
      9,
      t,
    );
    this.heatVal = damp(this.heatVal, this.running ? 0.52 : 0.16, 0.25, t);

    if (this.phase !== 'menu' && live) {
      const gust = this.env.wind * (1.1 + 1.5 * (noise1(this.clock * 0.35, 5) - 0.5) + 1.6 * smooth(0.6, 0.85, noise1(this.clock * 0.7, 6)));
      const side = Math.cos(this.car.h - 0.5) * gust * 1.15 * smooth(4, 14, this.car.speed);
      this.acc += t;
      while (this.acc >= H) {
        this.car.step(H, c, this.road, side, this.power);
        this.suspend(H);
        this.acc -= H;
      }
      const hit = this.susp.peak;
      this.susp.peak = 0;
      if (hit > 5 && this.clock - this.rattled > 0.16) {
        this.rattled = this.clock;
        const k = clamp((hit - 5) / 9, 0.15, 1);
        if (this.phase === 'drive') this.sound.rattle(k);
        this.cabin.jolt(k * 0.4);
        this.shake = Math.max(this.shake, k * 0.1);
      }
    }
    if (this.phase === 'drive') this.rules(dt, c);
    if (live) this.traffic.update(this.phase === 'menu' ? 0 : t, this.car, this.road, this.input.horn && this.phase === 'drive', this.u.uFog.value, this.onTraffic);

    this.climate(t);
    this.rig(t, c);
    this.world.update(this.car.x, this.car.z, this.car.s, 2);
    this.wheelSpray(t);
    this.spray.update(t);
    const fall = this.phase === 'menu' ? 0 : this.env.snow;
    if (live) this.cabin.glass.update(t, fall, this.car.speed);
    this.lights();

    if (this.reachT > 0) this.reachT -= t;
    else this.reach = 'none';
    if (this.car.gear !== this.lastGear) {
      if (this.phase === 'drive' && this.reach === 'none' && Math.abs(this.car.slip) < 0.16 && Math.abs(c.steer) < 0.3) this.grab('gear', 0.32);
      this.lastGear = this.car.gear;
    }

    const l = levelSpec(this.level);
    const span = this.road.spans.find((q) => q.lvl === this.level);
    const mins = l.clock[1] + (span ? clamp((this.car.s - span.s0) / (span.s1 - span.s0), 0, 1) * 20 : 0);
    const hh = (l.clock[0] + Math.floor(mins / 60)) % 24;

    this.cabin.trackDuration = this.sound.tracks[this.sound.trackIndex]?.duration ?? 0;
    this.cabin.shuffled = this.sound.shuffle;
    this.cabin.setRadio(this.sound.face(), this.sound.position(), dt);
    this.cabin.update(t, {
      wheel: this.wheel,
      kmh: this.car.speed * 3.6,
      rpm: this.running ? this.car.rpm : 0,
      gas: c.gas,
      gear: this.car.gear,
      odo: this.odo,
      hand: c.hand,
      wipers: this.cabin.glass.mode,
      starting: this.phase === 'starting',
      fuel: this.mode === 'free' ? 0.8 : clamp(this.time / Math.max(1, this.given), 0, 1),
      heat: this.heatVal,
      ax: this.car.ax,
      ay: this.car.ay,
      lit: this.lit,
      clockH: hh,
      clockM: mins % 60,
      reach: c.hand ? 'brake' : this.reach,
      bump: live ? this.susp.a : 0,
      time: this.clock,
    });

    this.sound.update(dt, {
      running: this.running && live,
      rpm: this.car.rpm,
      gas: c.gas,
      speed: live ? this.car.speed : 0,
      slip: this.car.slip,
      bank: this.car.bank,
      ice: this.car.onIce,
      wiper: live ? this.cabin.glass.motion : 0,
      horn: this.input.horn && this.phase === 'drive',
      wind: this.env.wind * 0.6 + this.env.snow * 0.4,
      play: this.phase !== 'menu' && this.lit > 0.55,
    });

    this.fade = Math.min(1, this.fade + dt * (this.phase === 'menu' ? 0.9 : 2.2));
    this.pipe.final.uniforms.uTime.value = this.clock;
    this.dt = t;
    this.render();

    if (this.clock - this.hudAt > 0.08 || !live) {
      this.hudAt = this.clock;
      if (live) {
        const song = this.sound.info().song;
        const fresh = song !== this.onAir && this.phase === 'drive' && this.sound.on;
        this.onAir = song;
        this.publish({
          tip: this.tip(),
          blocked: this.cabin.glass.blocked() > 0.3,
          ...(fresh ? { radio: { ...this.sound.info(), stamp: this.clock } } : {}),
        });
      }
    }
    this.frameNo++;
  }

  private ignition() {
    const t = this.clock - this.t0;
    const g = this.cabin.glass;
    if (!this.running && t > 1.15) {
      this.running = true;
      this.shake = 0.35;
      this.car.rpm = 2100;
      this.sound.engineOn();
      g.mode = 2;
    }
    if (t > 2.7) {
      g.mode = 1;
      this.phase = 'drive';
      this.t0 = this.clock;
      const l = levelSpec(this.level);
      this.note('level', `Уровень ${this.level + 1}. ${l.name}`, l.hint, 4.5);
      if (this.sound.on) this.hud.radio = { ...this.sound.info(), stamp: this.clock };
      this.publish();
    }
  }

  private climate(dt: number) {
    const l = levelSpec(this.level);
    const e = this.env;
    e.snow = damp(e.snow, l.snow, 0.35, dt);
    e.fog = damp(e.fog, l.fog, 0.35, dt);
    e.dusk = damp(e.dusk, l.dusk, 0.3, dt);
    e.wind = damp(e.wind, l.wind, 0.4, dt);
    e.aurora = damp(e.aurora, l.aurora, 0.25, dt);
    this.weather();
  }

  private weather() {
    const { u, env: e } = this;
    const p = paletteAt(e.dusk);
    const set = (t: { value: THREE.Vector3 }, c: RGB) => t.value.set(c[0], c[1], c[2]);
    set(u.uTop, p.top);
    set(u.uMid, p.mid);
    set(u.uHor, p.hor);
    set(u.uGlow, p.glow);
    set(u.uUp, p.up);
    set(u.uDn, p.dn);
    u.uFog.value = e.fog;
    u.uAurora.value = e.aurora;
    u.uDusk.value = e.dusk;
    u.uBlow.value = clamp(e.wind * 0.9, 0, 1);
    this.snow.density = e.snow;

    // The same evening as it comes in through the windows. Snow lit by our own lamps adds a warm glow from below.
    const c = this.cabin.u;
    const head = this.u.uHead.value / 150;
    c.uSkyF.value.set(p.mid[0] * 0.62 + p.hor[0] * 0.5 + 0.0016, p.mid[1] * 0.62 + p.hor[1] * 0.5 + 0.0018, p.mid[2] * 0.6 + p.hor[2] * 0.48 + 0.0026);
    c.uSkyS.value.copy(c.uSkyF.value).multiplyScalar(0.8);
    c.uRoadF.value.set(p.up[0] * 0.34 + 0.062 * head, p.up[1] * 0.34 + 0.05 * head, p.up[2] * 0.34 + 0.035 * head);
    c.uRoadS.value.set(p.up[0] * 0.3 + 0.008 * head, p.up[1] * 0.3 + 0.007 * head, p.up[2] * 0.3 + 0.005 * head);
    c.uOutU.value.copy(u.uUp.value);
    c.uOutD.value.copy(u.uDn.value);
    // Eyes get used to the dark cabin, so it is kept a stop or so above what a meter would say.
    c.uDark.value.set(p.up[0] * 0.26 + 0.0042 + 0.014 * head, p.up[1] * 0.25 + 0.0044 + 0.013 * head, p.up[2] * 0.22 + 0.0052 + 0.011 * head);
    this.pipe.final.uniforms.uExposure.value = lerp(1.36, 1.14, e.dusk);
  }

  private rig(dt: number, c: Controls) {
    const { car, road, body, head } = this;
    const p = road.at(car.s);
    const calm = reduced() ? 0.25 : 1;

    const over = Math.abs(car.t) - p.w;
    const lift = over > -0.3 ? smooth(-0.3, 1.3, over) * (car.t < 0 ? p.bl : p.br) * 0.75 : 0;
    const rough = this.susp.y * calm;
    body.y = damp(body.y, p.y + lift, 16, dt);
    if (Math.abs(body.y - p.y) > 2) body.y = p.y + lift;
    const slope = Math.atan((road.at(car.s + 1.5).y - road.at(car.s - 1.5).y) / 3);
    const turn = wrapPi(car.h - p.h);
    const tilt = lift > 0 ? lift * Math.sign(car.t) * 0.22 : 0;
    body.pitch = damp(body.pitch, slope * Math.cos(turn) + car.ax * 0.0075 - this.susp.v * 0.012, 7, dt);
    body.roll = damp(body.roll, slope * Math.sin(turn) + tilt - car.ay * 0.011, 6, dt);

    this.shake = damp(this.shake, 0, 4.2, dt);
    const buzz = this.running ? 0.0005 : this.phase === 'starting' && this.clock - this.t0 > 0.2 ? 0.003 : 0;
    const n = (k: number) => (noise1(this.clock * 31 + k * 17, k) - 0.5) * 2;
    const jx = n(1) * (buzz + this.shake * 0.032) * calm;
    const jy = n(2) * (buzz * 1.4 + this.shake * 0.04) * calm;

    this.eu.set(body.pitch, car.h, body.roll);
    this.q.setFromEuler(this.eu);
    this.mCar.compose(this.v.set(car.x, body.y + rough, car.z), this.q, this.one);

    let want = 0;
    if (car.speed > 3 && car.u > 0) {
      const q = road.point(car.s + 7 + car.speed * 0.85, 0);
      const aim = wrapPi(Math.atan2(-(q.x - car.x), -(q.z - car.z)) - car.h);
      want = clamp(aim * 0.36 + car.slip * 0.24, -0.62, 0.62);
    }
    this.look = damp(this.look, want, 4.2, dt);
    head.x = damp(head.x, clamp(car.ay * 0.007, -0.045, 0.045) * calm, 6, dt);
    head.z = damp(head.z, clamp(car.ax * 0.0055, -0.03, 0.025) * calm, 6, dt);
    head.roll = damp(head.roll, (-body.roll * 0.35 + this.look * 0.042) * calm, 6, dt);

    const breathe = this.phase === 'menu' ? Math.sin(this.clock * 0.9) * 0.002 * calm : 0;
    const drift = this.phase === 'menu' ? Math.sin(this.clock * 0.23) * 0.012 * calm : 0;
    this.mouse.x = damp(this.mouse.x, this.mouse.tx, 4.5, dt);
    this.mouse.y = damp(this.mouse.y, this.mouse.ty, 4.5, dt);
    const cc = this.cabin.cam;
    cc.position.set(EYE.x + head.x + jx - this.look * 0.045, EYE.y + jy + breathe + clamp(-this.susp.a * 0.0006, -0.02, 0.02) * calm, EYE.z + head.z);
    cc.rotation.set(clamp(-0.172 + jy * 0.32 - Math.abs(this.look) * 0.02 - this.mouse.y * 0.24 * calm, -0.42, 0.14), clamp(this.look + this.baseYaw + drift + this.mouse.x * 0.52 * calm, -0.7, 0.7), head.roll + jx * 0.3, 'YXZ');
    cc.updateMatrix();
    cc.updateMatrixWorld();

    this.mTmp.multiplyMatrices(this.mCar, cc.matrix);
    this.mTmp.decompose(this.cam.position, this.cam.quaternion, this.v);
    this.cam.updateMatrixWorld();

    this.eu.set(-0.045, Math.PI, 0);
    this.q.setFromEuler(this.eu);
    this.mTmp.compose(this.v.set(0, 1.16, 1.0), this.q, this.one).premultiply(this.mCar);
    this.mTmp.decompose(this.rear.position, this.rear.quaternion, this.v);
    this.rear.updateMatrixWorld();

    this.wheel = damp(this.wheel, car.steer * 5.4, 15, dt);
    if (this.phase === 'menu') this.wheel = 0;

    const windX = 1.2 + this.env.wind * 6.5;
    const u = this.u;
    u.uTime.value = this.clock;
    u.uDrift.value.x += windX * dt;
    u.uDrift.value.y -= (1.5 + this.env.snow * 0.9) * dt;
    u.uDrift.value.z += 0.5 * dt;
    u.uRel.value.set(windX - car.vx, -1.9, 0.5 - car.vz);
    void c;
  }

  private lights() {
    const { u, car, cabin, glows } = this;
    const e = this.mCar.elements;
    const on = this.phase === 'menu' ? 0 : this.lit * (this.running ? 1 : 0.35);
    u.uHead.value = on * lerp(165, 140, this.env.dusk) * (this.high ? 1.9 : 1);
    u.uHR.value.set(e[0], e[1], e[2]);
    u.uHU.value.set(e[4], e[5], e[6]);
    u.uHF.value.set(-e[8], -e[9], -e[10]);
    u.uHP.value.set(car.x, this.body.y, car.z).addScaledVector(u.uHF.value, 2.1).addScaledVector(u.uHU.value, 0.64);

    let slot = 0;
    const put = (p: number[], col: RGB, k: number, rad: number, dir: number[], cone: number) => {
      u.uLP.value[slot].set(p[0], p[1], p[2]);
      u.uLC.value[slot].set(col[0] * k, col[1] * k, col[2] * k, rad);
      u.uLD.value[slot].set(dir[0], dir[1], dir[2], cone);
      slot++;
    };
    glows.begin();
    const near: { l: Lamp; d: number; w: number }[] = [];
    const ahead = (x: number, z: number) => (x - car.x) * u.uHF.value.x + (z - car.z) * u.uHF.value.z > -12;
    for (const s of this.world.visible()) {
      for (const l of s.lamps) {
        const d = Math.hypot(l.x - car.x, l.z - car.z);
        near.push({ l, d, w: ((ahead(l.x, l.z) ? 1 : 0.3) * l.col[0]) / (d * d + 60) });
      }
      for (const g of s.glows) glows.add(g.x, g.y, g.z, g.size, g.col[0], g.col[1], g.col[2]);
    }
    near.sort((a, b) => b.w - a.w);
    for (const q of near.slice(0, 6)) put([q.l.x, q.l.y, q.l.z], q.l.col, 1 - smooth(120, 170, q.d), q.l.rad, q.l.dir, q.l.cone);
    this.traffic.lights(car, glows, 3, (p, col, rad, dir, cone) => put(p, col, 1, rad, dir, cone));
    const seen = slot;
    const stop = this.input.controls.brake > 0 && this.phase === 'drive' ? 3.2 : 1;
    const tail = this.v.set(0, 0.75, 2.4).applyMatrix4(this.mCar);
    put([tail.x, tail.y, tail.z], [1, 0.06, 0.025], stop * on, 9, [e[8], -0.2, e[10]], -0.1);
    for (; slot < NL; slot++) u.uLC.value[slot].set(0, 0, 0, 1);
    glows.end();

    // The four strongest lamps also shine into the cabin.
    this.mInv.copy(this.mCar).invert();
    const rays: { i: number; w: number }[] = [];
    for (let i = 0; i < seen; i++) {
      const L = this.v.copy(u.uLP.value[i]).sub(this.cam.position);
      const q = L.length();
      const D = u.uLD.value[i];
      const cone = smooth(D.w - 0.1, D.w + 0.35, -(L.x * D.x + L.y * D.y + L.z * D.z) / q);
      const C = u.uLC.value[i];
      const fade = Math.max(0, 1 - (q / (C.w * 1.5)) ** 2);
      rays.push({ i, w: (C.x * cone * fade) / (q * q + 1) });
    }
    rays.sort((a, b) => b.w - a.w);
    const near3 = [0, 0, 0];
    for (let k = 0; k < 4; k++) {
      const q = rays[k];
      const t = cabin.u.uXC.value[k];
      if (!q || q.w < 1e-4) {
        t.set(0, 0, 0);
        continue;
      }
      const C = u.uLC.value[q.i];
      const d2 = u.uLP.value[q.i].distanceToSquared(this.cam.position) + 1;
      const f = (q.w * d2) / Math.max(C.x, 1e-3);
      cabin.u.uXP.value[k].copy(u.uLP.value[q.i]).applyMatrix4(this.mInv);
      t.set(C.x * f, C.y * f, C.z * f).multiplyScalar(0.9);
      near3[0] += q.w;
      near3[1] += (q.w * C.y) / Math.max(C.x, 1e-3);
      near3[2] += (q.w * C.z) / Math.max(C.x, 1e-3);
    }

    const lit = this.lit;
    const c = cabin.u;
    c.uGP.value[0].set(-0.33, 0.9, -0.5);
    // One amber bulb behind the plate, bright enough to wash the hood in front of it.
    c.uGC.value[0].set(0.075 * lit, 0.036 * lit, 0.011 * lit, 0.56);
    c.uGP.value[1].set(0.07, 0.705, -0.47);
    const set = this.sound.on ? lit : 0;
    c.uGC.value[1].set(0.03 * set, 0.014 * set, 0.004 * set, 0.4);
    c.uGP.value[2].set(0.058, 0.766, -0.51);
    c.uGC.value[2].set(0.03 * lit, 0.013 * lit, 0.004 * lit, 0.24);

    // Snow stuck to the glass is lit by the sky, by street lamps and by the glow of the road.
    const g = this.pipe.glass;
    const head = u.uHead.value / 150;
    g.uGlass.value.copy(u.uUp.value).multiplyScalar(0.95);
    g.uGlass.value.x += Math.min(0.3, near3[0] * 0.34) + 0.018 * head;
    g.uGlass.value.y += Math.min(0.28, near3[1] * 0.34) + 0.0155 * head;
    g.uGlass.value.z += Math.min(0.25, near3[2] * 0.34) + 0.0115 * head;
    g.uWarm.value.set(0.035 * lit, 0.017 * lit, 0.006 * lit);
    g.uFrostK.value = damp(g.uFrostK.value, this.phase === 'menu' ? 1 : 0.16 + this.env.snow * 0.16 - this.heatVal * 0.1, 0.5, this.dt);
  }

  // -------------------------------------------------------------------------
  // Snow thrown by the car
  // -------------------------------------------------------------------------

  private wheelSpray(dt: number) {
    const { car } = this;
    if (dt <= 0 || car.speed < 4) return;
    const side = Math.min(1, Math.abs(car.v) / 7);
    const n = (side * 1.7 + car.spin * 0.8 + car.speed * 0.012 + (car.bank > 0 ? 1.4 : 0)) * dt * 60;
    const fx = -Math.sin(car.h);
    const fz = -Math.cos(car.h);
    const y = this.body.y + 0.12;
    for (let i = 0; i < n; i++) {
      if (Math.random() > n - i && i > 0) break;
      const front = Math.random() < 0.38 ? 1.3 : -1.3;
      const m = Math.random() < 0.5 ? -0.75 : 0.75;
      const x = car.x + fx * front - fz * m;
      const z = car.z + fz * front + fx * m;
      const out = Math.sign(car.v) * side * (2 + Math.random() * 3);
      this.spray.emit(
        x,
        y,
        z,
        car.vx * 0.55 + fz * -out * 0.5 + (Math.random() - 0.5) * 2,
        0.8 + Math.random() * 2.1 * (0.4 + side),
        car.vz * 0.55 + fx * out * 0.5 + (Math.random() - 0.5) * 2,
        0.16 + Math.random() * 0.3,
        0.5 + Math.random() * 0.7,
      );
    }
  }

  private throwSnow(k: number, side: number) {
    const { car } = this;
    const fx = -Math.sin(car.h);
    const fz = -Math.cos(car.h);
    for (let i = 0; i < 46 * k; i++) {
      const a = 1.4 + Math.random() * 1.6;
      const m = side * (0.2 + Math.random() * 0.9);
      this.spray.emit(
        car.x + fx * a - fz * m,
        this.body.y + 0.3 + Math.random() * 0.5,
        car.z + fz * a + fx * m,
        car.vx * 0.8 + (Math.random() - 0.5) * 5,
        2 + Math.random() * 4.5 * k,
        car.vz * 0.8 + (Math.random() - 0.5) * 5,
        0.18 + Math.random() * 0.42,
        0.6 + Math.random() * 0.8,
      );
    }
  }

  // -------------------------------------------------------------------------
  // Output
  // -------------------------------------------------------------------------

  resize = () => {
    const box = this.canvas.parentElement!.getBoundingClientRect();
    if (box.width < 2 || box.height < 2) return;
    const fine = this.saved.fine;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = Math.round(box.width * dpr);
    const Hh = Math.round(box.height * dpr);
    const q = QUALITY[this.level3d];
    const rows = fine ? Math.min(Hh, 1080) * q.scale : 310;
    const k = fine ? Hh / rows : Math.max(1, Math.round(Hh / rows));
    const w = Math.ceil(W / k);
    const h = Math.ceil(Hh / k);
    this.canvas.style.width = `${box.width}px`;
    this.canvas.style.height = `${box.height}px`;
    this.hudPx = box.height / 300;

    const key = `${W}x${Hh}:${w}x${h}:${fine}:${this.level3d}`;
    if (key !== this.size) {
      this.size = key;
      this.pipe.quality = q;
      this.renderer.setSize(W, Hh, false);
      this.pipe.resize(w, h, !fine);
      this.pipe.final.uniforms.uLines.value = !fine && k >= 2 ? 0.85 : 0;
    }

    const a = w / h;
    const wide = lerp(68, 88, smooth(0.7, 1.5, a)) * DEG;
    const v = Math.min(84, Math.max(56, (2 * Math.atan(Math.tan(wide / 2) / a)) / DEG));
    for (const c of [this.cam, this.cabin.cam]) {
      c.fov = v;
      c.aspect = a;
      c.updateProjectionMatrix();
    }
    this.baseYaw = -lerp(0.08, 0.04, smooth(0.7, 1.6, a));
    if (this.phase === 'menu' && Math.abs(smooth(0.75, 1.45, a) - this.titled) > 0.05) this.title();
    this.publish();
  };

  private render() {
    this.pipe.final.uniforms.uFade.value = smooth(0, 1, this.fade);
    this.pipe.render({
      world: this.world.scene, cabin: this.cabin.scene, cam: this.cam, cabinCam: this.cabin.cam,
      rear: this.frameNo % 2 === 0 ? this.rear : null, dt: this.dt,
    });
  }

  dispose() {
    cancelAnimationFrame(this.raf);
    document.removeEventListener('visibilitychange', this.away);
    this.canvas.removeEventListener('pointermove', this.pointerLook);
    this.input.dispose();
    this.sound.dispose();
    this.pipe.dispose();
    this.renderer.dispose();
  }
}
