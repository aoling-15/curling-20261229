// Solution: use the friendly blue as a backstop, then tap the guarded red to flip it.
// Convert a second red on the open side to reach the target.
import { registerChallenge } from './registry-turncoat-data.js';

registerChallenge({
  order: 2,
  name: 'Guard Conversion',
  reds: 3,
  blues: 1,
  need: 2,
  stones: 3,
  blurb: 'Slip past the guard and convert two reds hiding behind it.',
  redSpots: [{ dx: 40, dy: -55 }, { dx: -55, dy: 20 }, { dx: 70, dy: 45 }],
  blueSpots: [{ dx: -110, dy: -10 }],
});
