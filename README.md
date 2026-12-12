# lanterndeep-maze

[![make.fun · best-maze-game-20261212-1200](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![rank](https://make.fun/badge/best-maze-game-20261212-1200/sina22331/lanterndeep-maze/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![reward](https://make.fun/badge/best-maze-game-20261212-1200/sina22331/lanterndeep-maze/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)

Lanterndeep — The Sunken Maze is a cozy top-down maze expedition played entirely offline in the browser: dusk has flooded the hedge maze and its shrines have gone cold, so you, the little lantern-keeper, walk procedurally generated sunken paths to relight every shrine, gather runes and brass keys, open shortcut gates, and ink a fog-of-war parchment map that fills in only where you have walked, before slipping out through the glowing gate — across 3 named depths plus an endless descent, with 4 shrine blessings, a daily seeded maze, and every run timed, step-counted and graded, but never failed: an empty lantern only dims.

## Run it

```sh
node serve.ts   # then open http://127.0.0.1:8137/
# or: any static server over game/
```

No build step, no dependencies, no network requests: `game/index.html` is the whole game (canvas art and WebAudio sound are procedural).

## Controls

- **WASD / arrow keys** — walk (smooth movement, hedge collision)
- **Mouse click** — click any cell and the keeper pathfinds there along a dotted route (A\*)
- **M** — parchment map & shrine ledger · **P** pause · **H** help · **R** restart depth
- Buttons for sound, pause and the map live in the HUD

## How a run works

1. Each depth is a fresh seeded maze (recursive backtracker with braided loops): Depth I The Hedge Court (19×13, 3 shrines), Depth II The Sunken Cloister (23×15, 3 shrines), Depth III The Lantern Deep (27×17, 4 shrines), then the Endless Descent keeps growing. Calm / Standard / Deep rounds resize the maze and change how thirsty your lantern is; the Daily Maze uses today's date as the seed.
2. Relight every shrine by standing in its light. Each grants a blessing — Ember (+40 oil), Tide (light reveals farther), Star (+150 score), Rose (runes worth double) — and the glowing gate, marked on your map from the start, opens only when all shrines burn.
3. Runes (+oil, +score), brass keys and shortcut gates, and braziers (+30 oil) reward detours. Lantern oil drains slowly and refills at shrines, braziers and runes; at zero the light dims and you slow down, but the run never ends.
4. The parchment minimap and full map ink in only the cells you have explored, with your trail of light, shrines, runes, gates and the gate out marked. A compass needle points to the nearest cold shrine.
5. Every run is timed and counted — time, steps, shrines, runes, keys, explored %, live score — and finishing a depth earns a keeper's grade (S/A/B/C) against par, with best times kept per depth.

## Screenshots

Deterministic scenes for review: `game/index.html?shot=cover|play|map|win&seed=20261212` (see `shots.json`).

## Layout

- `game/index.html` — the complete game
- `main.ts` — copies `game/` + `screenshots/` to `MAKEFUN_OUTPUT_DIR` (or `/output`) and writes `dossier.json` via `vendor/makefun-game.ts`
- `serve.ts` — tiny local static server
- `screenshots/` — cover, mid-run, parchment map, and depth-complete renders

MIT licensed; see `LICENSE`.
