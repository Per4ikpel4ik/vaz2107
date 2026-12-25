import type { Game, HudRadio, Mode, Saved } from '../game/engine';
import { MusicIcon, PowerIcon } from './icons';

export const KEYS: [string, string][] = [
  ['← →', 'руль'],
  ['W', 'газ'],
  ['S', 'тормоз / назад'],
  ['Пробел', 'ручник'],
  ['Q / E', 'КПП вниз / вверх'],
  ['L', 'дальний свет'],
  ['V', 'дворники'],
  ['H', 'сигнал'],
  ['M', 'плеер вкл/выкл'],
  ['Y / G', 'след. / пред. трек'],
  ['R', 'заново'],
  ['Esc', 'пауза'],
];

export function KeyList({ className = '' }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap justify-center gap-x-3.5 gap-y-1.5 text-[13px] leading-none text-white/85 ${className}`}>
      {KEYS.map(([k, v]) => (
        <li key={k} className="flex items-center gap-1.5 whitespace-nowrap">
          <kbd className="key min-w-6 rounded-[3px] px-1.5 py-1 text-center font-text text-[12.5px] font-bold">{k}</kbd>
          {v}
        </li>
      ))}
    </ul>
  );
}

/** Glass pill with the head unit: only the driver's own music. */
function StereoBar({ game, radio, onPickMusic }: { game: Game; radio: HudRadio; onPickMusic: () => void }) {
  const playing = radio.on && radio.trackCount > 0;
  return (
    <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-white/20 bg-black/25 px-3 py-2 backdrop-blur-md">
      <button
        type="button"
        title={radio.muted ? 'Включить звук' : 'Выключить звук'}
        aria-label="Звук"
        onClick={() => game.toggleSound()}
        className="flex h-9 w-9 items-center justify-center rounded-full text-white/90 transition hover:bg-white/15"
      >
        {radio.muted ? (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M4 9v6h3.5L12 19V5L7.5 9H4z" />
            <path d="m16 9 5 6M21 9l-5 6" />
          </svg>
        ) : (
          <span className="h-4 w-4"><PowerIcon /></span>
        )}
      </button>
      <button
        type="button"
        disabled={!playing}
        onClick={() => game.act('radioBack')}
        aria-label="Предыдущий трек"
        className="flex h-9 w-9 items-center justify-center rounded-full text-white/85 transition hover:bg-white/15 disabled:opacity-35"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M6 5h2.6v14H6zM19 5v14L9.5 12z" /></svg>
      </button>
      <button
        type="button"
        disabled={!playing}
        onClick={() => game.act('radio')}
        aria-label="Следующий трек"
        className="flex h-9 w-9 items-center justify-center rounded-full text-white/85 transition hover:bg-white/15 disabled:opacity-35"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M15.4 5H18v14h-2.6zM5 5l9.5 7L5 19z" /></svg>
      </button>
      <button
        type="button"
        onClick={() => (radio.trackCount === 0 ? onPickMusic() : game.setRadioMode(radio.on ? 'off' : 'user'))}
        className={`flex h-9 items-center gap-1.5 rounded-full px-3.5 font-text text-[14px] font-bold transition ${playing ? 'bg-white text-black' : 'text-white/85 hover:bg-white/15'}`}
      >
        <span className="h-4 w-4"><MusicIcon /></span>
        {radio.trackCount > 0 ? `Моя музыка · ${radio.trackCount}` : 'Добавить музыку'}
      </button>
      <button
        type="button"
        onClick={() => game.act('shuffle')}
        title="Случайный порядок"
        aria-label="Случайный порядок"
        className={`flex h-9 w-9 items-center justify-center rounded-full transition ${game.shuffle ? 'bg-white text-black' : 'text-white/85 hover:bg-white/15'}`}
      >
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 7h3.5l4 5.5M3 17h3.5l4-5.5M14 7h3v0M17 7l4 0M17 17l4 0M14 17h3" />
          <path d="m18 4 3 3-3 3M18 14l3 3-3 3" />
        </svg>
      </button>
      <span className="hidden max-w-[240px] truncate pl-1 font-text text-[13px] text-white/65 sm:inline">
        {radio.trackCount > 0 ? (playing ? `♪ ${radio.song}` : 'на паузе') : 'MP3, WAV, OGG, FLAC — файлы не покидают браузер'}
      </span>
    </div>
  );
}

function ModeCard({
  title, tag, desc, meta, onClick, children,
}: {
  title: string; tag: string; desc: string; meta: string; onClick: () => void; children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group pointer-events-auto relative overflow-hidden rounded-3xl border border-white/25 bg-white/[.12] p-5 text-left shadow-[0_18px_60px_rgba(0,0,0,.45)] backdrop-blur-2xl transition duration-200 hover:-translate-y-0.5 hover:border-white/45 hover:bg-white/[.2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white/80 active:translate-y-0"
    >
      <div className="pointer-events-none absolute -top-16 -right-10 h-44 w-44 rounded-full bg-white/15 blur-2xl transition group-hover:bg-white/25" />
      <div className="relative flex items-start justify-between gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/30 bg-white/15 text-white">
          {children}
        </span>
        <span className="rounded-full border border-white/30 bg-black/25 px-2.5 py-1 font-text text-[11px] font-bold tracking-[0.18em] text-white/85">
          {tag}
        </span>
      </div>
      <div className="relative mt-4 font-dot text-[34px] leading-[0.95] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,.5)] sm:text-[40px]">
        {title}
      </div>
      <p className="relative mt-2 min-h-[42px] font-text text-[14.5px] leading-snug text-white/82">{desc}</p>
      <div className="relative mt-3 flex items-center justify-between border-t border-white/15 pt-3">
        <span className="font-text text-[12.5px] font-bold uppercase tracking-[0.16em] text-white/70">{meta}</span>
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-lg transition group-hover:scale-110">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
        </span>
      </div>
    </button>
  );
}

export function Menu({
  game,
  saved,
  radio,
  touch,
  deck,
  onStart,
  onPickMusic,
}: {
  game: Game;
  saved: Saved;
  radio: HudRadio;
  touch: boolean;
  deck: boolean;
  initial: number;
  onStart: (level: number, mode: Mode) => void;
  onLevel: (level: number) => void;
  onPickMusic: () => void;
}) {
  const best = saved.best > 0 ? (saved.best / 1000).toFixed(2).replace('.', ',') : '0,00';
  const inner = (
    <>
      <div className="flex flex-col items-center text-center">
        <div className="font-text text-[11px] font-bold tracking-[0.55em] text-white/75">ВАЗ · 2107 · ЗИМНЯЯ НОЧЬ</div>
        <h1 className="mt-2 font-dot text-[58px] leading-[0.9] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,.6)] sm:text-[76px]">
          ЖИГУЛИ
        </h1>
        <p className="mt-2 max-w-[520px] font-text text-[15px] leading-snug text-white/82">
          Один снежный лес, колея и янтарная приборка. Дрифт от первого лица — без городов и лишнего.
        </p>
        <div className="mt-2.5 font-text text-[12px] font-bold uppercase tracking-[0.24em] text-white/60">
          Рекорд {best} км
        </div>
      </div>

      <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
        <ModeCard
          title="Бесконечная дорога"
          tag="БЕЗ ВРЕМЕНИ"
          desc="Одна ночная трасса через заснеженный лес: колея, следы, фары и тишина. Едь сколько хочешь, очки за дистанцию и занос."
          meta="WASD · руль · дрифт"
          onClick={() => onStart(0, 'free')}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 19 9 5l3 7 3-4 5 11" />
            <path d="M4 19h16" />
          </svg>
        </ModeCard>
        <ModeCard
          title="Ралли-оффроуд"
          tag="ЛЕС · КОЧКИ"
          desc="Узкая лесная колея по глубокому снегу: лёд, кочки, встречные и лоси. Этапы по километру, ручная КПП и жёсткая подвеска."
          meta="Q / E · ручная КПП"
          onClick={() => onStart(0, 'timed')}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
            <circle cx="12" cy="12" r="4.2" />
            <path d="m9.5 9.5 5 5M14.5 9.5l-5 5" />
          </svg>
        </ModeCard>
      </div>

      <StereoBar game={game} radio={radio} onPickMusic={onPickMusic} />

      {!touch && <KeyList />}
      {touch && deck && (
        <div className="flex items-center gap-2 font-text text-[12px] uppercase tracking-[0.2em] text-white/55">
          <span className="h-2 w-2 rounded-full bg-white/60" /> Сенсорный руль и педали на экране
        </div>
      )}
    </>
  );

  if (deck) {
    return (
      <div className="relative flex h-full flex-col overflow-y-auto bg-[#0a0d12]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,rgba(60,80,120,.35),transparent_60%),linear-gradient(180deg,#141a24,#0a0d12)]" />
        <div className="relative m-auto flex w-full max-w-[560px] flex-col items-center gap-4 px-4 py-5">{inner}</div>
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-y-auto">
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(180deg,rgba(4,7,12,.62)_0%,rgba(4,7,12,.18)_38%,rgba(4,7,12,.78)_100%)]" />
      <div className="relative flex min-h-full items-center justify-center px-4 py-8">
        <div className="pointer-events-auto flex w-full max-w-[880px] flex-col items-center gap-5">{inner}</div>
      </div>
    </div>
  );
}
