// Achievement 03 — Three in One Match
// Trigger timing: checked after each convert inside a match, when the
// per-match convert counter reaches three before the final end is scored.
import { registerAchievement } from './registry-turncoat-data.js';

registerAchievement({
  order: 3,
  id: 'three-converts-one-match',
  name: 'Three in One Match',
  desc: 'Convert three opponent stones within a single match.',
  metric: 'convertsInMatch',
  threshold: 3,
});
