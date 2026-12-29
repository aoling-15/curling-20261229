// Achievement 05 — Softest Touch
// Trigger timing: checked after every convert, when the recorded softest
// impact of your career drops to twenty-five or below on the gauge.
import { registerAchievement } from './registry-turncoat-data.js';

registerAchievement({
  order: 5,
  id: 'softest-touch',
  name: 'Softest Touch',
  desc: 'Convert a stone with an impact of twenty-five or softer on the gauge.',
  metric: 'softestImpact',
  threshold: 25,
});
