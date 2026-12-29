// TURNCOAT SHEET — opening stone 8 of 8.
//
// Offset from the house centre: dx -98, dy 12 — a notch just right
// of the centre line, deep enough to guard and close enough to
// score. This is the two-point-swing angle: turn this stone and it
// settles covering the button while your shooter stays in the rings,
// so one throw can leave you counting two. The line is narrow — a
// fraction left and the shooter rolls out, a fraction right and the
// turned stone never reaches the middle — which is why this opening
// is saved for last.
import { registerOpening } from './registry-turncoat-data.js';

registerOpening({
  order: 8,
  dx: -98,
  dy: 12,
  label: 'Centre-Right Notch',
});
