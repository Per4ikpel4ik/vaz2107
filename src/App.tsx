import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react';
import * as THREE from 'three';
import { loadAssets } from './game/assets';
import { Game } from './game/engine';

if (import.meta.env.DEV) (window as unknown as { THREE: typeof THREE }).THREE = THREE;
import { Hud } from './ui/Hud';
import { Menu } from './ui/Menu';
import { Over, Pause } from './ui/Overlays';
import { TouchControls } from './ui/Touch';
import { PauseIcon } from './ui/icons';

function useMedia(q: string) {
  return useSyncExternalStore(
    (f) => {
      const m = matchMedia(q);
      m.addEventListener('change', f);
      return () => m.removeEventListener('change', f);
    },
    () => matchMedia(q).matches,
  );
}

async function fonts() {
  const load = Promise.all(
    ['700 20px "PT Sans Narrow"', '400 20px "PT Sans Narrow"', '700 20px "Handjet"'].map((f) => document.fonts.load(f, 'Жигули 0123')),
  );
  await Promise.race([load, new Promise((r) => setTimeout(r, 1500))]).catch(() => undefined);
}

function Play({ game, onPickMusic }: { game: Game; onPickMusic: () => void }) {
  const s = useSyncExternalStore(game.subscribe, game.snapshot);
  const coarse = useMedia('(pointer: coarse)');
  const portrait = useMedia('(orientation: portrait)');
  const deck = coarse && portrait;
  const driving = s.phase === 'drive' || s.phase === 'paused' || s.phase === 'starting';
  const shown = s.phase === 'drive' || s.phase === 'paused' || s.phase === 'over';

  useEffect(() => {
    game.resize();
  }, [game, deck]);

  return (
    <div className="contents" style={{ '--px': `${s.px}px` } as CSSProperties}>
      {shown && <Hud s={s} game={game} touch={coarse} />}
      {s.phase === 'drive' && (
        <button
          type="button"
          aria-label="Пауза"
          className="key absolute top-0 right-0 z-10 h-11 w-11 rounded-[3px] p-2.5"
          style={{ margin: 'max(10px, env(safe-area-inset-top)) max(10px, env(safe-area-inset-right))' }}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => game.pause()}
        >
          <PauseIcon />
        </button>
      )}
      {coarse && driving && !portrait && s.phase !== 'paused' && (
        <TouchControls game={game} s={s} portrait={false} onPickMusic={onPickMusic} />
      )}
      {s.phase === 'menu' && !deck && (
        <Menu
          game={game}
          saved={game.saved}
          radio={s.radio}
          touch={coarse}
          deck={false}
          initial={s.level}
          onStart={(l, m) => game.start(l, m)}
          onLevel={(l) => game.menu(l)}
          onPickMusic={onPickMusic}
        />
      )}
      {s.phase === 'paused' && <Pause s={s} game={game} touch={coarse} onPickMusic={onPickMusic} />}
      {s.phase === 'over' && s.result && <Over s={s} game={game} />}
    </div>
  );
}

function Deck({ game, onPickMusic }: { game: Game; onPickMusic: () => void }) {
  const s = useSyncExternalStore(game.subscribe, game.snapshot);
  const idle = s.phase === 'paused' || s.phase === 'over';
  return (
    <div className={`h-[44%] shrink-0 ${idle ? 'pointer-events-none opacity-40' : ''}`}>
      {s.phase === 'menu' ? (
        <Menu
          game={game}
          saved={game.saved}
          radio={s.radio}
          touch
          deck
          initial={s.level}
          onStart={(l, m) => game.start(l, m)}
          onLevel={(l) => game.menu(l)}
          onPickMusic={onPickMusic}
        />
      ) : (
        <TouchControls game={game} s={s} portrait onPickMusic={onPickMusic} />
      )}
    </div>
  );
}

export default function App() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const wasDriving = useRef(false);
  const [game, setGame] = useState<Game | null>(null);
  const [broken, setBroken] = useState(false);
  const [loaded, setLoaded] = useState(0);
  const [draggingFile, setDraggingFile] = useState(false);
  const coarse = useMedia('(pointer: coarse)');
  const portrait = useMedia('(orientation: portrait)');

  const openPicker = useCallback(() => {
    if (!game) return;
    wasDriving.current = game.hud.phase === 'drive';
    if (wasDriving.current) game.pause();
    if (fileInput.current) {
      fileInput.current.value = '';
      fileInput.current.click();
    }
  }, [game]);

  useEffect(() => {
    if (game) game.onPickMusic = openPicker;
  }, [game, openPicker]);

  useEffect(() => {
    let g: Game | null = null;
    let dead = false;
    const el = canvas.current!;
    const seen = new ResizeObserver(() => g?.resize());
    const boot = async () => {
      const [art] = await Promise.all([loadAssets((f) => !dead && setLoaded(f)), fonts()]);
      // Let the full bar reach the screen before the cabin is built.
      await new Promise((r) => setTimeout(r, 60));
      if (dead) return;
      g = new Game(el, art);
      if (import.meta.env.DEV) (window as unknown as { __game: Game }).__game = g;
      g.run();
      seen.observe(el.parentElement!);
      setGame(g);
    };
    boot().catch((e) => {
      console.error(e);
      if (!dead) setBroken(true);
    });
    return () => {
      dead = true;
      seen.disconnect();
      g?.dispose();
      setGame(null);
    };
  }, []);

  return (
    <main
      className="fixed inset-0 flex flex-col"
      onDragOver={(e) => {
        e.preventDefault();
        setDraggingFile(true);
      }}
      onDragLeave={(e) => {
        if (e.currentTarget === e.target) setDraggingFile(false);
      }}
      onDrop={(e) => {
        e.preventDefault();
        setDraggingFile(false);
        if (e.dataTransfer.files?.length) game?.loadMusic(e.dataTransfer.files);
      }}
    >
      <input
        ref={fileInput}
        type="file"
        accept="audio/*,.mp3,.wav,.ogg,.flac,.m4a,.aac,.opus,.webm"
        multiple
        className="hidden"
        onChange={(e) => {
          if (e.target.files?.length && game) {
            game.loadMusic(e.target.files);
            if (wasDriving.current && game.hud.phase === 'paused') game.resume();
          }
          wasDriving.current = false;
        }}
      />

      <div
        className="stage relative min-h-0 flex-1 overflow-hidden"
        onPointerDown={(e) => {
          if (e.target === canvas.current) game?.tap(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          if (e.pointerType === 'mouse' && canvas.current)
            canvas.current.style.cursor = e.target === canvas.current && game?.tap(e.clientX, e.clientY, true) ? 'pointer' : 'default';
        }}
        onContextMenu={(e) => e.preventDefault()}
      >
        <canvas ref={canvas} className="absolute top-0 left-0 block" aria-label="Вид из салона ВАЗ-2107 на заснеженную дорогу" role="img" />
        {game && <Play game={game} onPickMusic={openPicker} />}
        {draggingFile && (
          <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center bg-[#060c0d]/80">
            <div className="panel px-6 py-4 font-dot text-[28px] text-amber">
              Отпусти файл, чтобы включить в магнитоле
            </div>
          </div>
        )}
        {!game && !broken && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#060709]" role="status">
            <span className="font-dot text-[30px] leading-none text-paper/90">Прогреваем мотор</span>
            <span className="h-1.5 w-56 bg-[#1b2325]"><i className="block h-full bg-amber" style={{ width: `${Math.round(loaded * 100)}%` }} /></span>
          </div>
        )}
        {broken && (
          <p className="absolute inset-0 m-auto h-fit max-w-md p-6 text-center text-xl">
            Игра рисует через WebGL, а браузер его не включил. Попробуй обновить браузер или включить аппаратное ускорение.
          </p>
        )}
      </div>
      {game && coarse && portrait && <Deck game={game} onPickMusic={openPicker} />}
    </main>
  );
}
