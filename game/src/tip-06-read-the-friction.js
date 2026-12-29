// TURNCOAT SHEET — tip 6 of 8: friction sets the default.
//
// The pace meter does not start from the same place on every sheet.
// Heavy, high-friction ice eats speed, so the default weight that
// turned stones comfortably on fast ice arrives in the yellow here;
// slick ice does the opposite and sends a normal throw screaming
// through the house. Check the friction before the first stone of
// the end and set your default pace to match it — the threshold is
// always 78, but how hard you must throw to still be at 78 on
// arrival changes with the ice.
import { registerTip } from './registry-turncoat-data.js';

registerTip({
  order: 6,
  title: 'Read the Friction',
  text:
    'The threshold is always 78, but friction decides how much pace ' +
    'survives the trip. On heavy ice your usual weight fades into ' +
    'the yellow; on slick ice it overshoots. Check the friction and ' +
    'set your default pace to the sheet, not to habit.',
});
