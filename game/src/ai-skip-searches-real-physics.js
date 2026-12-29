// The rival skip searches angle x weight x curl candidates through the real
// physics, scoring each by counting position plus personality terms:
// convertLove rewards stealing your stones soft, aggression rewards clearing
// them hard, and a spacing term stops convert-loving skips parking a stone
// where you can feather-convert it next. Skill sets the noise.
import { G } from './registry-turncoat-data.js';
import { launchStone, simulate } from './physics-simulate-preview-ai-live.js';
import { shotValue } from './scoring-house-counting-stones.js';
import { HOUSE } from './constants-convert-threshold-78.js';

export function aiChoose() {
  const team = 'R';
  const { skill, aggression, convertLove } = G.skip;
  let best = null;
  const cands = [];
  for (let ang = -70; ang <= 70; ang += 7) {
    for (const pw of [155, 180, 200, 218, 240, 280, 350]) {
      for (const sp of [-45, 0, 45]) cands.push({ ang: ang / 10, pw, sp });
    }
  }
  for (const c of cands) {
    const s = launchStone(team, c.ang, c.pw, c.sp);
    const sim = simulate([...G.stones, s], 11);
    let v = shotValue(sim.stones, team);
    const conv = sim.events.filter(e => e.type === 'convert' && e.attacker.team === team).length;
    v += conv * convertLove * 55;
    const removed = G.stones.filter(o => o.team !== team).length -
      sim.stones.filter(o => o.team !== team && o.x < 1240 && o.y > 20 && o.y < 460).length;
    v += removed * aggression * 25;
    for (const o of sim.stones) {
      if (o.team === team && Math.hypot(o.x - HOUSE.x, o.y - HOUSE.y) < HOUSE.r && convertLove > 0.4) v -= 4;
    }
    v += (Math.random() - 0.5) * (1 - skill) * 60;
    if (!best || v > best.v) best = { ...c, v };
  }
  return best;
}
