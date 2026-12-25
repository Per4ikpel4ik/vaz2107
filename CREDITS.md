# Credits and asset provenance

## Code

Original code written for this project, MIT licensed (see [LICENSE](LICENSE)).
Libraries: [three.js](https://threejs.org/), [Vite](https://vitejs.dev/), [React](https://react.dev/),
[Tailwind CSS](https://tailwindcss.com/), fonts [PT Sans Narrow](https://www.paratype.ru/) and
[Handjet](https://github.com/etcetera-type/handjet) via Fontsource.

## Textures in `src/assets/`

| File | Origin |
| --- | --- |
| `trees.webp`, `trees-a.webp` | Cut-out spruces, pines, birches and bushes generated for this project with an AI image tool, keyed and packed into an atlas |
| `photo.webp`, `photo-a.webp` | The log house, the moose, the three car views and the log wall — generated for this project with an AI image tool, keyed and packed; the log wall base photo is from Pexels (free licence) |
| `hand.webp`, `hand-a.webp`, `hand-n.webp` | Driver's hand and sleeve generated for this project with an AI image tool, keyed; the relief map was derived from it |
| `snow.webp` | Pexels photo of fresh snow (free licence), made seamless, relief stored in RGBA |
| `road.webp` | Packed-snow road generated for this project with an AI image tool, cross-faded lengthwise so it tiles |
| `frost.webp` | Frost on glass generated for this project with an AI image tool |
| `meta.json` | Atlas coordinates written when the textures were packed |

The six source sheets and the packing script are not part of the repository — only the packed
results the game ships with. Nothing is loaded from the network at play time.

## Sound

Engine, gearbox, tyres, wind, horn, wipers and every other sound are synthesised at runtime
with the Web Audio API inside the game. No recorded audio is included. Music in the head unit
is whatever audio files the player opens from their own device; those files are played locally
and never leave the browser.

## Car and trademarks

The car is a fan tribute to the VAZ-2107 / «Жигули». The names and the oval emblem belong to
their respective owners; this project is not affiliated with or endorsed by them. The code and
the art produced for it are released under the MIT licence (see [LICENSE](LICENSE)).
