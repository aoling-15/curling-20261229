// One stone, one timestep: friction bleeds speed, spin curls the line late
// as the stone slows. Sweeping cuts friction (stone travels farther) and
// straightens the curl — which is how a player softens an impact into the
// convert zone instead of merely adding distance.
import { G } from './registry-turncoat-data.js';

export function stepStone(s, dt, sweep) {
  const sp = Math.hypot(s.vx, s.vy);
  if (sp <= 0) return;
  const fric = G.rink.friction * (sweep ? 0.45 : 1);
  const curlA = G.rink.curl * s.spin * (sp / 220) * (sweep ? 0.5 : 1);
  const px = -s.vy / sp, py = s.vx / sp;
  s.vx += px * curlA * dt;
  s.vy += py * curlA * dt;
  const ns = Math.max(0, sp - fric * dt);
  const k = sp > 0 ? ns / sp : 0;
  s.vx *= k; s.vy *= k;
  s.x += s.vx * dt; s.y += s.vy * dt;
  if (ns < 2) { s.vx = 0; s.vy = 0; }
}

export function stoneSpeed(s) { return Math.hypot(s.vx, s.vy); }
