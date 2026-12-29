// TURNCOAT SHEET — tip 7 of 8: the hammer is a turn waiting.
//
// The last stone of the end — the hammer — is the most powerful
// throw in the game, because a turn made with it cannot be answered.
// Flip an enemy stone with the hammer and the end is scored before
// anyone can flip it back. That is worth planning for: earlier
// stones should shape the house, open the lane, and leave one enemy
// stone sitting where the hammer can reach it in the green. Spend
// the hammer on a plain draw and you have spent the one unanswerable
// turn the end gives you.
import { registerTip } from './registry-turncoat-data.js';

registerTip({
  order: 7,
  title: 'Save the Hammer Turn',
  text:
    'A stone turned with the hammer — the last throw of the end — ' +
    'cannot be turned back. Shape the house with your early stones ' +
    'and leave one enemy stone where the hammer can flip it in the ' +
    'green. Do not spend the hammer on a plain draw.',
});
