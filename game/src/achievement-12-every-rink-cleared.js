// Achievement 12 — Every Rink Cleared
// Trigger timing: checked when a rink clear is recorded, when the lifetime
// rinks-cleared counter reaches twelve, covering every rink on the circuit.
import { registerAchievement } from './registry-turncoat-data.js';

registerAchievement({
  order: 12,
  id: 'every-rink-cleared',
  name: 'Every Rink Cleared',
  desc: 'Clear all twelve rinks on the turncoat circuit.',
  metric: 'rinksCleared',
  threshold: 12,
});
