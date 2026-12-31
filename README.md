[![make.fun](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/c/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/aoling-15/curling-20261229/rank.svg)](https://make.fun/c/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/aoling-15/curling-20261229/reward.svg)](https://make.fun/c/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

# TURNCOAT SHEET

Touch soft and their stone turns your colour. Hit hard and it flies.

Curling with one rule changed: if your stone touches an opponent stone at an
impact below **88 px/s**, it changes team where it stands — the counting
score flips, their guard becomes your guard, and their next shot has to be
replanned around a stone that used to be theirs. At or above 88 px/s it is
ordinary takeout physics. A converted stone keeps a dashed ghost outline of
its old colour, so the sheet always shows who stole what.

Your very first throw is set up for you: the aim is preset into the green
zone, the banner says **SOFT TOUCH = CONVERT!**, and one press of Space
turns the opening red stone blue. After that the sliders unlock and the
choice is yours — feather it and convert, or smash it and clear.

## What's in the game

- **Quick match by default** — 4 ends on Northgate Club ice against
  Marta the Wall. One rink, one opponent, straight into the convert.
- **12 rinks** with genuinely different friction and curl, **12 rival
  skips** with different skill / aggression / convert-love personalities,
  a **league ladder** across all 12 rinks, an 8-end championship, and
  **24 challenge set pieces** — all waiting in the folded
  "More" menu beside the sheet, plus a codex that lists every rink and
  skip with its real numbers.
- **One impact scale everywhere**: green 0–88 converts, yellow 88–105 is a
  near miss, red above clears. The side-panel band, its marker and the
  in-canvas gauge all use the same 88/170 scale, and the aim line is
  coloured by the predicted zone before you throw.
- **Real physics, shared**: the aim preview, the rival skip's shot search
  and live play all run the same step/collide simulation, so the gauge
  never lies. Skips search draw / guard / convert / takeout candidates and
  convert on purpose when their personality says so.
- Sweeping, curl spin, hammer rules, an opening stone at the house edge
  each end, achievements, and a convert celebration — particles, a
  three-note rise, a ⚡ CONVERTED! banner that names the direction
  (RED → BLUE or BLUE → RED), and a SCORE FLIPS pulse on the count.

## Controls

- **Space** throw · **← →** line · **↑ ↓** weight · **Q / E** curl spin
- Drag on the ice to aim (direction + distance = weight)
- Hold **S** (or the Sweep button) to sweep · **N** mute
- Watch the gauge: below 88 converts, 88–105 is a near miss, above clears.

Open `game/index.html` in a browser to play. Self-checks run at boot and
assert the counts (12 / 12 / 24), the convert window, and that the preset
first throw converts on every rink.
