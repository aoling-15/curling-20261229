// Whole-sheet simulation on cloned stones. The aim preview, the AI skip's
// candidate search and the convert-window self-check all run this exact
// stepper, so a promised impact number is never a painted-on forecast.
import { HACK, STONE_R } from './constants-convert-threshold-78.js';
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
  const ss = list.map(s => ({ ...s }));
  const events = [];
  let firstHit = null;
  const dt = 1 / 120, steps = Math.floor(seconds / dt);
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

// Dotted aim path: integrate the thrown stone alone until contact or rest.
export function previewPath(stones, thrower, aim) {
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
  const sim = simulate([...stones, launchStone(thrower, aim.angle / 10, aim.power, aim.spin)], 14);
  return { path, firstHit: sim.firstHit, events: sim.events };
}
