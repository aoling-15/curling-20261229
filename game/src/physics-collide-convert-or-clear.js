// Stone-on-stone collision. The turncoat rule lives here: a moving stone
// that touches an opponent stone below CONVERT_SPEED emits a convert event
// (the victim changes team where it stands); a harder hit is a plain
// takeout. Either way the elastic impulse still applies.
import { CONVERT_SPEED, STONE_R } from "./constants-convert-threshold-88.js";

export function collide(a, b, events) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const d2 = dx * dx + dy * dy;
  const min = STONE_R * 2;
  if (d2 >= min * min || d2 === 0) return;
  const d = Math.sqrt(d2);
  const nx = dx / d;
  const ny = dy / d;
  const overlap = (min - d) / 2;
  a.x -= nx * overlap;
  a.y -= ny * overlap;
  b.x += nx * overlap;
  b.y += ny * overlap;
  const rvx = b.vx - a.vx;
  const rvy = b.vy - a.vy;
  const rel = rvx * nx + rvy * ny;
  if (rel >= 0) return;
  const impact = -rel;
  if (events && a.team !== b.team && impact < CONVERT_SPEED && (a.moving || b.moving)) {
    const victim = a.moving ? b : a;
    const attacker = a.moving ? a : b;
    events.push({ type: "convert", victim, attacker, impact });
  }
  const rest = 0.92;
  const imp = (-(1 + rest) * rel) / 2;
  a.vx -= imp * nx;
  a.vy -= imp * ny;
  b.vx += imp * nx;
  b.vy += imp * ny;
  if (events) events.push({ type: "hit", impact, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
}
