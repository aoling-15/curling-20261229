// Tactic 03 — Double Turncoat Chain
// Systems changed: scoring (计分), line choice (选线), sweeping (刷冰), and match score (比分).
// A converted stone that slides on and gently meets a second opponent stone
// can flip that one too, chaining one delivery into a two-stone swing.
import { registerTactic } from './registry-turncoat-data.js';

registerTactic({
  order: 3,
  name: 'Double Turncoat Chain',
  when: 'Use it when two opponent stones sit in a line with a short gap between the front stone and the one behind.',
  how: 'Strike the front stone just under the impact threshold of 78 so it converts and drifts on to tap the second stone softly enough to convert it as well.',
  gaugeHint: 'Work the top of the green band so the first stone keeps enough pace to reach its neighbour without smashing it.',
});
