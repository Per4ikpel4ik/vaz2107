export interface LevelSpec {
  name: string;
  /** One line shown when the level begins. */
  hint: string;
  /** What the dashboard clock says when the level begins. */
  clock: [number, number];
  length: number;
  /** Seconds granted for this stretch. */
  time: number;
  halfWidth: number;
  minR: number;
  maxR: number;
  straight: [number, number];
  bend: [number, number];
  /** Snowfall, 0..1. */
  snow: number;
  /** Visibility in metres. */
  fog: number;
  /** 1 = sunset still glowing, 0 = night. */
  dusk: number;
  ice: number;
  /** Oncoming cars per kilometre. */
  traffic: number;
  /** Moose per kilometre. */
  moose: number;
  wind: number;
  forest: number;
  /** Fir, pine, birch weights. */
  trees: [number, number, number];
  village: number;
  aurora: number;
}

export const LEVELS: LevelSpec[] = [
  {
    name: 'Дачи',
    hint: 'Дёрни ручник в повороте, и машина пойдёт боком',
    clock: [21, 5],
    length: 900, time: 88, halfWidth: 5.4,
    minR: 34, maxR: 78, straight: [14, 34], bend: [0.7, 1.25],
    snow: 0.3, fog: 235, dusk: 0.46, ice: 0, traffic: 0, moose: 0, wind: 0,
    forest: 0.38, trees: [0.35, 0.1, 0.55], village: 0.55, aurora: 0,
  },
  {
    name: 'Берёзовая роща',
    hint: 'Повороты идут связками, перекладывай руль',
    clock: [21, 28],
    length: 1000, time: 92, halfWidth: 5.2,
    minR: 26, maxR: 60, straight: [5, 22], bend: [0.85, 1.5],
    snow: 0.4, fog: 225, dusk: 0.34, ice: 0, traffic: 0, moose: 0, wind: 0,
    forest: 0.78, trees: [0.08, 0.04, 0.88], village: 0.04, aurora: 0,
  },
  {
    name: 'Встречные',
    hint: 'На дороге машины, держись правой стороны',
    clock: [21, 55],
    length: 1100, time: 96, halfWidth: 5.2,
    minR: 30, maxR: 68, straight: [12, 32], bend: [0.7, 1.35],
    snow: 0.46, fog: 215, dusk: 0.24, ice: 0, traffic: 5, moose: 0, wind: 0,
    forest: 0.32, trees: [0.45, 0.3, 0.25], village: 0.22, aurora: 0,
  },
  {
    name: 'Гололёд',
    hint: 'Тёмные пятна на дороге: лёд. Руль и газ плавно',
    clock: [22, 24],
    length: 1100, time: 98, halfWidth: 5.0,
    minR: 27, maxR: 58, straight: [8, 26], bend: [0.8, 1.45],
    snow: 0.36, fog: 205, dusk: 0.17, ice: 0.6, traffic: 2, moose: 0, wind: 0,
    forest: 0.46, trees: [0.4, 0.3, 0.3], village: 0.1, aurora: 0,
  },
  {
    name: 'Позёмка',
    hint: 'Боковой ветер сносит к обочине',
    clock: [22, 58],
    length: 1200, time: 100, halfWidth: 4.9,
    minR: 26, maxR: 54, straight: [8, 26], bend: [0.8, 1.5],
    snow: 0.66, fog: 175, dusk: 0.1, ice: 0.15, traffic: 3, moose: 0, wind: 1,
    forest: 0.14, trees: [0.2, 0.2, 0.6], village: 0.12, aurora: 0,
  },
  {
    name: 'Лосиный бор',
    hint: 'Лоси выходят на дорогу. Посигналь, и уйдут',
    clock: [23, 34],
    length: 1200, time: 112, halfWidth: 4.8,
    minR: 22, maxR: 44, straight: [4, 18], bend: [0.95, 1.65],
    snow: 0.54, fog: 165, dusk: 0.05, ice: 0.1, traffic: 1.5, moose: 6, wind: 0,
    forest: 0.95, trees: [0.68, 0.3, 0.02], village: 0, aurora: 0,
  },
  {
    name: 'Метель',
    hint: 'Дальше ста метров не видно. Дворники на быстрый',
    clock: [0, 12],
    length: 1300, time: 120, halfWidth: 4.8,
    minR: 24, maxR: 48, straight: [5, 20], bend: [0.9, 1.6],
    snow: 1, fog: 100, dusk: 0.08, ice: 0.25, traffic: 3, moose: 0, wind: 0.8,
    forest: 0.5, trees: [0.5, 0.2, 0.3], village: 0.08, aurora: 0,
  },
  {
    name: 'Полярная ночь',
    hint: 'Лёд, лоси, встречные и темнота. Всё сразу',
    clock: [0, 54],
    length: 1500, time: 142, halfWidth: 4.6,
    minR: 20, maxR: 40, straight: [3, 15], bend: [1.0, 1.7],
    snow: 0.62, fog: 150, dusk: 0, ice: 0.4, traffic: 3.5, moose: 4, wind: 0.4,
    forest: 0.72, trees: [0.7, 0.28, 0.02], village: 0.02, aurora: 1,
  },
];

/** Levels never run out: past the last one the road keeps tightening. */
export function levelSpec(i: number): LevelSpec {
  if (i < LEVELS.length) return LEVELS[Math.max(0, i)];
  const n = i - LEVELS.length + 1;
  const b = LEVELS[LEVELS.length - 1];
  return {
    ...b,
    name: 'Дальше на север',
    hint: 'Дорога сужается, времени всё меньше',
    clock: [(1 + n) % 24, 44],
    time: Math.round(b.time * Math.max(0.72, 1 - n * 0.05)),
    halfWidth: Math.max(4.1, b.halfWidth - n * 0.1),
    minR: Math.max(17, b.minR - n),
    maxR: Math.max(32, b.maxR - n * 2),
    ice: Math.min(0.85, b.ice + n * 0.08),
    traffic: Math.min(7, b.traffic + n * 0.6),
    moose: Math.min(7, b.moose + n * 0.5),
    snow: Math.min(1, b.snow + n * 0.08),
    fog: Math.max(100, b.fog - n * 10),
  };
}

export type RGB = [number, number, number];

export interface Palette {
  top: RGB;
  mid: RGB;
  hor: RGB;
  glow: RGB;
  /** Light falling on ground that faces the sky, and what the ground throws back up. */
  up: RGB;
  dn: RGB;
}

/** Linear radiance of the sky from the last of the blue hour (1) to full night (0). */
/** Linear radiance of the sky: the last of the blue hour (1) down to deep night (0). */
const EVENING: { at: number; p: Palette }[] = [
  { at: 0, p: { top: [0.00045, 0.0008, 0.0022], mid: [0.0011, 0.0019, 0.0044], hor: [0.0026, 0.0036, 0.0062], glow: [0.0045, 0.004, 0.0045], up: [0.0024, 0.0035, 0.0072], dn: [0.0007, 0.001, 0.0019] } },
  { at: 0.5, p: { top: [0.0017, 0.0032, 0.0082], mid: [0.0046, 0.008, 0.017], hor: [0.012, 0.015, 0.022], glow: [0.07, 0.024, 0.0085], up: [0.0066, 0.0098, 0.0188], dn: [0.0022, 0.0029, 0.0052] } },
  { at: 1, p: { top: [0.0046, 0.009, 0.023], mid: [0.0132, 0.022, 0.044], hor: [0.036, 0.042, 0.058], glow: [0.2, 0.074, 0.024], up: [0.0168, 0.0248, 0.0456], dn: [0.0052, 0.007, 0.0122] } },
];

export function paletteAt(dusk: number): Palette {
  const a = dusk < 0.5 ? EVENING[0] : EVENING[1];
  const b = dusk < 0.5 ? EVENING[1] : EVENING[2];
  const t = Math.min(1, Math.max(0, (dusk - a.at) / (b.at - a.at)));
  const m = (x: RGB, y: RGB): RGB => [x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t];
  return {
    top: m(a.p.top, b.p.top),
    mid: m(a.p.mid, b.p.mid),
    hor: m(a.p.hor, b.p.hor),
    glow: m(a.p.glow, b.p.glow),
    up: m(a.p.up, b.p.up),
    dn: m(a.p.dn, b.p.dn),
  };
}
