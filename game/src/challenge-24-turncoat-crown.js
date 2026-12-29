// Solution: final crown — a red guard plus a tight ring, three flips to win.
// Turn the guard, chain the ring, and keep every converted stone counting.
import { registerChallenge } from './registry-turncoat-data.js';

registerChallenge({
  order: 24,
  name: 'Turncoat Crown',
  reds: 5,
  blues: 2,
  need: 3,
  stones: 4,
  blurb: 'Claim the turncoat crown: guard, ring and heart must fall.',
  redSpots: [{ dx: -150, dy: 0 }, { dx: 0, dy: -45 }, { dx: 44, dy: -10 }, { dx: 26, dy: 38 }, { dx: -30, dy: 36 }],
  blueSpots: [{ dx: -215, dy: -75 }, { dx: -190, dy: 80 }],
});
