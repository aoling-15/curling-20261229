// Achievement 08 — End Stealer
// Trigger timing: checked when an end is scored in your favour, when the
// lifetime ends-won counter reaches ten.
import { registerAchievement } from './registry-turncoat-data.js';

registerAchievement({
  order: 8,
  id: 'end-stealer',
  name: 'End Stealer',
  desc: 'Win ten ends across your matches on the sheet.',
  metric: 'endsWon',
  threshold: 10,
});
