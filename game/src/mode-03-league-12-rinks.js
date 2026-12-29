// TURNCOAT SHEET — mode 3 of 4: the season.
//
// Twelve rinks, four ends apiece. The short match length keeps every
// rink honest — there is no time to recover from a turned guard —
// while the ladder of twelve opponents gives the friction and pace
// bands room to change character from rink to rink. What worked on
// fast ice early in the season will overshoot on heavy ice later, so
// the league tests whether the player reads the sheet or just repeats
// a favourite weight.
import { registerMode } from './registry-turncoat-data.js';

registerMode({
  order: 3,
  id: 'league',
  label: 'League — 12 Rinks',
  ends: 4,
  blurb:
    'Twelve rinks, four ends each, one ladder to climb. Ice speed and ' +
    'friction shift from rink to rink, so the weight that turned a ' +
    'stone last match may sail past it in the next. Read the sheet, ' +
    'not your habits.',
});
