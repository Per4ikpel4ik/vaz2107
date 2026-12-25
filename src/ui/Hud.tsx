import { useEffect, useState } from 'react';
import type { Game, Hud as State } from '../game/engine';

const t = (n: number, min: number) => ({ fontSize: `max(${min}px, calc(var(--px) * ${n}))` });
const mmss = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toFixed(2).padStart(5, '0')}`;

/** The bend ahead: how far, which way, and what speed suits it. */
function Turn({ turn }: { turn: NonNullable<State['turn']> }) {
  const right = turn.dir > 0;
  return (
    <div className="pointer-events-none absolute top-2 left-1/2 flex -translate-x-1/2 items-center gap-2.5 text-white drop-shadow-[0_1px_3px_rgba(0,0,0,.9)]">
      <svg viewBox="0 0 40 40" className="h-9 w-9 sm:h-11 sm:w-11" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {right ? (
          <>
            <path d="M11 34V22a7 7 0 0 1 7-7h8" />
            <path d="M20 8l7 7-7 7" />
          </>
        ) : (
          <>
            <path d="M29 34V22a7 7 0 0 0-7-7h-8" />
            <path d="M20 8l-7 7 7 7" />
          </>
        )}
      </svg>
      <div className="leading-tight">
        <div style={t(13, 17)} className="font-bold">
          {right ? 'Вправо' : 'Влево'} · {turn.dist} М
        </div>
        <div style={t(8, 12)} className="text-white/75">~ {turn.rec} км/ч</div>
      </div>
    </div>
  );
}

/** Gear in a ring that fills with the revs, and the big speed under it. */
function Speed({ s }: { s: State }) {
  const R = 27;
  const C = 2 * Math.PI * R;
  const rev = Math.min(1, s.rpm / 6000);
  const red = 4500 / 6000;
  return (
    <div className="pointer-events-none absolute bottom-0 left-0 flex items-end gap-3 p-4 text-white drop-shadow-[0_1px_3px_rgba(0,0,0,.9)] sm:p-5">
      <div className="relative h-[64px] w-[64px] shrink-0">
        <svg viewBox="0 0 64 64" className="h-full w-full -rotate-90" aria-hidden="true">
          <circle cx="32" cy="32" r={R} fill="none" stroke="rgba(255,255,255,.28)" strokeWidth="3" />
          <circle cx="32" cy="32" r={R} fill="none" stroke="#ff5a3c" strokeWidth="3" strokeDasharray={`${C * (1 - red)} ${C}`} strokeDashoffset={-C * red} opacity=".9" />
          <circle cx="32" cy="32" r={R} fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeDasharray={`${C * rev} ${C}`} />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center font-text text-[22px] font-bold leading-none">{s.gear}</span>
      </div>
      <div className="flex items-baseline gap-1.5">
        <span style={t(34, 54)} className="font-text font-bold leading-none tabular-nums">{Math.round(s.kmh)}</span>
        <span style={t(9, 13)} className="font-text font-bold tracking-[0.12em] text-white/85">км/ч</span>
      </div>
    </div>
  );
}

function IconBtn({ label, on, onClick, children }: { label: string; on?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={on}
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className={`pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full transition hover:bg-white/10 focus-visible:outline focus-visible:outline-white/70 ${on ? 'text-white' : 'text-white/85'}`}
    >
      {children}
    </button>
  );
}

/** Thin white reading over the road: distance and clock, the bend ahead, speed and gear. */
export function Hud({ s, game, touch }: { s: State; game: Game; touch: boolean }) {
  const [fs, setFs] = useState(false);
  useEffect(() => {
    const h = () => setFs(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', h);
    return () => document.removeEventListener('fullscreenchange', h);
  }, []);

  const shot = () => {
    const url = game.grabFrame();
    const a = document.createElement('a');
    a.href = url;
    a.download = 'zhiguli.png';
    a.click();
  };
  const full = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      /* no fullscreen here */
    }
  };
  const show = s.phase === 'drive' || s.phase === 'starting';
  const d = s.drift && s.drift.pts > 60 ? s.drift : null;

  return (
    <>
      {show && (
        <>
          {/* Distance, run clock, progress, record */}
          <div className="pointer-events-none absolute top-0 left-0 px-4 pt-2.5 text-white drop-shadow-[0_1px_3px_rgba(0,0,0,.9)] sm:px-5 sm:pt-3">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-2">
                <svg viewBox="0 0 34 18" className="h-[18px] w-[34px]" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                  <ellipse cx="9.5" cy="9" rx="7.5" ry="6.5" />
                  <ellipse cx="24.5" cy="9" rx="7.5" ry="6.5" />
                </svg>
                <span style={t(14, 19)} className="font-bold tabular-nums">{Math.round(s.metres)} М</span>
              </span>
              <span style={t(11, 16)} className="tabular-nums text-white/90">{mmss(s.elapsed)}</span>
            </div>
            <div className="mt-1.5 h-px w-[min(36vw,300px)] bg-white/30">
              <div className="h-full bg-white transition-[width] duration-300" style={{ width: `${Math.round(s.progress * 100)}%` }} />
            </div>
            <div style={t(7, 12)} className="mt-1 tracking-[0.2em] text-white/75">РЕКОРД {(game.saved.best / 1000).toFixed(2).replace('.', ',')} КМ</div>
          </div>

          {s.turn && <Turn turn={s.turn} />}

          {/* Dash-cam, sound, screen, pause */}
          <div className="pointer-events-auto absolute top-0 right-0 flex items-center gap-0.5 px-2 pt-1.5">
            <IconBtn label="Снять кадр" onClick={shot}>
              <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="12" r="8.5" />
                <circle cx="12" cy="12" r="4" fill="#e2452f" stroke="none" />
              </svg>
            </IconBtn>
            <IconBtn label={s.muted ? 'Включить звук' : 'Выключить звук'} on={!s.muted} onClick={() => game.toggleSound()}>
              {s.muted ? (
                <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M4 9v6h3.5L12 19V5L7.5 9H4z" />
                  <path d="m16 9 5 6M21 9l-5 6" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M4 9v6h3.5L12 19V5L7.5 9H4z" />
                  <path d="M15.5 9.5a4 4 0 0 1 0 5M18 7a7.5 7.5 0 0 1 0 10" />
                </svg>
              )}
            </IconBtn>
            <IconBtn label={fs ? 'Выйти из полноэкранного' : 'На весь экран'} on={fs} onClick={full}>
              {fs ? (
                <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
                  <path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
                  <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
                </svg>
              )}
            </IconBtn>
            <IconBtn label="Пауза" onClick={() => game.pause()}>
              <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="currentColor">
                <rect x="6.5" y="5" width="3.6" height="14" rx="1" />
                <rect x="14" y="5" width="3.6" height="14" rx="1" />
              </svg>
            </IconBtn>
          </div>

          <Speed s={s} />
          {!touch && (
            <div className="pointer-events-none absolute right-0 bottom-0 px-5 pb-5 text-right font-text text-[15px] tracking-[0.08em] text-white/85 drop-shadow-[0_1px_3px_rgba(0,0,0,.9)]">
              W · газ
            </div>
          )}
        </>
      )}

      {/* Notes over the road */}
      {s.note && (
        <div key={s.note.id} className="pointer-events-none absolute inset-x-0 top-[17%] text-center text-white drop-shadow-[0_2px_6px_rgba(0,0,0,.85)]">
          <div className="pop font-text text-[30px] font-bold sm:text-[36px]">{s.note.title}</div>
          {s.note.sub && <div className="mt-1.5 font-text text-[16px] text-white/85">{s.note.sub}</div>}
        </div>
      )}
      {!s.note && d && (
        <div className="pointer-events-none absolute inset-x-0 top-[17%] text-center text-white drop-shadow-[0_2px_6px_rgba(0,0,0,.85)]">
          <div className="flex items-baseline justify-center gap-3">
            <span style={t(18, 26)} className="font-bold tabular-nums">{d.pts.toLocaleString('ru-RU')}</span>
            {d.mult > 1 && <span key={d.mult} style={t(15, 22)} className="pop">×{d.mult}</span>}
            <span style={t(10, 15)}>{d.angle}°</span>
          </div>
          <div className="mx-auto mt-2 h-[3px] w-[min(40vw,260px)] bg-white/25">
            <div className="h-full bg-white" style={{ width: `${d.keep * 100}%` }} />
          </div>
        </div>
      )}
      {!s.note && !d && s.toast && (
        <div key={s.toast.id} className="pointer-events-none absolute inset-x-0 top-[17%] text-center text-white drop-shadow-[0_2px_6px_rgba(0,0,0,.85)]">
          <div className="pop font-text text-[26px] font-bold">{s.toast.title}</div>
          {s.toast.sub && <div className="mt-1 font-text text-[15px] text-white/85">{s.toast.sub}</div>}
        </div>
      )}
      {s.tip && (
        <div className="pointer-events-none absolute inset-x-0 top-[30%] text-center font-text text-[16px] text-white/90 drop-shadow-[0_1px_4px_rgba(0,0,0,.95)]" aria-live="polite">
          {s.tip}
        </div>
      )}
    </>
  );
}
