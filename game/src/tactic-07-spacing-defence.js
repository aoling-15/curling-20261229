// Tactic 07 — Spacing Defence
// Systems changed: AI replies, line choice (选线), scoring (计分), and match score (比分).
// Stones spaced a full stone-width apart cannot be chained, so the opponent
// must spend one delivery per convert while your counters stay independent.
import { registerTactic } from './registry-turncoat-data.js';

registerTactic({
  order: 7,
  name: 'Spacing Defence',
  when: 'Use it when you hold two or more counting stones and fear a double turncoat chain against them.',
  how: 'Draw your next stone into the gap at an angle that breaks the line, keeping every target isolated so no soft tap under the threshold of 78 can reach a second stone.',
  gaugeHint: 'Settle in the yellow band for a firm draw that stops in the gap without nudging your own counters together.',
});
