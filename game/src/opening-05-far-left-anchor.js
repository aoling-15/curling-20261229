// TURNCOAT SHEET — opening stone 5 of 8.
//
// Offset from the house centre: dx -110, dy -18 — the furthest
// opening stone from the button, anchored left of the centre line.
// Distance is the whole lesson: pace bleeds off down the sheet, so
// a throw that leaves the hand in the green band can arrive in the
// yellow and fail to turn anything. Sweeping is how this one is
// won — hold the speed above 78 all the way to contact and the
// anchor flips into a long guard; let it fade and the stone just
// shuffles closer, still wearing enemy colours.
import { registerOpening } from './registry-turncoat-data.js';

registerOpening({
  order: 5,
  dx: -110,
  dy: -18,
  label: 'Far Left Anchor',
});
