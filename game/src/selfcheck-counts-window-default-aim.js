// Honest self-checks, run once at boot: advertised counts are the real
// table sizes, soft touches convert and hard hits do not, the convert
// window is wide enough to aim at, and the preset teaching throw converts
// the opening red on every one of the 12 rinks (impact below 88).
import { G, RINKS, SKIPS, CHALLENGES, sortedRinks } from './registry-turncoat-data.js';
import { HOUSE, CONVERT_SPEED, defaultAim } from './constants-convert-threshold-88.js';
import { launchStone, simulate } from './physics-simulate-preview-ai-live.js';
import { endScore } from './scoring-house-counting-stones.js';

export function selfCheck() {
  const lines = [];
  let ok = true;
  const assert = (c, m) => {
    if (!c) { ok = false; console.error('SELF-CHECK FAIL:', m); }
    lines.push((c ? 'ok ' : 'FAIL ') + m);
  };
  assert(RINKS.length === 12 && SKIPS.length === 12 && CHALLENGES.length === 24,
    'counts 12 rinks / 12 skips / 24 challenges');
  assert(new Set(sortedRinks().map((r) => r.friction + '/' + r.curl)).size >= 10,
    'rinks differ in friction/curl');
  const soft = simulate([
    { x: 600, y: 240, vx: 0, vy: 0, spin: 0, team: 'R' },
    { x: 520, y: 240, vx: 70, vy: 0, spin: 0, team: 'B', moving: true },
  ], 6);
  assert(soft.events.some((e) => e.type === 'convert'), 'soft touch converts');
  const hard = simulate([
    { x: 600, y: 240, vx: 0, vy: 0, spin: 0, team: 'R' },
    { x: 520, y: 240, vx: 330, vy: 0, spin: 0, team: 'B', moving: true },
  ], 6);
  assert(!hard.events.some((e) => e.type === 'convert'), 'hard hit clears, no convert');
  // Convert window: launch speeds that reach the opening red (960,240)
  // with impact below the 88 threshold.
  let winLo = null;
  let winHi = null;
  for (let p = 150; p <= 240; p++) {
    const sim = simulate([
      { x: 960, y: 240, vx: 0, vy: 0, spin: 0, team: 'R' },
      launchStone('B', 0, p, 0),
    ], 14);
    if (sim.firstHit && sim.firstHit.impact < CONVERT_SPEED) {
      if (winLo === null) winLo = p;
      winHi = p;
    }
  }
  assert(winHi !== null && winHi - winLo + 1 >= 15,
    'convert window at least 15 wide, got ' + (winHi === null ? 0 : winHi - winLo + 1));
  console.log('convert window launch speed', winLo, '-', winHi,
    'width', winHi === null ? 0 : winHi - winLo + 1);
  // Default (teaching) aim converts the opening red on EVERY rink, and the
  // default rink's first-throw impact is in the green zone.
  const keepRink = G.rink;
  let defImpact = null;
  for (const r of sortedRinks()) {
    G.rink = r;
    const da = defaultAim(r);
    const d = simulate([
      { x: 960, y: 240, vx: 0, vy: 0, spin: 0, team: 'R' },
      launchStone('B', da.angle / 10, da.power, da.spin),
    ], 14);
    assert(d.events.some((e) => e.type === 'convert'), 'default aim converts on ' + r.name);
    const impact = d.firstHit ? Math.round(d.firstHit.impact) : null;
    assert(impact !== null && impact < CONVERT_SPEED,
      'default impact < ' + CONVERT_SPEED + ' on ' + r.name + ' (' + impact + ')');
    if (keepRink && r.name === keepRink.name) defImpact = impact;
    console.log('default aim', r.name, 'power', da.power, 'impact', impact);
  }
  G.rink = keepRink;
  console.log('default aim impact (default rink)', defImpact);
  assert(defImpact !== null && defImpact < CONVERT_SPEED,
    'FIRST THROW converts: impact ' + defImpact + ' < ' + CONVERT_SPEED);
  const sc = endScore([
    { x: HOUSE.x, y: HOUSE.y, team: 'B' },
    { x: HOUSE.x + 30, y: HOUSE.y, team: 'B' },
    { x: HOUSE.x + 60, y: HOUSE.y, team: 'R' },
  ]);
  assert(sc.team === 'B' && sc.points === 2, 'scoring counts closest team only');
  console.log('TURNCOAT SHEET self-checks done',
    RINKS.length + ' rinks · ' + SKIPS.length + ' rival skips · ' +
    CHALLENGES.length + ' challenge set pieces · convert threshold ' + CONVERT_SPEED + ' px/s');
  if (typeof window !== 'undefined') window.__selfcheck = { ok, lines, defImpact };
  return ok;
}
