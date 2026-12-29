// Tactic 01 — Feather Convert
// Systems changed: scoring (计分), line choice (选线), and match score (比分).
// The core Turncoat verb in its purest form: a gentle tap flips an opponent
// stone to your colour instead of knocking it away, so one delivery can both
// erase their counter and add one of yours in the same spot.
import { registerTactic } from './registry-turncoat-data.js';

registerTactic({
  order: 1,
  name: 'Feather Convert',
  when: 'Use it whenever an opponent stone is counting and you have a clear, straight path to reach it.',
  how: 'Deliver a soft draw-weight tap that strikes below the impact threshold of 78 so the stone turns coat instead of being driven out.',
  gaugeHint: 'Release while the impact needle sits in the green band and let the stone arrive with barely a kiss.',
});
