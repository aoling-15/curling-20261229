// Solution: both reds are nearly on the pin and blues crowd the entry.
// Thread a draw between the blues; three stones, three conversions counted.
import { registerChallenge } from './registry-turncoat-data.js';

registerChallenge({
  order: 21,
  name: 'Ring of Traitors',
  reds: 2,
  blues: 2,
  need: 3,
  stones: 4,
  blurb: 'Traitors ring the pin — thread the needle and turn them.',
  redSpots: [{ dx: 18, dy: -22 }, { dx: -22, dy: 18 }],
  blueSpots: [{ dx: -115, dy: -45 }, { dx: -100, dy: 55 }],
});
