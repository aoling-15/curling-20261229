// Solution: a red guard plus two central reds, and all three must turn.
// Flip the guard early so the last stone can work the heart unblocked.
import { registerChallenge } from './registry-turncoat-data.js';

registerChallenge({
  order: 18,
  name: 'Last Stone Loyalty',
  reds: 3,
  blues: 2,
  need: 3,
  stones: 4,
  blurb: 'Guard and heart alike — loyalty lasts until your last stone.',
  redSpots: [{ dx: -140, dy: 0 }, { dx: -15, dy: -40 }, { dx: 30, dy: 30 }],
  blueSpots: [{ dx: -210, dy: -60 }, { dx: -180, dy: 75 }],
});
