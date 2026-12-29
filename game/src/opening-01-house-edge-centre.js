// TURNCOAT SHEET — opening stone 1 of 8.
//
// Offset from the house centre: dx -95, dy 0 — square on the centre
// line, just in front of the house. This is the textbook turncoat
// angle: a straight, hard strike down the middle meets the stone
// full-face, so all of the pace goes into the impact instead of
// glancing away. If the hit reaches 78 the stone flips where it
// stands and becomes a centre guard for its new owner; anything
// softer merely nudges it deeper into scoring position, which is
// the trap this opening sets for timid weight.
import { registerOpening } from './registry-turncoat-data.js';

registerOpening({
  order: 1,
  dx: -95,
  dy: 0,
  label: 'House Edge, Centre',
});
