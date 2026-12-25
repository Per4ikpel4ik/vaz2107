import { useEffect, useRef, useState, type PointerEvent } from 'react';
import type { Game, Hud } from '../game/engine';
import { Arrow, HornIcon, MusicIcon, PowerIcon, RadioIcon, WiperIcon } from './icons';

/** Slide left or right of the middle: the further, the more lock. A plain tap works too. */
function Rail({ game, tall = false }: { game: Game; tall?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const id = useRef<number | null>(null);
  const [x, setX] = useState(0);

  const move = (e: PointerEvent) => {
    if (e.pointerId !== id.current) return;
    const r = box.current!.getBoundingClientRect();
    const v = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2.5));
    game.input.touch.steer = Math.abs(v) < 0.06 ? 0 : v;
    setX(v);
  };
  const end = (e: PointerEvent) => {
    if (e.pointerId !== id.current) return;
    id.current = null;
    game.input.touch.steering = false;
    game.input.touch.steer = 0;
    setX(0);
  };
  return (
    <div
      ref={box}
      className={`panel relative w-full touch-none ${tall ? 'h-[112px]' : 'h-[84px]'}`}
      role="slider" aria-label="Руль" aria-valuemin={-1} aria-valuemax={1} aria-valuenow={Number(x.toFixed(2))}
      onPointerDown={(e) => {
        id.current = e.pointerId;
        e.currentTarget.setPointerCapture(e.pointerId);
        game.input.touch.steering = true;
        move(e);
      }}
      onPointerMove={move}
      onPointerUp={end}
      onPointerCancel={end}
    >
      <span className={`absolute top-1/2 left-2 h-9 w-9 -translate-y-1/2 ${x < -0.06 ? 'text-amber' : 'text-paper/70'}`}><Arrow left /></span>
      <span className={`absolute top-1/2 right-2 h-9 w-9 -translate-y-1/2 ${x > 0.06 ? 'text-amber' : 'text-paper/70'}`}><Arrow /></span>
      <span className="absolute top-3 bottom-3 left-1/2 w-px bg-vfd/30" />
      <span
        className="key absolute top-2.5 bottom-2.5 w-11 rounded-[3px]"
        style={{ left: `calc(50% + ${x * 34}% - 22px)` }}
      >
        <i className="absolute inset-y-3 left-1/2 w-[2px] -translate-x-1/2 bg-paper/60" />
      </span>
    </div>
  );
}

type Pedal = 'gas' | 'brake' | 'hand';

/** Three pads under one thumb: the finger can roll from gas to handbrake without lifting. */
function Pedals({ game }: { game: Game }) {
  const box = useRef<HTMLDivElement>(null);
  const held = useRef(new Map<number, Pedal | null>());
  const [on, setOn] = useState<Record<Pedal, boolean>>({ gas: false, brake: false, hand: false });

  const sync = () => {
    const s = { gas: false, brake: false, hand: false };
    for (const p of held.current.values()) if (p) s[p] = true;
    Object.assign(game.input.touch, s);
    setOn(s);
  };
  const find = (e: PointerEvent): Pedal | null => {
    for (const el of box.current!.querySelectorAll<HTMLElement>('[data-pedal]')) {
      const r = el.getBoundingClientRect();
      if (e.clientX >= r.left - 6 && e.clientX <= r.right + 6 && e.clientY >= r.top - 6 && e.clientY <= r.bottom + 6) return el.dataset.pedal as Pedal;
    }
    return null;
  };
  const down = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    held.current.set(e.pointerId, find(e));
    sync();
  };
  const move = (e: PointerEvent) => {
    if (!held.current.has(e.pointerId)) return;
    const p = find(e);
    if (p && p !== held.current.get(e.pointerId)) {
      held.current.set(e.pointerId, p);
      sync();
    }
  };
  const up = (e: PointerEvent) => {
    held.current.delete(e.pointerId);
    sync();
  };
  const pad = 'pedal flex items-end justify-center rounded-[6px] pb-2 font-dot text-[19px] leading-none';
  return (
    <div
      ref={box}
      className="grid h-full w-full touch-none grid-cols-[1fr_1.05fr] grid-rows-2 gap-2.5"
      onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
    >
      <div data-pedal="hand" data-on={on.hand} className={pad}><span className="bg-[#15151a]/85 px-1.5 py-1">Ручник</span></div>
      <div data-pedal="gas" data-on={on.gas} className={`${pad} row-span-2`}><span className="bg-[#15151a]/85 px-1.5 py-1">Газ</span></div>
      <div data-pedal="brake" data-on={on.brake} className={pad}><span className="bg-[#15151a]/85 px-1.5 py-1">Тормоз</span></div>
    </div>
  );
}

export function Rockers({ game, s, onPickMusic, className = '' }: { game: Game; s: Hud; onPickMusic: () => void; className?: string }) {
  const cls = 'key relative h-11 w-11 rounded-[3px] p-2.5';
  const lamp = (lit: boolean, col = 'bg-vfd') => <i className={`absolute top-1 right-1 h-1.5 w-1.5 ${lit ? col : 'bg-black'}`} />;
  const honk = (v: boolean) => () => {
    game.input.touch.horn = v;
  };
  return (
    <div className={`flex gap-2 ${className}`}>
      <button type="button" className={cls} data-on={s.wipers > 0} aria-label={`Дворники: ${['выключены', 'медленно', 'быстро'][s.wipers]}`} onMouseDown={(e) => e.preventDefault()} onClick={() => game.act('wipers')}>
        <WiperIcon />
        {lamp(s.wipers > 0, s.wipers === 2 ? 'bg-amber' : 'bg-vfd')}
      </button>
      <button type="button" className={cls} data-on={s.radio.on} aria-label="Включить или выключить плеер" onMouseDown={(e) => e.preventDefault()} onClick={() => game.act('power')}>
        <PowerIcon />
        {lamp(s.radio.on, 'bg-vfd')}
      </button>
      <button type="button" className={cls} disabled={s.radio.trackCount === 0} aria-label="Следующий трек" onMouseDown={(e) => e.preventDefault()} onClick={() => game.act('radio')}>
        <RadioIcon />
        {lamp(s.radio.on && s.radio.trackCount > 0, 'bg-amber')}
      </button>
      <button type="button" className={cls} data-on={s.radio.on && s.radio.trackCount > 0} aria-label="Моя музыка" onMouseDown={(e) => e.preventDefault()} onClick={onPickMusic}>
        <MusicIcon />
        {lamp(s.radio.on && s.radio.trackCount > 0, 'bg-amber')}
      </button>
      <button
        type="button" className={`${cls} touch-none`} aria-label="Сигнал"
        onMouseDown={(e) => e.preventDefault()}
        onPointerDown={honk(true)} onPointerUp={honk(false)} onPointerCancel={honk(false)} onPointerLeave={honk(false)}
      >
        <HornIcon />
      </button>
    </div>
  );
}

export function TouchControls({ game, s, portrait, onPickMusic }: { game: Game; s: Hud; portrait: boolean; onPickMusic: () => void }) {
  useEffect(() => () => game.input.drop(), [game]);

  if (portrait)
    return (
      <div className="stage flex h-full flex-col gap-3 bg-[#101013] px-3 pt-3" style={{ paddingBottom: 'max(12px, env(safe-area-inset-bottom))' }}>
        <Rockers game={game} s={s} onPickMusic={onPickMusic} className="justify-center" />
        <div className="grid min-h-0 flex-1 grid-cols-[1.15fr_1fr] items-stretch gap-3">
          <div className="flex items-center"><Rail game={game} tall /></div>
          <Pedals game={game} />
        </div>
      </div>
    );
  return (
    <>
      <div className="absolute left-0 flex flex-col gap-2" style={{ top: '16%', marginLeft: 'max(10px, env(safe-area-inset-left))' }}>
        <Rockers game={game} s={s} onPickMusic={onPickMusic} className="flex-col" />
      </div>
      <div
        className="absolute bottom-0 left-0 w-[31%] max-w-[300px] min-w-[210px] opacity-85"
        style={{ marginLeft: 'max(10px, env(safe-area-inset-left))', marginBottom: 'max(10px, env(safe-area-inset-bottom))' }}
      >
        <Rail game={game} />
      </div>
      <div
        className="absolute right-0 bottom-0 h-[44%] max-h-[230px] min-h-[150px] w-[25%] max-w-[230px] min-w-[180px] opacity-85"
        style={{ marginRight: 'max(10px, env(safe-area-inset-right))', marginBottom: 'max(10px, env(safe-area-inset-bottom))' }}
      >
        <Pedals game={game} />
      </div>
    </>
  );
}
