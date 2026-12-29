// Solution: guard, pin and flank reds all sit tight; two clean flips are required.
// Convert the guard first, then freeze onto the pin red behind your own stone.
import { registerChallenge } from './registry-turncoat-data.js';

registerChallenge({
  order: 23,
  name: 'Perfect Defection',
  reds: 4,
  blues: 1,
  need: 2,
  stones: 3,
  blurb: 'Only a perfect defection cracks this guarded heart.',
  redSpots: [{ dx: -142, dy: -35 }, { dx: -12, dy: -28 }, { dx: 38, dy: 8 }, { dx: -18, dy: 42 }],
  blueSpots: [{ dx: -205, dy: 45 }],
});
