// TURNCOAT SHEET — mode 2 of 4: the full-length match.
//
// Eight ends is where the hammer stops being a detail and becomes the
// plot. With more ends to trade, giving up a single point to keep the
// hammer for a two-point turncoat end is a real decision, and the
// scoreboard pressure builds slowly enough that a trailing player can
// plan a steal two ends ahead instead of gambling on one miracle hit.
import { registerMode } from './registry-turncoat-data.js';

registerMode({
  order: 2,
  id: '8',
  label: 'Championship — 8 Ends',
  ends: 8,
  blurb:
    'The full eight-end match. Trade singles, protect the hammer, and ' +
    'set up the end where one hard strike turns two enemy stones at ' +
    'once. Patience wins here — panic throws the turn away.',
});
