import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import type { Game, Hud } from '../game/engine';
import { MusicIcon } from './icons';
import { KeyList } from './Menu';
import { Seg } from './Seg';

function Sheet({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center overflow-y-auto bg-[#04060a]/55 p-3 backdrop-blur-[3px]" role="dialog" aria-modal="true" aria-label={title}>
      <div className="m-auto w-full max-w-[600px] overflow-hidden rounded-3xl border border-white/25 bg-white/[.11] px-5 py-5 shadow-[0_24px_80px_rgba(0,0,0,.55)] backdrop-blur-2xl sm:px-7">
        <h2 className="font-dot text-[40px] leading-[0.9] text-white drop-shadow-[0_3px_14px_rgba(0,0,0,.55)]">{title}</h2>
        <div className="mt-4 flex flex-col gap-3.5">{children}</div>
      </div>
    </div>
  );
}

function Slider({ label, value, onChange }: { label: ReactNode; value: number; onChange: (v: number) => void }) {
  return (
    <label className="grid grid-cols-[92px_1fr] items-center gap-3 text-[15px]">
      {label}
      <input
        type="range"
        min={0}
        max={1}
        step={0.05}
        value={value}
        style={{ '--fill': `${value * 100}%` } as CSSProperties}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}

export function Pause({ s, game, touch, onPickMusic }: { s: Hud; game: Game; touch: boolean; onPickMusic: () => void }) {
  const [saved, setSaved] = useState(game.saved);
  const [gearAuto, setGearAuto] = useState(!s.manual);
  const first = useRef<HTMLButtonElement>(null);
  useEffect(() => first.current?.focus({ preventScroll: true }), []);
  const change = (which: 'radio' | 'engine') => (v: number) => {
    game.volume(which, v);
    setSaved(game.saved);
  };
  const r = s.radio;
  const playing = r.on && r.trackCount > 0;

  return (
    <Sheet title="Пауза">
      <div className="flex flex-wrap gap-2.5">
        <button
          ref={first}
          type="button"
          className="flex min-h-13 flex-1 items-center justify-center rounded-full bg-white font-dot text-[30px] leading-none text-black shadow-[0_10px_30px_rgba(0,0,0,.45)] transition hover:bg-white/90"
          onClick={() => game.resume()}
        >
          Продолжить
        </button>
        <button type="button" className="key min-h-13 rounded-full px-5 font-text text-[17px] font-bold" onClick={() => game.restart()}>
          Заново
        </button>
        <button type="button" className="key min-h-13 rounded-full px-5 font-text text-[17px] font-bold" onClick={() => game.menu()}>
          В меню
        </button>
      </div>

      {/* The head unit: the driver's own music, nothing else. */}
      <div className="rounded-2xl border border-white/20 bg-black/25 px-4 py-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-bold text-white/85">Магнитола</span>
          <span className="max-w-[300px] truncate text-white/70">{playing ? `♪ ${r.song}` : r.trackCount > 0 ? 'на паузе' : 'треков нет'}</span>
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={onPickMusic}
            className="key flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-full px-3 text-[15px] font-bold text-white"
          >
            <span className="h-4 w-4"><MusicIcon /></span>
            {r.trackCount > 0 ? '+ Добавить треки' : 'Загрузить свою музыку'}
          </button>
          <button
            type="button"
            disabled={!playing}
            onClick={() => game.act('radioBack')}
            aria-label="Предыдущий трек"
            className="key flex min-h-10 items-center justify-center rounded-full px-3 text-[15px] font-bold disabled:opacity-35"
          >
            ◀◀
          </button>
          <button
            type="button"
            disabled={!playing}
            onClick={() => game.act('radio')}
            aria-label="Следующий трек"
            className="key flex min-h-10 items-center justify-center rounded-full px-3 text-[15px] font-bold disabled:opacity-35"
          >
            ▶▶
          </button>
          <button
            type="button"
            aria-pressed={game.shuffle}
            data-on={game.shuffle}
            onClick={() => game.act('shuffle')}
            className="key min-h-10 rounded-full px-3.5 text-[15px] font-bold"
          >
            Случайно
          </button>
          <button
            type="button"
            onClick={() => game.setRadioMode(r.on ? 'off' : 'user')}
            className={`key min-h-10 rounded-full px-3.5 text-[15px] font-bold ${playing ? 'text-white' : ''}`}
          >
            {r.on ? 'Выключить' : 'Включить'}
          </button>
        </div>
      </div>

      <div className="space-y-2 text-white/80">
        <Slider label={<span className="text-white/70">Магнитола</span>} value={saved.radio} onChange={change('radio')} />
        <Slider label={<span className="text-white/70">Мотор</span>} value={saved.engine} onChange={change('engine')} />
      </div>

      <div className="grid grid-cols-[88px_1fr] items-center gap-3 text-[14.5px] text-white/70">
        <span className="text-white/70">Качество</span>
        <div className="flex">
          {([['Низ', 4], ['Сред', 2], ['Выс', 0], ['Авто', -1]] as [string, number][]).map(([label, q]) => (
            <button
              key={label}
              type="button"
              aria-pressed={saved.quality === q}
              data-on={saved.quality === q}
              className={`key min-h-10 flex-1 px-2 text-[15px] first:rounded-l-full last:rounded-r-full font-bold first:rounded-l-[3px] last:rounded-r-[3px] ${saved.quality === q ? 'bg-white/90 text-black' : ''}`}
              onClick={() => {
                game.setQuality(q);
                setSaved(game.saved);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-[88px_1fr] items-center gap-3 text-[14.5px] text-white/70">
        <span className="text-white/70">КПП</span>
        <div className="flex">
          {([['Авто', true], ['Ручная', false]] as [string, boolean][]).map(([label, isAuto]) => (
            <button
              key={label}
              type="button"
              aria-pressed={gearAuto === isAuto}
              data-on={gearAuto === isAuto}
              className={`key min-h-10 flex-1 text-[15px] font-bold first:rounded-l-[3px] last:rounded-r-[3px] ${gearAuto === isAuto ? 'bg-white/90 text-black' : ''}`}
              onClick={() => {
                game.setGearMode(isAuto);
                setGearAuto(isAuto);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-[88px_1fr] items-center gap-3 text-[14.5px] text-white/70">
        <span className="text-white/70">Картинка</span>
        <div className="flex">
          {([[true, 'Чёткая'], [false, 'Ретро-пиксель']] as [boolean, string][]).map(([v, label]) => (
            <button
              key={label}
              type="button"
              aria-pressed={saved.fine === v}
              data-on={saved.fine === v}
              className={`key min-h-10 flex-1 text-[15px] font-bold first:rounded-l-[3px] last:rounded-r-[3px] ${saved.fine === v ? 'bg-white/90 text-black' : ''}`}
              onClick={() => {
                game.setFine(v);
                setSaved(game.saved);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      {!touch && <KeyList className="mt-4 border-t border-vfd/15 pt-3" />}
    </Sheet>
  );
}

export function Over({ s, game }: { s: Hud; game: Game }) {
  const r = s.result!;
  const again = useRef<HTMLButtonElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setShow(true), 1500);
    return () => clearTimeout(id);
  }, []);
  useEffect(() => {
    if (show) again.current?.focus({ preventScroll: true });
  }, [show]);
  if (!show) return null;
  const rows: [string, string][] = [
    ['Проехал', `${(r.metres / 1000).toFixed(1).replace('.', ',')} км`],
    ['Лучший занос', r.drift.toLocaleString('ru-RU')],
    ['Самый большой угол', `${r.angle}°`],
  ];
  return (
    <Sheet title="Время вышло">
      <p className="font-text text-[17px] leading-snug text-white/85">Мотор заглох на уровне {r.level + 1}, «{r.levelName}».</p>
      <div className="flex flex-wrap items-end justify-between gap-3 text-white">
        <Seg value={String(r.score).padStart(6, ' ')} h="46px" />
        <span className="sr-only">Очки: {r.score}</span>
        <span className={`font-dot text-[22px] leading-none ${r.best ? 'text-white' : 'text-white/70'}`}>
          {r.best ? 'Новый рекорд' : `Рекорд ${game.saved.best.toLocaleString('ru-RU')}`}
        </span>
      </div>
      <dl className="divide-y divide-white/15 border-y border-white/15 text-[17px]">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between py-1.5">
            <dt className="text-white/75">{k}</dt>
            <dd className="font-bold">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-5 flex gap-2.5">
        <button ref={again} type="button" className="flex min-h-13 flex-1 items-center justify-center rounded-full bg-white font-dot text-[28px] leading-none text-black shadow-[0_10px_30px_rgba(0,0,0,.45)] transition hover:bg-white/90" onClick={() => game.restart()}>
          Ещё раз
        </button>
        <button type="button" className="key min-h-13 rounded-full px-5 font-text text-[17px] font-bold" onClick={() => game.menu(Math.min(r.level, 7, game.saved.open))}>
          В меню
        </button>
      </div>
    </Sheet>
  );
}
