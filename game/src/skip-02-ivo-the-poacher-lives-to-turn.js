// Ivo the Poacher: near-max convertLove drives his shot choice — any of
// your stones in reach is a target. Solid skill lands the soft touch,
// and mid aggression means he will still hit when conversion is blocked.
import { registerSkip } from './registry-turncoat-data.js';

registerSkip({
  order: 2,
  name: 'Ivo the Poacher',
  skill: 0.88,
  aggression: 0.55,
  convertLove: 0.95,
  blurb: 'Lives to turn your stones',
  taunt: 'Nice stone. Shame it plays for me now.',
});
