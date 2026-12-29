// TURNCOAT SHEET — opening stone 4 of 8.
//
// Offset from the house centre: dx -80, dy 42 — the closest opening
// stone to the button, low on the right side, like a door left ajar.
// The angle invites a draw-weight touch, and that is the lie: this
// stone only turns on a firm strike, and a firm strike from this
// range sends the turned stone curling across the button. Played
// well it becomes shot stone and a blocker in one motion; played
// soft it stays enemy property sitting on your doorstep.
import { registerOpening } from './registry-turncoat-data.js';

registerOpening({
  order: 4,
  dx: -80,
  dy: 42,
  label: 'Low Right Door',
});
