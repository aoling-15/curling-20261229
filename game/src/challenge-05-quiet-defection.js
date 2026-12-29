// Solution: both reds sit closer now; feather a draw onto the nearer one first.
// Use the blue as a curl reference and convert the second red behind it.
import { registerChallenge } from './registry-turncoat-data.js';

registerChallenge({
  order: 5,
  name: 'Quiet Defection',
  reds: 2,
  blues: 1,
  need: 2,
  stones: 3,
  blurb: 'No noise, no scatter — quietly turn both reds blue.',
  redSpots: [{ dx: 30, dy: -40 }, { dx: -40, dy: 35 }],
  blueSpots: [{ dx: -120, dy: 55 }],
});
