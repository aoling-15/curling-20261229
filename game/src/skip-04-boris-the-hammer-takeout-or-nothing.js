// Boris the Hammer: aggression near the ceiling and convertLove near the
// floor — the AI picks the takeout almost every time. Lower skill means
// his hits spray, so a soft conversion is both unlikely and unreliable.
import { registerSkip } from './registry-turncoat-data.js';

registerSkip({
  order: 4,
  name: 'Boris the Hammer',
  skill: 0.8,
  aggression: 0.95,
  convertLove: 0.1,
  blurb: 'Takeout or nothing',
  taunt: 'Turn your stones? I would rather smash them off my sheet.',
});
