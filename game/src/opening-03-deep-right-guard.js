// TURNCOAT SHEET — opening stone 3 of 8.
//
// Offset from the house centre: dx -102, dy 28 — deeper than the
// centre opening and shaded right, a guard with ambitions. Because
// it sits further from the button, turning it takes committed pace:
// the shooter must still be travelling at 78 when it arrives, not
// merely when it leaves the hack. Turn it and the stone drops back
// toward the rings as a ready-made guard; fall short of the
// threshold and you have politely promoted an enemy guard into the
// house for free.
import { registerOpening } from './registry-turncoat-data.js';

registerOpening({
  order: 3,
  dx: -102,
  dy: 28,
  label: 'Deep Right Guard',
});
