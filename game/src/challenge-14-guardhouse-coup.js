// Solution: convert the red guard first to open the guardhouse, then strike inside.
// The blue marks the outside line if you would rather curl around both.
import { registerChallenge } from './registry-turncoat-data.js';

registerChallenge({
  order: 14,
  name: 'Guardhouse Coup',
  reds: 3,
  blues: 1,
  need: 2,
  stones: 3,
  blurb: 'Turn the guard, then stage a coup inside the house.',
  redSpots: [{ dx: -130, dy: -25 }, { dx: -20, dy: 35 }, { dx: 40, dy: -25 }],
  blueSpots: [{ dx: -190, dy: 60 }],
});
