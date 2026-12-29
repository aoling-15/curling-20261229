// TURNCOAT SHEET — tip 8 of 8: behind on the scoreboard.
//
// Trailing changes the maths. When you are down, a safe single
// point only slows the loss; what you need is the two-point swing —
// turn an enemy stone that is counting, keep your shooter in the
// rings, and the end flips from one against you to two for you.
// It is a harder shot, and it
// will sometimes fail in the yellow, but a player who is behind and
// still playing for singles is choosing to lose politely. Chase the
// turn that changes the match, not the point that decorates it.
import { registerTip } from './registry-turncoat-data.js';

registerTip({
  order: 8,
  title: 'Chase the Two-Point Swing',
  text:
    'Behind on the scoreboard, a safe single only slows the loss. ' +
    'Chase the turn instead: flip a counting enemy stone, keep your ' +
    'shooter in the rings, and one against you becomes two for you. ' +
    'That swing, not a polite point, is how comebacks happen.',
});
