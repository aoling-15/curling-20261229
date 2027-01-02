// One physics step for one stone: curl bends the line, friction eats speed.
// Preview, AI search and live play all run this exact function, so the
// impact gauge never lies about what a throw will do.
export function stepStone(s, dt, sweep, rink) {
  const sp = Math.hypot(s.vx, s.vy);
  if (sp <= 0) return;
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
