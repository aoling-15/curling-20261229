// Achievement 07 — Challenge Master
// Trigger timing: checked on the challenge results screen after each clear,
// when the lifetime challenge-clear counter reaches twelve.
import { registerAchievement } from './registry-turncoat-data.js';

registerAchievement({
  order: 7,
  id: 'challenge-master',
  name: 'Challenge Master',
  desc: 'Clear twelve turncoat challenge scenarios.',
  metric: 'challengeClears',
  threshold: 12,
});
