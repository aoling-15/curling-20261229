// Tactic 02 — Guard Steal
// Systems changed: scoring (计分), line choice (选线), AI replies, and match score (比分).
// Converting the guard itself turns their protection into your protection, so
// the AI must now solve the very wall it built before it can reach the house.
import { registerTactic } from './registry-turncoat-data.js';

registerTactic({
  order: 2,
  name: 'Guard Steal',
  when: 'Use it when an opponent guard sits on the centre line shielding their counting stones behind it.',
  how: 'Tap the guard with impact under the threshold of 78 so it flips to your colour and keeps guarding, now for you.',
  gaugeHint: 'Aim for the low end of the green band because a guard needs only a touch, never a shove.',
});
