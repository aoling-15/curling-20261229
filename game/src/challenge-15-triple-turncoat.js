// Solution: flip the guard, then chain through the two central reds in one line.
// Keep weight soft so converted stones stay in the house to count.
import { registerChallenge } from './registry-turncoat-data.js';

registerChallenge({
  order: 15,
  name: 'Triple Turncoat',
  reds: 4,
  blues: 2,
  need: 3,
  stones: 4,
  blurb: 'Guard, heart and flank — three loyalties must fall.',
  redSpots: [{ dx: -135, dy: 20 }, { dx: -25, dy: -35 }, { dx: 35, dy: 5 }, { dx: -5, dy: 55 }],
  blueSpots: [{ dx: -200, dy: -70 }, { dx: -110, dy: 85 }],
});
