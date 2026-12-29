// TURNCOAT SHEET — aggregation entry for modes, openings and tips.
//
// Importing this module registers all twenty data modules with
// registry-turncoat-data.js, in reading order: the four modes first
// (how a match is framed), then the eight opening stones (where an
// end begins), then the eight tips (how a player learns to turn a
// stone and keep it). Each module below registers itself exactly
// once, as a side effect of being imported, so this file is the
// single place that decides what the game knows about its own
// modes, opening positions and advice — and the order players meet
// them in menus and help screens.

// Modes — quick, championship, league, challenge.
import './mode-01-quick-4-ends.js';
import './mode-02-championship-8-ends.js';
import './mode-03-league-12-rinks.js';
import './mode-04-challenge-24-set-pieces.js';

// Opening stones — offsets from the house centre, centre line first,
// then shoulders, guards, wings and the centre-right notch.
import './opening-01-house-edge-centre.js';
import './opening-02-high-left-shoulder.js';
import './opening-03-deep-right-guard.js';
import './opening-04-low-right-door.js';
import './opening-05-far-left-anchor.js';
import './opening-06-wide-right-wing.js';
import './opening-07-wide-left-wing.js';
import './opening-08-centre-right-notch.js';

// Tips — threshold, near miss, sweeping, the guard, spacing,
// friction, the hammer, and the comeback swing.
import './tip-01-watch-the-green-band.js';
import './tip-02-yellow-means-nearly.js';
import './tip-03-sweep-for-pace-not-panic.js';
import './tip-04-turn-the-guard-first.js';
import './tip-05-space-your-stones.js';
import './tip-06-read-the-friction.js';
import './tip-07-save-the-hammer-turn.js';
import './tip-08-chase-the-two-point-swing.js';
