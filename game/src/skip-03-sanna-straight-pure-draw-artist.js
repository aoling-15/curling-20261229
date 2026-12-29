// Sanna Straight: elite skill on the draw, minimal aggression, and low
// convertLove — she would rather out-draw you to the button than turn
// your stones, so conversions from her are rare and only when gift-wrapped.
import { registerSkip } from './registry-turncoat-data.js';

registerSkip({
  order: 3,
  name: 'Sanna Straight',
  skill: 0.95,
  aggression: 0.15,
  convertLove: 0.2,
  blurb: 'Pure draw artist',
  taunt: 'I do not need your stones. Watch mine find the button.',
});
