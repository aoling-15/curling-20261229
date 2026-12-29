// Old Mill Pond: rough ice kills draw weight, stones die well short.
// Conversion shots need extra pace to arrive at all, which makes the soft
// turncoat touch hard to keep soft — overthrow it and it becomes a takeout.
import { registerRink } from './registry-turncoat-data.js';

registerRink({
  order: 5,
  name: 'Old Mill Pond',
  friction: 36,
  curl: 20,
  blurb: 'Rough pond ice, draw weight dies fast',
  sheetTint: '#cfdde6',
  lineTint: '#58788c',
});
