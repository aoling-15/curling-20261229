// Achievement 01 — First Turncoat
// Trigger timing: checked immediately after any stone converts, the moment
// the lifetime convert counter first reaches one.
import { registerAchievement } from './registry-turncoat-data.js';

registerAchievement({
  order: 1,
  id: 'first-turncoat',
  name: 'First Turncoat',
  desc: 'Convert your first opponent stone with a tap soft enough to flip its colour.',
  metric: 'converts',
  threshold: 1,
});
