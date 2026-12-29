// Tactic 11 — Freeze the Counting Stone
// Systems changed: scoring (计分), AI replies, line choice (选线), and match score (比分).
// A stone frozen tight against their counter makes any convert attempt a
// gamble, because the tap that flips one stone is likely to move both.
import { registerTactic } from './registry-turncoat-data.js';

registerTactic({
  order: 11,
  name: 'Freeze the Counting Stone',
  when: 'Use it when the opponent holds shot stone and you cannot reach it cleanly for a convert of your own.',
  how: 'Draw your stone to rest touching theirs so any reply soft enough to stay under the impact threshold of 78 also disturbs the frozen pair and spoils the convert.',
  gaugeHint: 'Creep into the low green band and stop the moment your stone kisses theirs, with no follow-through weight at all.',
});
