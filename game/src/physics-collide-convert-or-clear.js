// Stone-on-stone contact, where the hook lives: a soft touch below the
// threshold records a convert event (the victim flips team in place, keeping
// its counting position and guard duty for its new side); a hard hit is a
// plain elastic takeout. Same code path for preview, AI search and live play,
// so the gauge forecast is the physics that will actually happen.
import { CONVERT_SPEED, STONE_R } from './constants-convert-threshold-78.js';

export function collide(a, b, events) {
  const dx = b.x - a.x, dy = b.y - a.y;
  const d2 = dx * dx + dy * dy, min = STONE_R * 2;
  if (d2 >= min * min || d2 === 0) return;
  const d = Math.sqrt(d2), nx = dx / d, ny = dy / d;
  const overlap = (min - d) / 2;
  a.x -= nx * overlap; a.y -= ny * overlap;
  b.x += nx * overlap; b.y += ny * overlap;
  const rvx = b.vx - a.vx, rvy = b.vy - a.vy;
  const rel = rvx * nx + rvy * ny;
  if (rel >= 0) return;
  const impact = -rel;
  if (events && a.team !== b.team && impact < CONVERT_SPEED && (a.moving || b.moving)) {
    const victim = a.moving ? b : a;
    const attacker = a.moving ? a : b;
    events.push({ type: 'convert', victim, attacker, impact });
  }
  const rest = 0.92, imp = -(1 + rest) * rel / 2;
  a.vx -= imp * nx; a.vy -= imp * ny;
  b.vx += imp * nx; b.vy += imp * ny;
  if (events) events.push({ type: 'hit', impact, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
}
