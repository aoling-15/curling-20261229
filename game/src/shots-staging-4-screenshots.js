// Deterministic screenshot staging (?shot=1..4): the convert moment with
// gauge, banner, shockwaves and ghost-label pill; the full sheet; the
// codex; and a challenge set piece. Timestamps are pushed into the future
// so the convert celebration is frozen at full strength for the shot.
import { G, sortedRinks, sortedSkips } from "./registry-turncoat-data.js";
import { HOUSE, defaultAimFor } from "./constants-convert-threshold-88.js";
import {
  log, setupChallenge, updateHUD,
} from "./game-flow-ends-hammer-opening-stone.js";

export function stageShot(n) {
  G.over = false;
  G.moving = false;
  G.tutorial = false;
  G.playerThrows = 3;
  G.endNum = 6;
  G.totalEnds = 8;
  G.scoreB = 5;
  G.scoreR = 6;
  G.hammer = "B";
  G.stonesLeft = { B: 3, R: 2 };
  G.convertsThisMatch = 4;
  G.rink = sortedRinks()[11];
  G.skip = sortedSkips()[11];
  G.codexOpen = false;
  G.stones = [
    // just converted: red ghost outline + dark pill label
    { x: HOUSE.x - 8, y: HOUSE.y - 18, vx: 0, vy: 0, spin: 0, team: "B",
      flip: 0.55, wasTeam: "R", convertImpact: 41,
      convertAt: performance.now() + 60000, opening: true },
    { x: HOUSE.x - 52, y: HOUSE.y + 6, vx: 0, vy: 0, spin: 0, team: "B", flip: 0 },
    { x: HOUSE.x + 38, y: HOUSE.y + 30, vx: 0, vy: 0, spin: 0, team: "R", flip: 0 },
    { x: HOUSE.x + 66, y: HOUSE.y - 52, vx: 0, vy: 0, spin: 0, team: "R", flip: 0 },
    { x: HOUSE.x - 150, y: HOUSE.y - 70, vx: 0, vy: 0, spin: 0, team: "R", flip: 0 },
    { x: HOUSE.x - 196, y: HOUSE.y + 44, vx: 0, vy: 0, spin: 0, team: "B", flip: 0 },
    { x: 520, y: 150, vx: 0, vy: 0, spin: 0, team: "R", flip: 0 },
    { x: 430, y: 330, vx: 0, vy: 0, spin: 0, team: "B", flip: 0 },
  ];
  G.trails = [[[140, 240], [360, 226], [620, 214], [860, 222], [1003, 246]]];
  G.sweepMarks = [];
  for (let i = 0; i < 26; i++) {
    G.sweepMarks.push([640 + i * 15, 206 + Math.sin(i) * 14]);
  }
  G.lastConvert = {
    x: HOUSE.x - 8, y: HOUSE.y - 18,
    t: performance.now() + 60000, team: "B", impact: 41,
  };
  G.particles = [];
  for (let i = 0; i < 30; i++) {
    G.particles.push({
      x: HOUSE.x - 8 + (Math.random() - 0.5) * 70,
      y: HOUSE.y - 18 + (Math.random() - 0.5) * 70,
      vx: (Math.random() - 0.5) * 60, vy: (Math.random() - 0.5) * 60,
      life: 0.9, team: "B", r: 3,
    });
  }
  // v3 colour-diffusion shockwaves, mid-expansion for the shot
  G.rings = [
    { x: HOUSE.x - 8, y: HOUSE.y - 18, t0: performance.now() - 260, team: "B" },
    { x: HOUSE.x - 8, y: HOUSE.y - 18, t0: performance.now() - 90, team: "B" },
  ];
  G.thrower = "B";
  G.aim = defaultAimFor(G.rink);
  if (G.onSyncAim) G.onSyncAim();

  if (n === 2) { // full sheet, many stones, aim in the convert zone
    G.stones.push(
      { x: HOUSE.x - 30, y: HOUSE.y + 64, vx: 0, vy: 0, spin: 0, team: "R", flip: 0 },
      { x: HOUSE.x + 96, y: HOUSE.y + 8, vx: 0, vy: 0, spin: 0, team: "B", flip: 0 },
      { x: 700, y: 300, vx: 0, vy: 0, spin: 0, team: "B", flip: 0 },
    );
    G.aim = { angle: 6, power: 198, spin: -30 };
    if (G.onSyncAim) G.onSyncAim();
  }
  if (n === 3) G.codexOpen = true;
  if (n === 4) { // challenge set piece
    G.mode = "challenge";
    document.getElementById("modeSel").value = "challenge";
    G.challengeIdx = 7;
    G.lastConvert = null;
    G.rings = [];
    G.particles = [];
    setupChallenge();
    G.scoreB = 0;
    G.scoreR = 0;
    G.aim = { angle: -10, power: 200, spin: 30 };
    if (G.onSyncAim) G.onSyncAim();
  }
  log("Shot staging " + n + ": soft touch turns red to blue.");
  updateHUD();
}
