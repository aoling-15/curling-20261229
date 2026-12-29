// Solution: one red sits almost on the button; usurp it with a dead-weight tap.
// The guard red is a decoy unless your curl line dies early.
import { registerChallenge } from './registry-turncoat-data.js';

registerChallenge({
  order: 22,
  name: 'Button Usurper',
  reds: 3,
  blues: 0,
  need: 1,
  stones: 2,
  blurb: 'Usurp the button from the red that thinks it owns it.',
  redSpots: [{ dx: -148, dy: 30 }, { dx: 8, dy: -12 }, { dx: 48, dy: 38 }],
  blueSpots: [],
});
