// Real curling scoring: only the team owning the stone closest to the button
// scores, one point per stone closer than the opponent's best. A converted
// stone keeps its exact position, so one soft touch can swing two points —
// theirs stops counting and yours starts, in the same spot.
import { HOUSE, STONE_R } from './constants-convert-threshold-78.js';

export function houseStones(list) {
  return list
    .filter(s => Math.hypot(s.x - HOUSE.x, s.y - HOUSE.y) <= HOUSE.r + STONE_R)
    .map(s => ({ s, d: Math.hypot(s.x - HOUSE.x, s.y - HOUSE.y) }))
    .sort((a, b) => a.d - b.d);
}

export function endScore(list) {
  const h = houseStones(list);
  if (!h.length) return { team: null, points: 0 };
  const team = h[0].s.team;
  let pts = 0;
  for (const e of h) {
    if (e.s.team === team) pts++;
    else break;
  }
  return { team, points: pts };
}

// Positional value the AI maximises: counting stones dominate, then proximity.
export function shotValue(list, team) {
  const sc = endScore(list);
  let v = 0;
  if (sc.team === team) v += sc.points * 100;
  else if (sc.team) v -= sc.points * 100;
  for (const s of list) {
    const d = Math.hypot(s.x - HOUSE.x, s.y - HOUSE.y);
    if (d < HOUSE.r + STONE_R) v += (s.team === team ? 1 : -1) * (30 - d / 6);
  }
  return v;
}
