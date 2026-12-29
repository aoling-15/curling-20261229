// Solution: the house is crowded, so pick the outermost red for the easiest flip.
// One conversion is enough; do not scatter the ring with a heavy hit.
import { registerChallenge } from './registry-turncoat-data.js';

registerChallenge({
  order: 4,
  name: 'Button Siege',
  reds: 5,
  blues: 0,
  need: 1,
  stones: 2,
  blurb: 'Five reds ring the button — seduce the easiest one away.',
  redSpots: [{ dx: 0, dy: -75 }, { dx: 70, dy: -25 }, { dx: 45, dy: 60 }, { dx: -45, dy: 60 }, { dx: -70, dy: -25 }],
  blueSpots: [],
});
