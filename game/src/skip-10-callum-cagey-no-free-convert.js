// Callum Cagey: low aggression and mid convertLove make him defensive —
// he guards his stones against your conversions and takes his own only
// when they are free. Decent skill means few gifts slip through.
import { registerSkip } from './registry-turncoat-data.js';

registerSkip({
  order: 10,
  name: 'Callum Cagey',
  skill: 0.86,
  aggression: 0.2,
  convertLove: 0.55,
  blurb: 'Never leaves a free convert',
  taunt: 'Try turning mine. I have already counted the cost.',
});
