// Solution: one conversion is enough, but every red shields the next in the ring.
// Pick the front red and stop dead so the flipped stone stays counting.
import { registerChallenge } from './registry-turncoat-data.js';

registerChallenge({
  order: 10,
  name: 'Double Agent Ring',
  reds: 3,
  blues: 0,
  need: 1,
  stones: 2,
  blurb: 'A ring of three double agents — activate just one.',
  redSpots: [{ dx: -50, dy: -25 }, { dx: 45, dy: -35 }, { dx: 0, dy: 50 }],
  blueSpots: [],
});
