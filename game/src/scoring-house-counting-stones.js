// Curling scoring: only the team with the closest stone counts, one point
// per stone closer than the opponent's best. A convert can flip all of it
// without a single stone leaving the house.
import { HOUSE, STONE_R } from './constants-convert-threshold-88.js';

export function houseStones(list) {
  return list
    .filter((s) => Math.hypot(s.x - HOUSE.x, s.y - HOUSE.y) <= HOUSE.r + STONE_R)
    .map((s) => ({ s, d: Math.hypot(s.x - HOUSE.x, s.y - HOUSE.y) }))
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

// Positional value used by the rival skip's search: current count dominates,
// then proximity of every stone in the house.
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
