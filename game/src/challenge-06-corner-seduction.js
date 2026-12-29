// Solution: work the corners first, where a light tap flips without jamming the centre.
// Save the middle red for last once both blues clear the line.
import { registerChallenge } from './registry-turncoat-data.js';

registerChallenge({
  order: 6,
  name: 'Corner Seduction',
  reds: 3,
  blues: 2,
  need: 3,
  stones: 4,
  blurb: 'Convert all three corner reds, one whispered tap at a time.',
  redSpots: [{ dx: 60, dy: -60 }, { dx: -65, dy: -30 }, { dx: 10, dy: 65 }],
  blueSpots: [{ dx: -160, dy: -80 }, { dx: -140, dy: 40 }],
});
