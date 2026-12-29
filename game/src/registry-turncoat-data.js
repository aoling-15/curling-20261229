// TURNCOAT SHEET data registry: every content module registers itself here, so
// the counts the game advertises (12 rinks, 12 skips, 24 challenges) are read
// from these tables at runtime, never typed into the HUD by hand.
export const RINKS = [];
export const SKIPS = [];
export const CHALLENGES = [];
export const TACTICS = [];
export const ACHIEVEMENTS = [];
export const MODES = [];
export const OPENINGS = [];
export const TIPS = [];

export function registerRink(rink) { RINKS.push(rink); }
export function registerSkip(skip) { SKIPS.push(skip); }
export function registerChallenge(challenge) { CHALLENGES.push(challenge); }
export function registerTactic(tactic) { TACTICS.push(tactic); }
export function registerAchievement(achievement) { ACHIEVEMENTS.push(achievement); }
export function registerMode(mode) { MODES.push(mode); }
export function registerOpening(opening) { OPENINGS.push(opening); }
export function registerTip(tip) { TIPS.push(tip); }

const byOrder = (a, b) => a.order - b.order;
export function sortedRinks() { return [...RINKS].sort(byOrder); }
export function sortedSkips() { return [...SKIPS].sort(byOrder); }
export function sortedChallenges() { return [...CHALLENGES].sort(byOrder); }
export function sortedTactics() { return [...TACTICS].sort(byOrder); }
export function sortedAchievements() { return [...ACHIEVEMENTS].sort(byOrder); }
export function sortedModes() { return [...MODES].sort(byOrder); }
export function sortedOpenings() { return [...OPENINGS].sort(byOrder); }
export function sortedTips() { return [...TIPS].sort(byOrder); }

// One shared mutable game state, imported by physics, flow, render and input.
export const G = {
  rink: null, skip: null, mode: '8',
  stones: [], trails: [], sweepMarks: [], particles: [],
  endNum: 1, totalEnds: 8, scoreB: 0, scoreR: 0,
  hammer: 'R', thrower: 'B', stonesLeft: { B: 8, R: 8 },
  moving: false, sweeping: false, fast: false, muted: false, over: false,
  leagueRink: 0, challengeIdx: 0, convertCount: 0, convertsThisMatch: 0,
  challengeClears: 0, endsWon: 0, matchesWon: 0, rinksCleared: 0,
  nearMissConverts: 0, softestImpact: null,
  aim: { angle: -30, power: 187, spin: 35 },
  lastConvert: null, predictedImpact: null, liveStone: null,
  codexOpen: false, msgLog: [], unlocked: new Set(),
  onTurnChange: null, onLog: null,
};

export function countsText() {
  return RINKS.length + ' rinks · ' + SKIPS.length + ' rival skips · ' +
    CHALLENGES.length + ' challenge set pieces · ' + TACTICS.length +
    ' convert tactics · 8 stones a side · convert threshold 78 px/s';
}
