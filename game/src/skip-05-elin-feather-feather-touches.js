// Elin Feather: high skill plus high convertLove makes her the patient
// converter — low aggression keeps her from forcing hits while she waits
// for the feather touch that turns your best stone without moving it.
import { registerSkip } from './registry-turncoat-data.js';

registerSkip({
  order: 5,
  name: 'Elin Feather',
  skill: 0.9,
  aggression: 0.3,
  convertLove: 0.8,
  blurb: 'Feather touches, endless patience',
  taunt: 'One soft touch, and your shot stone forgets your name.',
});
