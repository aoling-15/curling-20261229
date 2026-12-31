// The rival skip searches the real physics: draw, guard, soft convert and
// hard takeout candidates are all simulated, then scored with the skip's
// own personality (skill = noise, aggression = removal bonus,
// convertLove = how much it prizes turning your stones).
import { G } from './registry-turncoat-data.js';
import { launchStone, simulate } from './physics-simulate-preview-ai-live.js';
import { shotValue } from './scoring-house-counting-stones.js';
import { HOUSE } from './constants-convert-threshold-88.js';

export function aiChoose() {
  const team = 'R';
  const skip = G.skip || { skill: 0.9, aggression: 0.3, convertLove: 0.4 };
  let best = null;
  const cands = [];
  for (let ang = -70; ang <= 70; ang += 7) {
    for (const pw of [155, 180, 200, 218, 240, 280, 350]) {
      for (const sp of [-45, 0, 45]) cands.push({ ang: ang / 10, pw, sp });
    }
  }
  for (const c of cands) {
    const sim = simulate([...G.stones, launchStone(team, c.ang, c.pw, c.sp)], 11);
    let v = shotValue(sim.stones, team);
    const conv = sim.events.filter((e) => e.type === 'convert' && e.attacker.team === team).length;
    v += conv * skip.convertLove * 55;
    const removed = G.stones.filter((o) => o.team !== team).length -
      sim.stones.filter((o) => o.team !== team && o.x < 1240 && o.y > 20 && o.y < 460).length;
    v += removed * skip.aggression * 25;
    // Spacing defence: a convert-loving skip avoids parking its own stone
    // where you can feather-turn it straight back.
    for (const o of sim.stones) {
      if (o.team === team && Math.hypot(o.x - HOUSE.x, o.y - HOUSE.y) < HOUSE.r && skip.convertLove > 0.4) v -= 4;
    }
    v += (Math.random() - 0.5) * (1 - skip.skill) * 60;
    if (!best || v > best.v) best = { ...c, v };
  }
  return best;
}
