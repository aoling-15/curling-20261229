// Achievement 10 — Sheet Veteran
// Trigger timing: checked on the match results screen after each win, when
// the lifetime matches-won counter reaches ten.
import { registerAchievement } from './registry-turncoat-data.js';

registerAchievement({
  order: 10,
  id: 'sheet-veteran',
  name: 'Sheet Veteran',
  desc: 'Win ten complete matches against the sheet.',
  metric: 'matchesWon',
  threshold: 10,
});
