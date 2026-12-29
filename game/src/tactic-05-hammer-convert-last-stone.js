// Tactic 05 — Hammer Convert, Last Stone
// Systems changed: scoring (计分), match score (比分), and AI replies.
// With the hammer there is no reply coming, so converting the shot stone with
// the final delivery steals the end outright instead of merely tying it.
import { registerTactic } from './registry-turncoat-data.js';

registerTactic({
  order: 5,
  name: 'Hammer Convert, Last Stone',
  when: 'Use it with the last stone of the end when the opponent holds shot stone and you own the hammer.',
  how: 'Tap their shot stone below the impact threshold of 78 so it becomes yours and the end is scored with no chance of an answer.',
  gaugeHint: 'Trust the green band and resist adding extra weight just because it is the final stone.',
});
