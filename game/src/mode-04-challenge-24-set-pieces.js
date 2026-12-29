// TURNCOAT SHEET — mode 4 of 4: the puzzle box.
//
// Twenty-four set pieces, one end each. Every position is pre-built:
// a guard begging to be turned, a cluster spaced to punish a greedy
// hit, a hammer stone with exactly one line home. With no next end
// to hide in, each challenge isolates a single idea — threshold,
// spacing, sweeping, the two-point swing — and asks the player to
// execute it cleanly once.
import { registerMode } from './registry-turncoat-data.js';

registerMode({
  order: 4,
  id: 'challenge',
  label: 'Challenge — 24 Set Pieces',
  ends: 1,
  blurb:
    'Twenty-four hand-built positions, one end apiece. No next end to ' +
    'hide in: read the guard, mind the spacing, hit 78, and turn the ' +
    'stone the position is daring you to turn.',
});
