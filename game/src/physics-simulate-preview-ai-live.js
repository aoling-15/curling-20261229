// The same step+collide pair drives three things: the aim preview the
// player reads, the rival skip's shot search, and live play. No separate
// "preview physics" that could lie about the convert zone.
import { HACK, STONE_R } from './constants-convert-threshold-88.js';
import { stepStone, stoneSpeed } from './physics-step-stone-friction-curl.js';
import { collide } from './physics-collide-convert-or-clear.js';

export function launchStone(team, angleDeg, power, spin) {
  const a = angleDeg * Math.PI / 180;
  return {
    x: HACK.x, y: HACK.y,
    vx: Math.cos(a) * power, vy: Math.sin(a) * power,
    spin: spin / 100, team, moving: true, flip: 0,
  };
}

export function simulate(list, seconds) {
  const ss = list.map((s) => ({ ...s }));
  const events = [];
  let firstHit = null;
  const dt = 1 / 120;
  const steps = Math.floor(seconds / dt);
  for (let i = 0; i < steps; i++) {
    let any = false;
    for (const s of ss) {
      s.moving = stoneSpeed(s) > 0;
      if (s.moving) { any = true; stepStone(s, dt, !!s.sweep); }
    }
    for (let a = 0; a < ss.length; a++) {
      for (let b = a + 1; b < ss.length; b++) {
        const before = events.length;
        collide(ss[a], ss[b], events);
        if (!firstHit) {
          for (let e = before; e < events.length; e++) {
            if (events[e].type === 'hit') firstHit = events[e];
          }
        }
      }
    }
    if (!any) break;
  }
  return { stones: ss, events, firstHit };
}

// Dotted aim line: trace the thrown stone until contact or rest, and report
// the predicted first impact so the gauge can colour the zone honestly.
export function previewPath(stones, thrower, aim) {
  const sim = simulate([...stones, launchStone(thrower, aim.angle / 10, aim.power, aim.spin)], 14);
  const probe = launchStone(thrower, aim.angle / 10, aim.power, aim.spin);
  const path = [];
  const dt = 1 / 60;
  for (let i = 0; i < 60 * 14; i++) {
    path.push([probe.x, probe.y]);
    stepStone(probe, dt, false);
    let hit = false;
    for (const o of stones) {
      if (Math.hypot(o.x - probe.x, o.y - probe.y) < STONE_R * 2) { hit = true; break; }
    }
    if (hit || stoneSpeed(probe) <= 0) break;
  }
  return { path, firstHit: sim.firstHit, end: sim.stones[sim.stones.length - 1] };
}
