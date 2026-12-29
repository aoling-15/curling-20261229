// Solution: freeze onto the front loyalist to flip it without opening the house.
// Then use the newly blue stone as cover for the second conversion.
import { registerChallenge } from './registry-turncoat-data.js';

registerChallenge({
  order: 11,
  name: 'Freeze the Loyalist',
  reds: 4,
  blues: 1,
  need: 2,
  stones: 3,
  blurb: 'Freeze tight to a loyalist red and thaw its allegiance.',
  redSpots: [{ dx: -45, dy: -30 }, { dx: 20, dy: -55 }, { dx: 55, dy: 25 }, { dx: -15, dy: 50 }],
  blueSpots: [{ dx: -140, dy: -30 }],
});
