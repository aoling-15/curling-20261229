// Rurik Brawler: aggression maxed at 1.0 and convertLove near zero —
// the AI clears the house first and asks questions later. Lowest skill
// on the roster, so his clearances are loud, wide, and occasionally wild.
import { registerSkip } from './registry-turncoat-data.js';

registerSkip({
  order: 8,
  name: 'Rurik Brawler',
  skill: 0.76,
  aggression: 1,
  convertLove: 0.05,
  blurb: 'Clears the house, asks later',
  taunt: 'No converts, no mercy — everything of yours leaves the house.',
});
