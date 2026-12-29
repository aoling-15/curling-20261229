// Tactic 12 — Comeback Convert
// Systems changed: match score (比分), scoring (计分), AI replies, and line choice (选线).
// Trailing late, a convert is worth more than a draw because it removes their
// point and adds yours at once, closing a gap no single draw could close.
import { registerTactic } from './registry-turncoat-data.js';

registerTactic({
  order: 12,
  name: 'Comeback Convert',
  when: 'Use it in the final ends when you trail on the scoreboard and a safe single point will not be enough.',
  how: 'Hunt the convert on their best stone and keep impact below the threshold of 78 so the two-point swing starts the comeback instead of a takeout that only blanks the end.',
  gaugeHint: 'Ignore the temptation of the red band and live in the green, because the comeback needs their stone alive and wearing your colour.',
});
