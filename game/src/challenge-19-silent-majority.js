// Solution: four reds form a silent majority; one flip breaks their nerve.
// Aim for the front-left red where the entry line is widest.
import { registerChallenge } from './registry-turncoat-data.js';

registerChallenge({
  order: 19,
  name: 'Silent Majority',
  reds: 4,
  blues: 0,
  need: 1,
  stones: 2,
  blurb: 'Break the silent red majority with a single defection.',
  redSpots: [{ dx: -38, dy: -28 }, { dx: 28, dy: -38 }, { dx: 42, dy: 28 }, { dx: -28, dy: 38 }],
  blueSpots: [],
});
