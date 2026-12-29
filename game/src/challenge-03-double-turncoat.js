// Solution: strike the front red into its neighbour so one hit flips two loyalties.
// Follow with a draw to convert the third red on the far side.
import { registerChallenge } from './registry-turncoat-data.js';

registerChallenge({
  order: 3,
  name: 'Double Turncoat',
  reds: 4,
  blues: 2,
  need: 3,
  stones: 4,
  blurb: 'Chain one conversion into the next and flip three reds.',
  redSpots: [{ dx: -35, dy: -45 }, { dx: 15, dy: -70 }, { dx: 55, dy: 10 }, { dx: -20, dy: 60 }],
  blueSpots: [{ dx: -150, dy: -60 }, { dx: -130, dy: 70 }],
});
