// Solution: three flips needed, so start at the edge and work inward in order.
// Chain taps through the tight ring instead of drawing three separate lines.
import { registerChallenge } from './registry-turncoat-data.js';

registerChallenge({
  order: 12,
  name: 'Edge of Allegiance',
  reds: 5,
  blues: 2,
  need: 3,
  stones: 4,
  blurb: 'Five reds on the edge of allegiance — push three over.',
  redSpots: [{ dx: 0, dy: -58 }, { dx: 55, dy: -18 }, { dx: 34, dy: 47 }, { dx: -34, dy: 47 }, { dx: -55, dy: -18 }],
  blueSpots: [{ dx: -170, dy: -70 }, { dx: -150, dy: 80 }],
});
