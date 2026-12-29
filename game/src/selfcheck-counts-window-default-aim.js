// Honest self-checks, run once at boot: advertised counts match the data
// tables, soft touches convert and hard hits do not, the convert window on
// finals ice is wide enough to aim at, and the friction-scaled default aim
// converts the opening stone on every one of the 12 rinks.
import {
  G, RINKS, SKIPS, CHALLENGES, countsText, sortedRinks,
} from './registry-turncoat-data.js';
import { HOUSE, CONVERT_SPEED, defaultAim } from './constants-convert-threshold-78.js';
import { launchStone, simulate } from './physics-simulate-preview-ai-live.js';
import { endScore } from './scoring-house-counting-stones.js';

export function selfCheck() {
  const assert = (c, m) => { if (!c) console.error('SELF-CHECK FAIL:', m); };
  assert(RINKS.length === 12 && SKIPS.length === 12 && CHALLENGES.length === 24, 'counts');
  assert(new Set(RINKS.map(r => r.friction + '/' + r.curl)).size >= 10, 'rinks differ');
  assert(new Set(SKIPS.map(s => s.skill + '/' + s.aggression + '/' + s.convertLove)).size === 12, 'skips differ');

  const keepRink = G.rink;
  G.rink = sortedRinks()[11];
  const soft = simulate([
    { x: 600, y: 240, vx: 0, vy: 0, spin: 0, team: 'R' },
    { x: 520, y: 240, vx: 70, vy: 0, spin: 0, team: 'B', moving: true },
  ], 6);
  assert(soft.events.some(e => e.type === 'convert'), 'soft touch converts');
  const hard = simulate([
    { x: 600, y: 240, vx: 0, vy: 0, spin: 0, team: 'R' },
    { x: 520, y: 240, vx: 330, vy: 0, spin: 0, team: 'B', moving: true },
  ], 6);
  assert(!hard.events.some(e => e.type === 'convert'), 'hard hit clears, no convert');

  let winLo = null, winHi = null;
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
  assert(winHi - winLo + 1 >= 15 && winHi - winLo + 1 <= 22,
    'convert window width 15-22, got ' + (winHi - winLo + 1));
  console.log('convert window launch speed', winLo, '-', winHi, 'width', winHi - winLo + 1);

  for (const r of sortedRinks()) {
    G.rink = r;
    const da = defaultAim(r);
    const d = simulate([
      { x: 960, y: 240, vx: 0, vy: 0, spin: 0, team: 'R' },
      launchStone('B', da.angle / 10, da.power, da.spin),
    ], 14);
    assert(d.events.some(e => e.type === 'convert'), 'default aim converts on ' + r.name);
    console.log('default aim', r.name, 'power', da.power,
      'impact', d.firstHit && Math.round(d.firstHit.impact));
  }
  G.rink = keepRink;

  const sc = endScore([
    { x: HOUSE.x, y: HOUSE.y, team: 'B' },
    { x: HOUSE.x + 30, y: HOUSE.y, team: 'B' },
    { x: HOUSE.x + 60, y: HOUSE.y, team: 'R' },
  ]);
  assert(sc.team === 'B' && sc.points === 2, 'scoring counts closest team only');
  console.log('TURNCOAT SHEET self-checks done', countsText());
}
