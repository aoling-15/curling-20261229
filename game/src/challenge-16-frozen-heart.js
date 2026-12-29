// Solution: the ring is tight around a frozen heart; one precise freeze flips one.
// Do not chase the centre red — the outer ring is the honest target.
import { registerChallenge } from './registry-turncoat-data.js';

registerChallenge({
  order: 16,
  name: 'Frozen Heart',
  reds: 5,
  blues: 0,
  need: 1,
  stones: 2,
  blurb: 'Five reds guard a frozen heart — melt just one allegiance.',
  redSpots: [{ dx: 0, dy: -52 }, { dx: 50, dy: -16 }, { dx: 31, dy: 42 }, { dx: -31, dy: 42 }, { dx: -50, dy: -16 }],
  blueSpots: [],
});
