// Self-checks at boot: honest asserts on the real data tables and the real
// physics — counts, soft converts / hard clears, the convert window, the
// preset first throw converting on every rink, and the v3 soft-touch
// assist preset converting within the first three throws.
import {
  G, countsText, sortedAchievements, sortedChallenges, sortedModes,
  sortedOpenings, sortedRinks, sortedSkips, sortedTactics, sortedTips,
} from "./registry-turncoat-data.js";
import {
  CONVERT_SPEED, HOUSE, defaultAimFor,
} from "./constants-convert-threshold-88.js";
import { launchStone, simulate } from "./physics-simulate-preview-ai-live.js";
import { endScore } from "./scoring-house-counting-stones.js";
import { assistAim } from "./game-flow-ends-hammer-opening-stone.js";

export function runSelfChecks() {
  const assert = (c, m) => { if (!c) console.error("SELF-CHECK FAIL:", m); };
  const rinks = sortedRinks();
  const skips = sortedSkips();
  assert(rinks.length === 12 && skips.length === 12 &&
    sortedChallenges().length === 24, "counts 12/12/24");
  assert(sortedModes().length === 4 && sortedOpenings().length === 8 &&
    sortedTactics().length === 12 && sortedAchievements().length === 12 &&
    sortedTips().length === 8, "counts modes/openings/tactics/achievements/tips");
  assert(new Set(rinks.map((r) => r.friction + "/" + r.curl)).size >= 10,
    "rinks differ");
  assert(new Set(skips.map((s) => s.skill + "/" + s.aggression + "/" +
    s.convertLove)).size === 12, "skips differ");

  // Soft touch converts, hard hit does not (threshold 88).
  const soft = simulate([
    { x: 600, y: 240, vx: 0, vy: 0, spin: 0, team: "R" },
    { x: 520, y: 240, vx: 70, vy: 0, spin: 0, team: "B", moving: true },
  ], 6, G.rink);
  assert(soft.events.some((e) => e.type === "convert"), "soft touch converts");
  const hard = simulate([
    { x: 600, y: 240, vx: 0, vy: 0, spin: 0, team: "R" },
    { x: 520, y: 240, vx: 330, vy: 0, spin: 0, team: "B", moving: true },
  ], 6, G.rink);
  assert(!hard.events.some((e) => e.type === "convert"),
    "hard hit clears, no convert");

  // Convert window: launch speeds that reach the opening red (960,240)
  // with impact below the threshold.
  let winLo = null;
  let winHi = null;
  for (let p = 150; p <= 240; p++) {
    const sim = simulate([
      { x: 960, y: 240, vx: 0, vy: 0, spin: 0, team: "R" },
      launchStone("B", 0, p, 0),
    ], 14, G.rink);
    if (sim.firstHit && sim.firstHit.impact < CONVERT_SPEED) {
      if (winLo === null) winLo = p;
      winHi = p;
    }
  }
  assert(winHi - winLo + 1 >= 15,
    "convert window at least 15 wide, got " + (winHi - winLo + 1));
  console.log("convert window launch speed", winLo, "-", winHi,
    "width", winHi - winLo + 1);

  // Default aim (friction-scaled weight) converts the opening red on
  // EVERY rink — the first throw is a guaranteed teaching convert.
  let defImpact = null;
  for (const r of rinks) {
    const da = defaultAimFor(r);
    const d = simulate([
      { x: 960, y: 240, vx: 0, vy: 0, spin: 0, team: "R" },
      launchStone("B", da.angle / 10, da.power, da.spin),
    ], 14, r);
    assert(d.events.some((e) => e.type === "convert"),
      "default aim converts on " + r.name);
    if (r === G.rink) defImpact = d.firstHit && Math.round(d.firstHit.impact);
    console.log("default aim", r.name, "power", da.power,
      "impact", d.firstHit && Math.round(d.firstHit.impact));
  }
  console.log("default aim impact (default rink)", defImpact);
  assert(defImpact !== null && defImpact < CONVERT_SPEED,
    "FIRST THROW converts: impact " + defImpact + " < " + CONVERT_SPEED);

  // v3 assist: preset aim on throws 2-3 feather-converts the nearest red.
  const keepStones = G.stones;
  const keepThrows = G.playerThrows;
  const keepTutorial = G.tutorial;
  G.stones = [
    { x: 975, y: 225, vx: 0, vy: 0, spin: 0, team: "R", flip: 0 },
    { x: 1010, y: 265, vx: 0, vy: 0, spin: 0, team: "R", flip: 0 },
  ];
  G.playerThrows = 1;
  G.tutorial = false;
  const assistOk = assistAim();
  const assistSim = simulate(
    [...G.stones, launchStone("B", G.aim.angle / 10, G.aim.power, G.aim.spin)],
    11, G.rink,
  );
  assert(assistOk && assistSim.events.some(
    (e) => e.type === "convert" && e.attacker.team === "B"),
    "v3 assist aim converts within first 3 throws");
  console.log("v3 assist aim", G.aim, "impact",
    assistSim.firstHit && Math.round(assistSim.firstHit.impact));
  G.stones = keepStones;
  G.playerThrows = keepThrows;
  G.tutorial = keepTutorial;
  G.msgLog = [];
  document.getElementById("log").innerHTML = "";

  const sc = endScore([
    { x: HOUSE.x, y: HOUSE.y, team: "B" },
    { x: HOUSE.x + 30, y: HOUSE.y, team: "B" },
    { x: HOUSE.x + 60, y: HOUSE.y, team: "R" },
  ]);
  assert(sc.team === "B" && sc.points === 2, "scoring counts closest team only");
  console.log("TURNCOAT SHEET self-checks done", countsText());
}
