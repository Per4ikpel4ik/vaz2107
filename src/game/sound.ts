import { clamp, damp, smooth } from './math';

export interface UserTrack {
  name: string;
  url: string;
  /** Seconds, 0 until the browser has read the header. */
  duration: number;
}

/** What the head unit shows on its face. */
export interface RadioFace {
  on: boolean;
  /** Whether anything is loaded at all. */
  loaded: boolean;
  volume: number;
  label: string;
  sub: string;
  bins: Uint8Array;
}

export interface SoundState {
  running: boolean;
  rpm: number;
  gas: number;
  speed: number;
  slip: number;
  bank: number;
  ice: boolean;
  wiper: number;
  horn: boolean;
  wind: number;
  /** Electrics are on (or user turned stereo on in menu). */
  play: boolean;
}

const BASE_RPM = 1500;

/** One second of a four-cylinder engine at 1500 rpm, uneven the way a carburettor is. */
function engineLoop(rate: number) {
  const cycle = Math.round(rate * 0.08);
  const cycles = 11;
  const n = cycle * cycles;
  const out = new Float32Array(n);
  const cyl = [1, 0.84, 0.95, 0.78];
  for (let c = 0; c < cycles * 4; c++) {
    const at = Math.round(c * (cycle / 4) + (Math.random() - 0.5) * rate * 0.0007);
    const amp = cyl[c % 4] * (0.88 + Math.random() * 0.2);
    for (let i = 0; i < rate * 0.05; i++) {
      const s = i / rate;
      const v =
        Math.sin(s * 2 * Math.PI * 92) * Math.exp(-s * 62) +
        Math.sin(s * 2 * Math.PI * 196 + 0.4) * Math.exp(-s * 95) * 0.7 +
        Math.sin(s * 2 * Math.PI * 415) * Math.exp(-s * 190) * 0.42 +
        (Math.random() - 0.5) * Math.exp(-s * 340) * 0.7 +
        Math.sin(s * 2 * Math.PI * 2350) * Math.exp(-s * 900) * 0.16;
      out[(((at + i) % n) + n) % n] += v * amp;
    }
  }
  let peak = 0;
  for (const v of out) peak = Math.max(peak, Math.abs(v));
  for (let i = 0; i < n; i++) out[i] = Math.tanh((out[i] / peak) * 1.5) * 0.8;
  return out;
}

function cleanTrackName(raw: string): string {
  const base = raw.replace(/\.[^/.]+$/, '').replace(/[_]+/g, ' ').trim();
  return base || 'Аудиозапись';
}

export class Sound {
  on: boolean;
  tracks: UserTrack[] = [];
  trackIndex = 0;
  shuffle = false;
  /** Allows listening to the head unit while parked in the menu once interacted with. */
  parkedListen = false;

  private ctx: AudioContext | null = null;
  private vol: { radio: number; engine: number };
  private hushed = false;
  private powered = false;

  private master!: GainNode;
  private car!: GainNode;
  private radioOut!: GainNode;
  private userBus!: GainNode;
  private analyser: AnalyserNode | null = null;
  private readonly fftBuf = new Uint8Array(64);
  private readonly specBins = new Uint8Array(8);

  private mediaEl: HTMLAudioElement | null = null;
  private mediaWired = false;
  private order: number[] = [];

  private engine!: { src: AudioBufferSourceNode; lp: BiquadFilterNode; g: GainNode };
  private whine!: { o: OscillatorNode; g: GainNode };
  private roll!: { f: BiquadFilterNode; g: GainNode };
  private skid!: { f: BiquadFilterNode; g: GainNode };
  private wind!: { f: BiquadFilterNode; g: GainNode };
  private wiper!: { m: GainNode; r: GainNode };
  private horn!: GainNode;
  private noise!: AudioBuffer;
  private onChange: (() => void) | null = null;

  muted = false;

  constructor(saved: { radio: number; engine: number; radioOn?: boolean }) {
    this.vol = { radio: saved.radio, engine: saved.engine };
    this.on = saved.radioOn ?? true;
    document.addEventListener('visibilitychange', this.vis);
  }

  setChangeListener(fn: (() => void) | null) {
    this.onChange = fn;
  }

  private vis = () => {
    if (!this.ctx) return;
    if (document.hidden) void this.ctx.suspend();
    else void this.ctx.resume();
  };

  private ensureMedia(): HTMLAudioElement {
    if (!this.mediaEl) {
      const a = new Audio();
      a.preload = 'auto';
      a.crossOrigin = 'anonymous';
      a.addEventListener('ended', () => this.next(true));
      a.addEventListener('error', () => {
        // A file the browser cannot decode is skipped and dropped from the list.
        if (this.tracks.length === 0) return;
        const bad = this.trackIndex;
        this.next(true);
        if (this.tracks.length > 1 && bad < this.tracks.length) {
          this.tracks.splice(bad, 1);
          if (this.trackIndex > bad) this.trackIndex--;
        }
        this.rebuildOrder();
        this.onChange?.();
      });
      a.addEventListener('loadedmetadata', () => {
        const t = this.tracks[this.trackIndex];
        if (t) t.duration = a.duration || 0;
        this.onChange?.();
      });
      this.mediaEl = a;
    }
    if (this.ctx && !this.mediaWired) {
      try {
        const node = this.ctx.createMediaElementSource(this.mediaEl);
        node.connect(this.userBus);
        this.mediaWired = true;
      } catch {
        /* fallback to element output if already connected */
      }
    }
    return this.mediaEl;
  }

  /** Must be called from a user gesture: browsers keep audio locked until then. */
  wake() {
    if (this.ctx) {
      void this.ctx.resume();
      this.ensureMedia();
      return;
    }
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC({ latencyHint: 'interactive' });
      this.wire(this.ctx);
      this.ensureMedia();
      void this.ctx.resume();
    } catch {
      this.ctx = null;
      return;
    }
  }

  private wire(ctx: AudioContext) {
    const gain = (v: number, to: AudioNode) => {
      const g = ctx.createGain();
      g.gain.value = v;
      g.connect(to);
      return g;
    };
    const filter = (type: BiquadFilterType, f: number, q: number, to: AudioNode, db = 0) => {
      const b = ctx.createBiquadFilter();
      b.type = type;
      b.frequency.value = f;
      b.Q.value = q;
      b.gain.value = db;
      b.connect(to);
      return b;
    };
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -12;
    comp.ratio.value = 4;
    comp.connect(ctx.destination);
    this.master = gain(0.95, comp);
    this.car = gain(this.vol.engine ** 1.5, this.master);

    // Stereo head-unit output with a live spectrum tap.
    this.radioOut = gain(0, this.master);
    this.analyser = ctx.createAnalyser();
    this.analyser.fftSize = 128;
    this.analyser.smoothingTimeConstant = 0.72;
    this.radioOut.connect(this.analyser);

    // The car's own speakers: warm rear-shelf 6x9s, a little presence, solid lows.
    const presence = filter('peaking', 3600, 0.8, this.radioOut, 1.6);
    const bass = filter('lowshelf', 95, 0.7, presence, 2.8);
    this.userBus = gain(0.95, bass);

    const len = ctx.sampleRate * 2;
    this.noise = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    let pink = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      pink = pink * 0.96 + w * 0.04;
      d[i] = w * 0.5 + pink * 3.2;
    }
    const hiss = (to: AudioNode, rate = 1) => {
      const s = ctx.createBufferSource();
      s.buffer = this.noise;
      s.loop = true;
      s.playbackRate.value = rate;
      s.connect(to);
      s.start(0, Math.random() * 1.5);
    };

    // Engine.
    const loop = engineLoop(ctx.sampleRate);
    const buf = ctx.createBuffer(1, loop.length, ctx.sampleRate);
    buf.getChannelData(0).set(loop);
    const eg = gain(0, this.car);
    const elp = filter('lowpass', 500, 0.8, eg);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    src.connect(elp);
    src.start();
    this.engine = { src, lp: elp, g: eg };

    // Rear-axle whine of a classic Zhiguli at speed.
    const wg = gain(0, this.car);
    const wo = ctx.createOscillator();
    wo.type = 'triangle';
    wo.connect(wg);
    wo.start();
    this.whine = { o: wo, g: wg };

    const layer = (type: BiquadFilterType, f: number, q: number, rate = 1) => {
      const g = gain(0, this.car);
      const b = filter(type, f, q, g);
      hiss(b, rate);
      return { f: b, g };
    };
    this.roll = layer('lowpass', 240, 0.4, 0.7);
    this.skid = layer('bandpass', 950, 0.7);
    this.wind = layer('bandpass', 340, 1.1, 0.8);

    const wm = gain(0, this.car);
    const wmo = ctx.createOscillator();
    wmo.type = 'sawtooth';
    wmo.frequency.value = 78;
    wmo.connect(filter('lowpass', 340, 1, wm));
    wmo.start();
    const wr = gain(0, this.car);
    hiss(filter('bandpass', 1750, 4, wr));
    this.wiper = { m: wm, r: wr };

    this.horn = gain(0, this.car);
    const hf = filter('lowpass', 2600, 0.8, filter('peaking', 1200, 1, this.horn, 6));
    for (const f of [408, 512]) {
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = f;
      o.connect(hf);
      o.start();
    }
  }

  // -------------------------------------------------------------------------
  // The driver's own music
  // -------------------------------------------------------------------------

  private rebuildOrder() {
    this.order = this.tracks.map((_, i) => i);
    if (this.shuffle) {
      const cur = this.trackIndex;
      for (let i = this.order.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [this.order[i], this.order[j]] = [this.order[j], this.order[i]];
      }
      const at = this.order.indexOf(cur);
      if (at > 0) [this.order[0], this.order[at]] = [this.order[at], this.order[0]];
    }
  }

  private playCurrent() {
    const t = this.tracks[this.trackIndex];
    if (!t) return;
    const el = this.ensureMedia();
    if (el.src !== t.url) el.src = t.url;
    el.loop = false;
    if (this.on) void el.play().catch(() => undefined);
  }

  /** Step through the playlist; with an empty list it does nothing. */
  next(auto = false) {
    if (this.tracks.length === 0) return;
    if (auto && this.tracks.length === 1) {
      if (this.mediaEl) this.mediaEl.currentTime = 0;
      this.playCurrent();
      return;
    }
    if (!auto) this.rebuildOrder();
    const at = this.order.indexOf(this.trackIndex);
    this.trackIndex = this.order[(at + 1) % this.order.length];
    this.playCurrent();
    this.onChange?.();
  }

  prev() {
    if (this.tracks.length === 0) return;
    const el = this.mediaEl;
    if (el && el.currentTime > 3) {
      el.currentTime = 0;
      return;
    }
    this.rebuildOrder();
    const at = this.order.indexOf(this.trackIndex);
    this.trackIndex = this.order[(at - 1 + this.order.length) % this.order.length];
    this.playCurrent();
    this.onChange?.();
  }

  private syncMediaPlayback(live: boolean) {
    if (!this.mediaEl) return;
    const want = live && this.on && this.tracks.length > 0;
    if (want && this.mediaEl.paused && this.mediaEl.src) {
      void this.mediaEl.play().catch(() => undefined);
    } else if (!want && !this.mediaEl.paused) {
      this.mediaEl.pause();
    }
  }

  /** Loads audio files (MP3, WAV, OGG, M4A, FLAC…) and starts playing them. */
  loadFiles(files: FileList | File[]): number {
    const added: UserTrack[] = [];
    for (const f of Array.from(files)) {
      if (!f.type.startsWith('audio/') && !/\.(mp3|wav|ogg|oga|flac|m4a|aac|opus|webm)$/i.test(f.name)) continue;
      added.push({ name: cleanTrackName(f.name), url: URL.createObjectURL(f), duration: 0 });
    }
    if (!added.length) return 0;
    this.wake();
    this.parkedListen = true;
    this.trackIndex = this.tracks.length;
    this.tracks.push(...added);
    this.on = true;
    this.rebuildOrder();
    this.cassetteClick();
    this.playCurrent();
    this.onChange?.();
    return added.length;
  }

  setShuffle(on: boolean) {
    this.shuffle = on;
    this.rebuildOrder();
    this.onChange?.();
  }

  setMode(mode: 'off' | 'user') {
    this.wake();
    this.parkedListen = true;
    this.click();
    if (mode === 'off') {
      this.on = false;
      this.mediaEl?.pause();
    } else if (this.tracks.length > 0) {
      this.on = true;
      this.playCurrent();
    }
    this.onChange?.();
  }

  toggle() {
    this.wake();
    this.parkedListen = true;
    this.on = !this.on;
    this.click();
    if (!this.on) this.mediaEl?.pause();
    else if (this.tracks.length > 0) this.playCurrent();
    this.onChange?.();
  }

  /** Position inside the current track, in seconds. */
  position(): number {
    return this.mediaEl ? this.mediaEl.currentTime : 0;
  }

  seek(seconds: number) {
    if (!this.mediaEl || !Number.isFinite(seconds)) return;
    const t = this.tracks[this.trackIndex];
    this.mediaEl.currentTime = clamp(seconds, 0, t?.duration || seconds);
  }

  face(): RadioFace {
    if (this.analyser && this.on && this.powered) {
      this.analyser.getByteFrequencyData(this.fftBuf);
      for (let i = 0; i < 8; i++) {
        const a = Math.floor((i * 28) / 8) + 1;
        const b = Math.max(a + 1, Math.floor(((i + 1) * 28) / 8) + 1);
        let sum = 0;
        for (let k = a; k < b; k++) sum += this.fftBuf[k];
        this.specBins[i] = Math.min(255, Math.round((sum / (b - a)) * 1.25));
      }
    } else {
      this.specBins.fill(0);
    }
    const tr = this.tracks[this.trackIndex];
    return {
      on: this.on && this.powered,
      loaded: this.tracks.length > 0,
      volume: this.vol.radio,
      label: tr ? `ТРЕК ${this.trackIndex + 1}/${this.tracks.length}` : 'НЕТ ДИСКА',
      sub: tr?.name ?? 'добавьте музыку',
      bins: this.specBins,
    };
  }

  info() {
    const tr = this.tracks[this.trackIndex];
    return {
      on: this.on,
      name: 'Моя музыка',
      freq: this.tracks.length > 0 ? `${this.trackIndex + 1}/${this.tracks.length}` : '—',
      song: tr?.name ?? 'Добавьте свои файлы',
      trackCount: this.tracks.length,
      muted: this.muted,
    };
  }

  /** Everything at once: engine, tyres, wind and the stereo. */
  setMuted(m: boolean) {
    this.muted = m;
    if (this.master && this.ctx) this.master.gain.setTargetAtTime(m ? 0 : 0.95, this.ctx.currentTime, 0.03);
  }

  setVolume(which: 'radio' | 'engine', v: number) {
    this.vol[which] = v;
    if (which === 'engine' && this.ctx && !this.hushed) this.car.gain.setTargetAtTime(v ** 1.5, this.ctx.currentTime, 0.05);
  }

  hush(on: boolean) {
    this.hushed = on;
    if (this.ctx) this.car.gain.setTargetAtTime(on ? 0 : this.vol.engine ** 1.5, this.ctx.currentTime, 0.06);
  }

  // -------------------------------------------------------------------------
  // Continuous sound
  // -------------------------------------------------------------------------

  private rpm = 850;

  update(dt: number, s: SoundState) {
    const { ctx } = this;
    this.powered = s.play || this.parkedListen;
    this.syncMediaPlayback(this.powered);

    if (!ctx) return;
    const now = ctx.currentTime;
    const set = (p: AudioParam, v: number, k = 0.06) => p.setTargetAtTime(v, now, k);

    this.rpm = damp(this.rpm, s.running ? s.rpm : 500, 12, dt);
    const r = this.rpm / BASE_RPM;
    set(this.engine.src.playbackRate, clamp(r, 0.3, 4), 0.03);
    set(this.engine.lp.frequency, 330 + s.gas * 1250 + this.rpm * 0.2);
    set(this.engine.g.gain, s.running ? 0.34 + s.gas * 0.24 + (this.rpm / 6000) * 0.16 : 0, s.running ? 0.05 : 0.12);

    set(this.whine.o.frequency, 90 + s.speed * 27);
    set(this.whine.g.gain, 0.02 * smooth(9, 20, s.speed) * (0.5 + s.gas * 0.5));
    set(this.roll.g.gain, smooth(1, 24, s.speed) * 0.5 + Math.min(0.5, s.bank * 0.8) * smooth(2, 10, s.speed));
    const slide = Math.min(1, Math.abs(Math.sin(s.slip)) * 1.7) * smooth(3, 14, s.speed);
    set(this.skid.g.gain, slide * (s.ice ? 0.1 : 0.42) + smooth(2, 26, s.speed) * 0.035);
    set(this.skid.f.frequency, 620 + s.speed * 26 + slide * 420);
    set(this.wind.g.gain, (0.05 + s.wind * 0.22) * (0.7 + 0.3 * Math.sin(now * 0.9)) + smooth(10, 28, s.speed) * 0.09);
    set(this.wind.f.frequency, 300 + 130 * Math.sin(now * 0.37) + s.speed * 9);
    set(this.wiper.m.gain, s.wiper * 0.045, 0.03);
    set(this.wiper.r.gain, s.wiper * 0.055, 0.03);
    set(this.horn.gain, s.horn ? 0.24 : 0, 0.012);

    const live = this.on && this.powered && this.tracks.length > 0;
    set(this.radioOut.gain, live ? this.vol.radio ** 1.5 * (this.hushed ? 0.65 : 1) : 0, 0.04);
  }

  // -------------------------------------------------------------------------
  // One-shots
  // -------------------------------------------------------------------------

  private burst(dur: number, vol: number, type: BiquadFilterType, f0: number, f1: number, q = 0.8, delay = 0, to?: AudioNode) {
    const { ctx } = this;
    if (!ctx) return;
    const t = ctx.currentTime + delay;
    const s = ctx.createBufferSource();
    s.buffer = this.noise;
    const b = ctx.createBiquadFilter();
    b.type = type;
    b.Q.value = q;
    b.frequency.setValueAtTime(f0, t);
    b.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(b).connect(g).connect(to ?? this.car);
    s.start(t, Math.random());
    s.stop(t + dur + 0.05);
  }

  private tone(type: OscillatorType, f0: number, f1: number, dur: number, vol: number, delay = 0, to?: AudioNode) {
    const { ctx } = this;
    if (!ctx) return;
    const t = ctx.currentTime + delay;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(to ?? this.car);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  starter() {
    const { ctx } = this;
    if (!ctx) return;
    this.hush(false);
    const t = ctx.currentTime + 0.22;
    this.tone('square', 900, 300, 0.03, 0.12, 0.05);
    const g = ctx.createGain();
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 1250;
    lp.connect(g).connect(this.car);
    g.gain.setValueAtTime(0.0001, t);
    for (let i = 0; i < 9; i++) {
      const a = t + i * 0.104;
      g.gain.linearRampToValueAtTime(0.3, a + 0.035);
      g.gain.linearRampToValueAtTime(0.09, a + 0.1);
    }
    g.gain.linearRampToValueAtTime(0.0001, t + 1.02);
    for (const [f, type] of [[62, 'sawtooth'], [187, 'square'], [560, 'sawtooth']] as [number, OscillatorType][]) {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.setValueAtTime(f * 0.82, t);
      for (let i = 0; i < 9; i++) {
        o.frequency.linearRampToValueAtTime(f * 1.1, t + i * 0.104 + 0.05);
        o.frequency.linearRampToValueAtTime(f * 0.92, t + i * 0.104 + 0.104);
      }
      const og = ctx.createGain();
      og.gain.value = f > 500 ? 0.12 : 0.5;
      o.connect(og).connect(lp);
      o.start(t);
      o.stop(t + 1.1);
    }
  }

  engineOn() {
    this.burst(0.35, 0.4, 'lowpass', 900, 120);
    this.tone('sine', 95, 48, 0.3, 0.5);
  }

  engineOff() {
    if (this.ctx) this.engine.g.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05);
  }

  stall() {
    for (let i = 0; i < 4; i++) this.tone('sine', 78 - i * 8, 40, 0.16, 0.4, 0.1 + i * (0.12 + i * 0.03));
    this.burst(0.5, 0.18, 'bandpass', 700, 200, 1, 0.55);
  }

  wiperTurn() {
    this.tone('sine', 128, 62, 0.075, 0.16);
    this.burst(0.03, 0.05, 'highpass', 1800, 1500);
  }

  click() {
    this.burst(0.018, 0.22, 'highpass', 2600, 2200, 0.8, 0, this.master);
    this.tone('square', 1500, 500, 0.014, 0.05, 0, this.master);
  }

  cassetteClick() {
    this.burst(0.045, 0.24, 'bandpass', 1400, 900, 1.2, 0, this.master);
    this.tone('triangle', 420, 190, 0.04, 0.12, 0.03, this.master);
  }

  /** Loose plastic: the glove box lid and whatever lies on the shelf. */
  rattle(k: number) {
    for (let i = 0; i < 3; i++) this.burst(0.028, 0.13 * k, 'bandpass', 1300 + Math.random() * 1500, 800, 2.5, i * (0.03 + Math.random() * 0.035));
    this.tone('sine', 66, 36, 0.13, 0.34 * k);
    this.burst(0.09, 0.1 * k, 'lowpass', 420, 120, 0.8);
  }

  bank(k: number) {
    this.burst(0.42 + k * 0.25, 0.75 * k, 'lowpass', 1500, 180);
    this.tone('sine', 98, 40, 0.22, 0.6 * k);
  }

  crash(k: number, soft: boolean) {
    this.tone('sine', 120, 34, 0.32, 0.95 * k);
    this.burst(0.3, 0.75 * k, 'lowpass', soft ? 900 : 3200, 160);
    if (!soft) {
      for (const f of [431, 677, 1093]) this.tone('triangle', f, f * 0.94, 0.22 + Math.random() * 0.18, 0.13 * k, 0.01);
      this.burst(0.5, 0.2 * k, 'highpass', 3600, 5200, 0.7, 0.05);
    }
  }

  swish() {
    this.burst(0.5, 0.4, 'bandpass', 1400, 280, 0.9);
  }

  ding(k: number) {
    const base = 660 * Math.pow(2, k / 6);
    this.tone('sine', base, base, 0.24, 0.16, 0, this.master);
    this.tone('sine', base * 1.5, base * 1.5, 0.42, 0.14, 0.09, this.master);
  }

  checkpoint() {
    [523, 659, 784, 1047].forEach((f, i) => {
      this.tone('triangle', f, f, 0.5, 0.17, i * 0.11, this.master);
      this.tone('sine', f * 2, f * 2, 0.32, 0.05, i * 0.11, this.master);
    });
  }

  dispose() {
    document.removeEventListener('visibilitychange', this.vis);
    if (this.mediaEl) {
      this.mediaEl.pause();
      this.mediaEl.src = '';
    }
    for (const t of this.tracks) URL.revokeObjectURL(t.url);
    void this.ctx?.close();
  }
}
