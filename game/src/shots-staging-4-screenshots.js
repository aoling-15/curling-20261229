// Deterministic screenshot staging (?shot=1..4): the convert moment with
// its gauge and banner, a full sheet, the codex, and a challenge set piece.
import { G, sortedRinks, sortedSkips } from './registry-turncoat-data.js';
import { HOUSE, defaultAim } from './constants-convert-threshold-88.js';
import { setupChallenge, log } from './game-flow-ends-hammer-opening-stone.js';

export function stageShot(n, ui, syncAim) {
  G.over = false;
  G.moving = false;
  G.tutorial = false;
  G.codexOpen = false;
  G.endNum = 6;
  G.totalEnds = 8;
  G.scoreB = 5;
  G.scoreR = 6;
  G.hammer = 'B';
  G.thrower = 'B';
  G.stonesLeft = { B: 3, R: 2 };
  G.convertCount = 4;
  G.modeKind = 'match';
  G.rink = sortedRinks()[11];
  G.skip = sortedSkips()[11];
  if (ui) {
    ui.rinkSel.value = '11';
    ui.skipSel.value = '11';
  }
  const far = performance.now() + 60000; // keep banner/gauge/ghost frozen for the shot
  G.stones = [
    { x: HOUSE.x - 8, y: HOUSE.y - 18, vx: 0, vy: 0, spin: 0, team: 'B', flip: 0.55, wasTeam: 'R', convertImpact: 41, convertAt: far, opening: true },
    { x: HOUSE.x - 52, y: HOUSE.y + 6, vx: 0, vy: 0, spin: 0, team: 'B', flip: 0 },
    { x: HOUSE.x + 38, y: HOUSE.y + 30, vx: 0, vy: 0, spin: 0, team: 'R', flip: 0 },
    { x: HOUSE.x + 84, y: HOUSE.y - 34, vx: 0, vy: 0, spin: 0, team: 'R', flip: 0 },
    { x: HOUSE.x - 150, y: HOUSE.y - 70, vx: 0, vy: 0, spin: 0, team: 'R', flip: 0 },
    { x: HOUSE.x - 196, y: HOUSE.y + 44, vx: 0, vy: 0, spin: 0, team: 'B', flip: 0 },
    { x: 520, y: 150, vx: 0, vy: 0, spin: 0, team: 'R', flip: 0 },
    { x: 430, y: 330, vx: 0, vy: 0, spin: 0, team: 'B', flip: 0 },
  ];
  G.trails = [[[140, 240], [360, 226], [620, 214], [860, 222], [1003, 246]]];
  G.sweepMarks = [];
  for (let i = 0; i < 26; i++) G.sweepMarks.push([640 + i * 15, 206 + Math.sin(i) * 14]);
  G.lastConvert = { x: HOUSE.x - 8, y: HOUSE.y - 18, t: far, team: 'B', impact: 41 };
  G.particles = [];
  for (let i = 0; i < 30; i++) {
    G.particles.push({
      x: HOUSE.x - 8 + (Math.random() - 0.5) * 70,
      y: HOUSE.y - 18 + (Math.random() - 0.5) * 70,
      vx: (Math.random() - 0.5) * 60, vy: (Math.random() - 0.5) * 60,
      life: 0.9, team: 'B',
    });
  }
  G.aim = defaultAim(G.rink);
  if (n === 2) {
    G.lastConvert = null; // full-sheet view: aim line and predicted gauge instead of the banner
    G.stones.push(
      { x: HOUSE.x - 30, y: HOUSE.y + 64, vx: 0, vy: 0, spin: 0, team: 'R', flip: 0 },
      { x: HOUSE.x + 96, y: HOUSE.y + 8, vx: 0, vy: 0, spin: 0, team: 'B', flip: 0 },
      { x: 700, y: 300, vx: 0, vy: 0, spin: 0, team: 'B', flip: 0 });
    G.aim = { angle: 6, power: 198, spin: -30 };
  }
  if (n === 3) G.codexOpen = true;
  if (n === 4) {
    G.modeKind = 'challenge';
    G.challengeIdx = 7;
    if (ui) {
      const opt = [...ui.modeSel.options].find((o) => /challenge/i.test(o.value + o.textContent));
      if (opt) ui.modeSel.value = opt.value;
    }
    setupChallenge();
    G.scoreB = 0;
    G.scoreR = 0;
    G.aim = { angle: -10, power: 200, spin: 30 };
  }
  if (syncAim) syncAim();
  log('Shot staging ' + n + ': soft touch turns red to blue.');
  if (G.onTurnChange) G.onTurnChange();
}
