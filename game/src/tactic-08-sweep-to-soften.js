// Tactic 08 — Sweep to Soften
// Systems changed: sweeping (刷冰), line choice (选线), and scoring (计分).
// Sweeping stretches the stone out and bleeds its pace over a longer run, so
// a delivery that left the hand too hot can still arrive under the convert
// threshold instead of smashing the target away.
import { registerTactic } from './registry-turncoat-data.js';

registerTactic({
  order: 8,
  name: 'Sweep to Soften',
  when: 'Use it when your stone is travelling on line for a convert but carrying slightly too much weight.',
  how: 'Sweep hard early to lengthen the slide and shed pace so the final impact falls below the threshold of 78 and the stone flips instead of flying.',
  gaugeHint: 'If the needle starts in the yellow band, sweep from release and watch it settle toward green before contact.',
});
