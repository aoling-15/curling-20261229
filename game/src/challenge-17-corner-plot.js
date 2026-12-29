// Solution: both reds sit near the pin, so plot from the corner with heavy curl.
// Convert the near red first; it becomes your backstop for the second.
import { registerChallenge } from './registry-turncoat-data.js';

registerChallenge({
  order: 17,
  name: 'Corner Plot',
  reds: 2,
  blues: 1,
  need: 2,
  stones: 3,
  blurb: 'A corner plot against two reds clinging to the pin.',
  redSpots: [{ dx: 20, dy: -25 }, { dx: -25, dy: 20 }],
  blueSpots: [{ dx: -130, dy: -65 }],
});
