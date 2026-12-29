// Achievement 06 — First Challenge Clear
// Trigger timing: checked on the challenge results screen, the first time a
// challenge is cleared and its clear is recorded to your profile.
import { registerAchievement } from './registry-turncoat-data.js';

registerAchievement({
  order: 6,
  id: 'first-challenge-clear',
  name: 'First Challenge Clear',
  desc: 'Clear your first turncoat challenge scenario.',
  metric: 'challengeClears',
  threshold: 1,
});
