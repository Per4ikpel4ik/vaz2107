# Жигули: зимняя ночь

A first-person browser game: night, a snowed-in forest road and a VAZ-2107 «Жигули».
Low grip, handbrake turns, amber instruments, a glove box that rattles over the bumps —
and the car's head unit that plays **your own music**.

![tech](https://img.shields.io/badge/three.js-r188-2f4f6f) ![tech](https://img.shields.io/badge/vite-7-8b6cdf) ![tech](https://img.shields.io/badge/react-19-2b73d1) ![license](https://img.shields.io/badge/license-MIT-3fa37a)

## Modes

| Mode | What it is |
| --- | --- |
| **Бесконечная дорога** | Endless snow road through the forest. No timer. Score for distance and drifting. |
| **Ралли-оффроуд** | A single pressed track between snow walls, deep forest, ice, oncoming cars and moose. Sharper every kilometre. |

Both runs start from a cold car: turn the key, the starter turns over, the engine catches, the wipers throw the snow off the glass.

## Controls

| Key | Action |
| --- | --- |
| `W` `S` | throttle / brake and reverse |
| `A` `D` or `←` `→` | steering |
| `Space` | handbrake |
| `Q` `E` | gear down / up (manual gearbox) |
| `L` | high beam |
| `V` | wipers |
| `H` | horn |
| `M` | head unit on / off |
| `Y` `G` | next / previous track |
| `C` | shuffle |
| `R` | restart |
| `Esc` or `P` | pause |
| mouse | look around the cabin |

On touch screens the game shows a steering slider, three pedals and the head-unit keys; every control is at least 44 px.

## Your music

The head unit has no built-in stations. Open the player, pick audio files
(MP3, WAV, OGG, FLAC, M4A) or drop them onto the window — they are played
through the car's speakers with a live spectrum on the display. Files are read
locally by the browser and are never uploaded anywhere.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # single-file dist/index.html
npm run preview   # serve the built file
npm run typecheck
```

The build is one self-contained `dist/index.html` with the code, textures and fonts inlined,
so the game can be played straight from that file — no server, no network.

## Play it on GitHub Pages

The repository ships with `.github/workflows/deploy.yml`. After the first push to `main`:

1. Open the repository on GitHub → **Settings → Pages**.
2. Under **Build and deployment** choose **Source: GitHub Actions**.
3. The workflow builds and publishes the game; the address appears in the workflow run and in
   Settings → Pages, usually `https://<user>.github.io/<repo>/`.

Every later push to `main` republishes it. Without Pages the game still runs locally from
`dist/index.html`.

## What is inside

- **Cockpit** — modelled from photographs of the real VAZ-2107: the amber instrument
  cluster with its six gauges and five telltales, the four-spoke wheel with the oval
  badge, working mirrors, door cards, fabric seats and a glove box that chatters on
  the ruts.
- **Driving** — a two-axle slip model with weight transfer, a friction circle at the
  driven wheels, a handbrake that breaks the tail loose, and a suspension that rides
  frozen ruts and potholes.
- **World** — an endless procedural road streamed in chunks: packed snow with ruts,
  snowbanks, photographed trees, street lamps, ice patches and weather that turns
  from the last blue hour into deep night.
- **Picture** — linear-light shading, halogen headlamps with real shadows, haze in
  the beams, a windscreen with snow, meltwater and wipers, ACES tone mapping and bloom.
- **Sound** — engine, gearbox whine, tyres, wind and wipers synthesised live with Web Audio.

Everything in the picture is generated at runtime or built into the bundle; there are
no network requests at play time.

## Project layout

```
src/
  game/    simulation and rendering: car.ts, road.ts, world.ts, cabin.ts,
           shaders.ts, post.ts, sound.ts, engine.ts
  ui/      menus, the thin white HUD and the touch controls
  assets/  packed textures: trees, houses, car views, hand, road, snow, frost
.github/   workflow that builds and publishes the game to GitHub Pages
```

Requirements: a browser with WebGL 2 (Chrome, Edge, Firefox, Safari). The picture quality is
chosen automatically from the frame time and can also be fixed in the pause menu.

## Credits and licence

Where the textures and sounds come from is listed in [CREDITS.md](CREDITS.md).
Code and original art are MIT licensed — see [LICENSE](LICENSE). The car is a fan tribute to a
classic; «Жигули», «Лада» and the emblem belong to their respective owners.
