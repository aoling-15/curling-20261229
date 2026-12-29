// Solution: the inner circle is guarded; convert the guard or curl wide around it.
// Two flips needed, so plan the second line before throwing the first.
import { registerChallenge } from './registry-turncoat-data.js';

registerChallenge({
  order: 20,
  name: 'Inner Circle',
  reds: 5,
  blues: 1,
  need: 2,
  stones: 3,
  blurb: 'Penetrate the inner circle and turn two of its members.',
  redSpots: [{ dx: -145, dy: -15 }, { dx: 0, dy: -48 }, { dx: 46, dy: -8 }, { dx: 28, dy: 40 }, { dx: -28, dy: 40 }],
  blueSpots: [{ dx: -200, dy: 65 }],
});
