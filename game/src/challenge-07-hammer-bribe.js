// Solution: you only need one, so bribe the front red with a dead-weight draw.
// Avoid the back reds; a heavy hammer shot only locks their loyalty in.
import { registerChallenge } from './registry-turncoat-data.js';

registerChallenge({
  order: 7,
  name: 'Hammer Bribe',
  reds: 4,
  blues: 0,
  need: 1,
  stones: 2,
  blurb: 'Last-stone advantage: buy a single defection and walk away.',
  redSpots: [{ dx: -60, dy: 0 }, { dx: 0, dy: -60 }, { dx: 60, dy: 15 }, { dx: -5, dy: 65 }],
  blueSpots: [],
});
