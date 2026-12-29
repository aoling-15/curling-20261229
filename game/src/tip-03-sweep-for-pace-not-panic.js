// TURNCOAT SHEET — tip 3 of 8: sweeping as pace control.
//
// Sweeping is not decoration and it is not a panic button. Brushing
// the ice ahead of a travelling stone holds its speed up, which in
// this game means one specific thing: a throw that would have faded
// into the yellow band can be carried over the 78 threshold and
// into the green. Sweep early, while the stone still has pace worth
// saving, and stop the moment the band is safe — over-sweeping a
// turn sends your prize rolling through the house and out the back.
import { registerTip } from './registry-turncoat-data.js';

registerTip({
  order: 3,
  title: 'Sweep for Pace, Not Panic',
  text:
    'Sweeping holds a stone\'s speed up on its way down the sheet. ' +
    'Use it to carry a fading throw over the 78 threshold and into ' +
    'the green band — sweep early while there is pace to save, and ' +
    'stop before the turned stone rolls out the back of the house.',
});
