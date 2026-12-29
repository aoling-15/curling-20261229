// Tactic 09 — Curl Around the Guard
// Systems changed: line choice (选线), sweeping (刷冰), scoring (计分), and AI replies.
// A turning stone bends around the guard the opponent trusted, converting the
// hidden counter behind it while the guard itself never gets touched.
import { registerTactic } from './registry-turncoat-data.js';

registerTactic({
  order: 9,
  name: 'Curl Around the Guard',
  when: 'Use it when a guard hides the counting stone from every straight line but the side of the house is open.',
  how: 'Play the turn that bends your stone around the guard and arrives below the impact threshold of 78 for a convert from the flank.',
  gaugeHint: 'Hold the needle in the green band and let curl, not weight, do the work of reaching the hidden stone.',
});
