// Solution: a red guard blocks the front door, so curl in the back door instead.
// One flip wins; converting the guard itself also counts if the line is clean.
import { registerChallenge } from './registry-turncoat-data.js';

registerChallenge({
  order: 13,
  name: 'Back Door Betrayal',
  reds: 2,
  blues: 0,
  need: 1,
  stones: 2,
  blurb: 'A red guard watches the front — betray it through the back door.',
  redSpots: [{ dx: -125, dy: 0 }, { dx: 15, dy: -20 }],
  blueSpots: [],
});
