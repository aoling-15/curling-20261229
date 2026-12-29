// Tactic 10 — Score Swing, Two Points
// Systems changed: scoring (计分), match score (比分), and AI replies.
// Converting the shot stone when you already hold second shot turns their one
// point into your two, a three-point swing on the scoreboard from one tap.
import { registerTactic } from './registry-turncoat-data.js';

registerTactic({
  order: 10,
  name: 'Score Swing, Two Points',
  when: 'Use it when the opponent holds shot stone but your stone sits second closest to the button.',
  how: 'Convert their shot stone with impact under the threshold of 78 so both counting stones are yours and the end flips from minus one to plus two.',
  gaugeHint: 'Stay in the middle of the green band, since overshooting into yellow risks knocking their stone into a still-counting spot.',
});
