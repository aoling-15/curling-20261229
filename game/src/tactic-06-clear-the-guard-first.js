// Tactic 06 — Clear the Guard First
// Systems changed: line choice (选线), scoring (计分), and AI replies.
// Sometimes the guard must go rather than flip, because a converted guard
// would still block your own best line to the counting stones behind it.
import { registerTactic } from './registry-turncoat-data.js';

registerTactic({
  order: 6,
  name: 'Clear the Guard First',
  when: 'Use it when an opponent guard blocks every line into the house and converting it would leave the blockage in place.',
  how: 'Drive the guard out with impact above the threshold of 78 in the red band, accepting no convert so the next stone has an open path.',
  gaugeHint: 'Push the needle deep into the red band on purpose, since this is the one shot where softness loses.',
});
