// TURNCOAT SHEET — mode 1 of 4: the short game.
//
// Four ends is the learning length. It is long enough for a player to
// see the whole loop once — lay a guard, read the pace bands, turn an
// opposing stone, then defend the stones that are already yours — but
// short enough that one bad end never buries the match. A two-point
// turncoat swing in the last end can still flip the result, which is
// exactly the comeback this game is built around.
import { registerMode } from './registry-turncoat-data.js';

registerMode({
  order: 1,
  id: '4',
  label: 'Quick — 4 Ends',
  ends: 4,
  blurb:
    'Four ends, no warm-up laps. Learn the turn: strike at 78 or harder ' +
    'to flip an enemy stone to your colours, then hold the house. ' +
    'One late two-point swing can still steal the whole match.',
});
