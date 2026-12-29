// The Turncoat: convertLove maxed at 1.0 — if a conversion exists, the
// AI takes it. Elite skill lands the invented soft touch from any angle,
// and mid aggression means he hits only when there is nothing to turn.
import { registerSkip } from './registry-turncoat-data.js';

registerSkip({
  order: 12,
  name: 'The Turncoat',
  skill: 0.94,
  aggression: 0.5,
  convertLove: 1,
  blurb: 'Invented the soft touch',
  taunt: 'I invented the soft touch. Every stone you throw is a recruit.',
});
