// TURNCOAT SHEET — tip 4 of 8: the guard is the prize.
//
// New players aim at the stone on the button. Better players aim at
// the guard in front of it. A turned guard does double duty: it
// stops protecting the enemy's shot stone and starts protecting
// yours, and the lane it was blocking opens for your next draw.
// Turning the shot stone itself, by contrast, often leaves it
// exposed with nothing in front of it. Take the guard first, and
// the house behind it gets much easier to steal.
import { registerTip } from './registry-turncoat-data.js';

registerTip({
  order: 4,
  title: 'Turn the Guard First',
  text:
    'The guard is worth more than the shot stone. Turn the guard and ' +
    'it stops shielding the enemy and starts shielding you, while ' +
    'the lane behind it opens for your next draw. Turn the stone on ' +
    'the button first and it sits exposed, waiting to be taken back.',
});
