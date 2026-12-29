// Marta the Wall: high skill keeps her guards pinpoint, low aggression
// means she rarely chases takeouts, and modest convertLove makes her
// convert only late, once your stones are trapped behind her wall.
import { registerSkip } from './registry-turncoat-data.js';

registerSkip({
  order: 1,
  name: 'Marta the Wall',
  skill: 0.92,
  aggression: 0.25,
  convertLove: 0.35,
  blurb: 'Guards first, converts late',
  taunt: 'Hide behind my guards all you like — your stones will still come over to me.',
});
