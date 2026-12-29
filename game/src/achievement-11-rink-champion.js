// Achievement 11 — Rink Champion
// Trigger timing: checked when a rink is cleared for the first time and the
// rinks-cleared counter on your profile reaches one.
import { registerAchievement } from './registry-turncoat-data.js';

registerAchievement({
  order: 11,
  id: 'rink-champion',
  name: 'Rink Champion',
  desc: 'Clear your first rink from guard to button.',
  metric: 'rinksCleared',
  threshold: 1,
});
