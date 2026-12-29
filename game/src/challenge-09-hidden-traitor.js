// Solution: both reds hug the centre, so come in on a wide curl around the blues.
// A soft freeze converts one; the second needs a precise tap, not power.
import { registerChallenge } from './registry-turncoat-data.js';

registerChallenge({
  order: 9,
  name: 'Hidden Traitor',
  reds: 2,
  blues: 2,
  need: 3,
  stones: 4,
  blurb: 'Two reds hide at the heart — coax out a traitor, then another.',
  redSpots: [{ dx: 25, dy: -30 }, { dx: -30, dy: 25 }],
  blueSpots: [{ dx: -120, dy: -50 }, { dx: -110, dy: 60 }],
});
