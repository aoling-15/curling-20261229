// TURNCOAT SHEET — tip 1 of 8: the threshold.
//
// Everything in this game hangs on one number: 78. Strike an enemy
// stone with pace at or above 78 and it turns — colours flip, and
// the stone starts working for you where it stands. The green band
// on the pace meter is that promise made visible. Before any hit,
// check the band, not your hopes: if the needle is not in the green
// when contact happens, you are not turning a stone, you are just
// moving the opponent's furniture closer to the button.
import { registerTip } from './registry-turncoat-data.js';

registerTip({
  order: 1,
  title: 'Watch the Green Band',
  text:
    'A stone only turns when the strike lands at 78 or harder. The ' +
    'green band on the pace meter marks that threshold — if your ' +
    'pace is not in the green at contact, the enemy stone keeps its ' +
    'colours and you have only pushed it somewhere better.',
});
