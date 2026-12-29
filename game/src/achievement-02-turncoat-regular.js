// Achievement 02 — Turncoat Regular
// Trigger timing: checked after every convert, when the lifetime convert
// counter crosses twenty-five across all matches and challenges.
import { registerAchievement } from './registry-turncoat-data.js';

registerAchievement({
  order: 2,
  id: 'turncoat-regular',
  name: 'Turncoat Regular',
  desc: 'Convert twenty-five opponent stones over your career on the sheet.',
  metric: 'converts',
  threshold: 25,
});
