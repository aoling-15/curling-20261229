// One physics step for one stone: sheet friction slows it, spin curls it
// sideways (more curl as it slows, like real ice), sweeping cuts both.
import { G } from './registry-turncoat-data.js';

export function stoneSpeed(s) { return Math.hypot(s.vx, s.vy); }

export function stepStone(s, dt, sweep) {
  const sp = stoneSpeed(s);
  if (sp <= 0) return;
  const rink = G.rink || { friction: 24, curl: 12 };
  const fric = rink.friction * (sweep ? 0.45 : 1);
  const curlA = rink.curl * s.spin * (sp / 220) * (sweep ? 0.5 : 1);
  const px = -s.vy / sp;
  const py = s.vx / sp;
  s.vx += px * curlA * dt;
  s.vy += py * curlA * dt;
  const ns = Math.max(0, sp - fric * dt);
  const k = sp > 0 ? ns / sp : 0;
  s.vx *= k;
  s.vy *= k;
  s.x += s.vx * dt;
  s.y += s.vy * dt;
  if (ns < 2) { s.vx = 0; s.vy = 0; }
}
