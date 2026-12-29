[![make.fun](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/c/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/aoling-15/curling-20261229/rank.svg)](https://make.fun/c/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/aoling-15/curling-20261229/reward.svg)](https://make.fun/c/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

# TURNCOAT SHEET — touch soft and their stone turns blue, hit hard and it flies

One verb, a chain of consequences: feather-touch an opposing stone below
**78 px/s** and it changes team where it stands — the counting score flips,
their guard now guards for you, the rival skip must space stones against
your next convert, sweeping becomes a way to soften impact (not just add
distance), and a trailing convert is a two-point swing. Hit at or above the
threshold and ordinary takeout physics clears it instead. The aim line and
the in-canvas impact gauge show the predicted impact in green (convert),
yellow (near miss — a touch softer converts) or red (clear), computed by
the same physics that resolves the throw, so the forecast is never painted on.

![Convert moment](screenshots/1-convert-moment-impact-gauge.jpg)
![Full sheet](screenshots/2-full-sheet-many-stones.jpg)
![Codex](screenshots/3-codex-12-rinks-12-skips.jpg)
![Challenge](screenshots/4-challenge-set-piece.jpg)

## Real numbers, sampled from the data tables

- **12 rinks** — friction and curl differ per sheet; default weight scales
  with friction so the opening convert lands green on every rink.
- **12 rival skips** — skill, aggression and convert-love differ; the AI
  searches real physics, converts on purpose, and spaces stones in defence.
- **24 challenge set pieces** — preset red/blue layouts with a target score.
- **12 convert tactics, 12 achievements, 8 opening positions, 8 tips.**
- **8 stones a side, hammer, 8-end championship** (also 4-end quick,
  12-rink league ladder, challenge mode). Each end the non-hammer opening
  stone waits at the house edge, so the first throw can already convert.

## How to play

Drag on the ice or use ←/→ line, ↑/↓ weight, Q/E curl, Space to throw.
Hold S (or the Sweep button) while your stone slides to cut friction and
straighten curl — sweep to soften the impact into the green band. N mutes.
Watch the gauge: below 78 converts, 78–95 is a near miss, above clears.

Static files under `game/`, no build step, no network requests. `main.ts`
copies `game/` and `screenshots/` to the output directory and writes
`dossier.json` per the make.fun kit contract.
