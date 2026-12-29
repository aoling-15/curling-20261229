// Solution: split the ring by converting opposite reds so they cannot shield each other.
// The blue in front marks the safe curl line into the house.
import { registerChallenge } from './registry-turncoat-data.js';

registerChallenge({
  order: 8,
  name: 'Split Loyalty',
  reds: 5,
  blues: 1,
  need: 2,
  stones: 3,
  blurb: 'Divide the red ring and turn two of its own against it.',
  redSpots: [{ dx: 0, dy: -65 }, { dx: 62, dy: -20 }, { dx: 38, dy: 52 }, { dx: -38, dy: 52 }, { dx: -62, dy: -20 }],
  blueSpots: [{ dx: -150, dy: 0 }],
});
