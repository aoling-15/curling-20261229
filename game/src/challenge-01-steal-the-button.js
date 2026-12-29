// Solution: draw softly onto the button-side red and let the turncoat flip it blue.
// The second red is a spare target if the first conversion rolls wide.
import { registerChallenge } from './registry-turncoat-data.js';

registerChallenge({
  order: 1,
  name: 'Steal the Button',
  reds: 2,
  blues: 0,
  need: 1,
  stones: 2,
  blurb: 'Convert one loose red near the button with a gentle draw.',
  redSpots: [{ dx: 55, dy: -35 }, { dx: -45, dy: 55 }],
  blueSpots: [],
});
