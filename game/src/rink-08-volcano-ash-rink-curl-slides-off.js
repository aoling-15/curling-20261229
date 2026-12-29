// Volcano Ash Rink: ash dusting lets stones slide off their curl line.
// Expect less bend than the throw suggests, so conversions must be aimed
// tighter and firmer — a lazy soft touch drifts wide and converts nothing.
import { registerRink } from './registry-turncoat-data.js';

registerRink({
  order: 8,
  name: 'Volcano Ash Rink',
  friction: 30,
  curl: 9,
  blurb: 'Ash-dusted, curl slides off',
  sheetTint: '#d9e4ea',
  lineTint: '#6d8595',
});
