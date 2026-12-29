// Achievement 09 — First Match Win
// Trigger timing: checked on the match results screen, the first time a
// completed match is recorded as a win on your profile.
import { registerAchievement } from './registry-turncoat-data.js';

registerAchievement({
  order: 9,
  id: 'first-match-win',
  name: 'First Match Win',
  desc: 'Win your first complete match on the turncoat sheet.',
  metric: 'matchesWon',
  threshold: 1,
});
