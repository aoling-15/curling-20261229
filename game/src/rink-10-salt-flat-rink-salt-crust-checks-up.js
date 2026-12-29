// Salt Flat Rink: salt crust makes stones check up and stop abruptly.
// Draws finish shorter than they look, and a conversion touch can stall
// before contact — give the soft shot a touch more weight than feels right.
import { registerRink } from './registry-turncoat-data.js';

registerRink({
  order: 10,
  name: 'Salt Flat Rink',
  friction: 28,
  curl: 11,
  blurb: 'Salt crust, stones check up',
  sheetTint: '#e8f0f2',
  lineTint: '#7ba3ad',
});
