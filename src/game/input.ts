import { clamp } from './math';
import type { Controls } from './car';

export type Action = 'wipers' | 'radio' | 'radioBack' | 'power' | 'musicMode' | 'shuffle' | 'gearUp' | 'gearDown' | 'high' | 'restart' | 'louder' | 'quieter' | 'pause' | 'start';

const KEYS: Record<string, Action> = {
  KeyV: 'wipers',
  KeyE: 'gearUp',
  KeyQ: 'gearDown',
  KeyL: 'high',
  KeyR: 'restart',
  KeyN: 'restart',
  KeyT: 'power',
  KeyM: 'musicMode',
  KeyC: 'shuffle',
  KeyY: 'radio',
  KeyG: 'radioBack',
  Equal: 'louder',
  NumpadAdd: 'louder',
  Minus: 'quieter',
  NumpadSubtract: 'quieter',
  Escape: 'pause',
  KeyP: 'pause',
  Enter: 'start',
};

/**
 * Keyboard, touch and gamepad folded into one set of controls. Physical key
 * codes are used on purpose: the game has to work with a Russian layout on.
 */
export class Input {
  readonly controls: Controls = { steer: 0, gas: 0, brake: 0, hand: false };
  horn = false;
  onAction: (a: Action) => void = () => {};
  /** Touch controls write here. */
  readonly touch = { steer: 0, steering: false, gas: false, brake: false, hand: false, horn: false };

  private readonly down = new Set<string>();
  private pad: boolean[] = [];

  constructor() {
    addEventListener('keydown', this.key);
    addEventListener('keyup', this.key);
    addEventListener('blur', this.drop);
  }

  dispose() {
    removeEventListener('keydown', this.key);
    removeEventListener('keyup', this.key);
    removeEventListener('blur', this.drop);
  }

  drop = () => {
    this.down.clear();
    Object.assign(this.touch, { steer: 0, steering: false, gas: false, brake: false, hand: false, horn: false });
  };

  private key = (e: KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const el = e.target as HTMLElement | null;
    const typing = el && (el.tagName === 'INPUT' || el.tagName === 'SELECT' || el.tagName === 'TEXTAREA');
    if (e.type === 'keyup') {
      this.down.delete(e.code);
      return;
    }
    const onButton = el?.tagName === 'BUTTON';
    if (typing || (onButton && (e.code === 'Enter' || e.code === 'Space'))) return;
    if (/^(Arrow|Space)/.test(e.code)) e.preventDefault();
    if (e.repeat) return;
    this.down.add(e.code);
    const a = KEYS[e.code];
    if (a) this.onAction(a);
  };

  private readonly any = (...c: string[]) => c.some((k) => this.down.has(k));

  poll(dt: number) {
    const c = this.controls;
    const t = this.touch;
    let gas = this.any('ArrowUp', 'KeyW') || t.gas ? 1 : 0;
    let brake = this.any('ArrowDown', 'KeyS') || t.brake ? 1 : 0;
    let hand = this.any('Space') || t.hand;
    let horn = this.any('KeyH', 'KeyF') || t.horn;
    const dir = (this.any('ArrowRight', 'KeyD') ? 1 : 0) - (this.any('ArrowLeft', 'KeyA') ? 1 : 0);

    let analog: number | null = t.steering ? t.steer : null;
    const pads = typeof navigator.getGamepads === 'function' ? navigator.getGamepads() : [];
    const g = Array.from(pads).find((p) => p && p.connected && p.buttons.length > 7);
    if (g) {
      const x = g.axes[0] ?? 0;
      if (Math.abs(x) > 0.12) analog = Math.sign(x) * Math.pow((Math.abs(x) - 0.12) / 0.88, 1.3);
      gas = Math.max(gas, g.buttons[7].value);
      brake = Math.max(brake, g.buttons[6].value);
      hand ||= g.buttons[0].pressed;
      horn ||= g.buttons[1].pressed;
      const edges: [number, Action][] = [[3, 'wipers'], [5, 'radio'], [4, 'radioBack'], [9, 'pause']];
      for (const [i, a] of edges) {
        const on = !!g.buttons[i]?.pressed;
        if (on && !this.pad[i]) this.onAction(a);
        this.pad[i] = on;
      }
    }

    // Keys are on or off; arms are not. Turn in briskly, unwind a bit faster.
    const goal = analog ?? dir;
    const back = goal === 0 || Math.sign(goal) !== Math.sign(c.steer || goal);
    const rate = (analog !== null ? 9 : back ? 7.5 : 4.6) * dt;
    c.steer += clamp(goal - c.steer, -rate, rate);
    c.gas = gas;
    c.brake = brake;
    c.hand = hand;
    this.horn = horn;
  }
}
