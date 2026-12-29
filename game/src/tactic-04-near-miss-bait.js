// Tactic 04 — Near-Miss Bait
// Systems changed: AI replies, line choice (选线), scoring (计分), and match score (比分).
// Parking your stone a whisker from theirs invites the AI to attempt a convert
// of its own, and a slightly heavy reply turns its baited stone into a miss
// that opens the house for your next delivery.
import { registerTactic } from './registry-turncoat-data.js';

registerTactic({
  order: 4,
  name: 'Near-Miss Bait',
  when: 'Use it when you lead the end and want to tempt the opponent into a risky convert instead of a safe draw.',
  how: 'Leave your stone close enough to invite a tap but angled so any reply above the impact threshold of 78 knocks it clear and wastes their shot.',
  gaugeHint: 'Judge your own delivery by the yellow band, firm enough to reach the bait spot yet soft enough to stop dead beside their stone.',
});
