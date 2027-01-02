// Registry: data modules register themselves here (12 rinks, 12 skips,
// 24 challenges, 4 modes, 8 openings, 12 tactics, 12 achievements, 8 tips),
// and G is the single shared game state every core module reads and writes.
import { CONVERT_SPEED } from "./constants-convert-threshold-88.js";

export const RINKS = [];
export const SKIPS = [];
export const CHALLENGES = [];
export const MODES = [];
export const OPENINGS = [];
export const TACTICS = [];
export const ACHIEVEMENTS = [];
export const TIPS = [];

export function registerRink(r) { RINKS.push(r); }
export function registerSkip(s) { SKIPS.push(s); }
export function registerChallenge(c) { CHALLENGES.push(c); }
export function registerMode(m) { MODES.push(m); }
export function registerOpening(o) { OPENINGS.push(o); }
export function registerTactic(t) { TACTICS.push(t); }
export function registerAchievement(a) { ACHIEVEMENTS.push(a); }
export function registerTip(t) { TIPS.push(t); }

const byOrder = (list) => [...list].sort((a, b) => a.order - b.order);
export const sortedRinks = () => byOrder(RINKS);
export const sortedSkips = () => byOrder(SKIPS);
export const sortedChallenges = () => byOrder(CHALLENGES);
export const sortedModes = () => byOrder(MODES);
export const sortedOpenings = () => byOrder(OPENINGS);
export const sortedTactics = () => byOrder(TACTICS);
export const sortedAchievements = () => byOrder(ACHIEVEMENTS);
export const sortedTips = () => byOrder(TIPS);

export function countsText() {
  return RINKS.length + " rinks · " + SKIPS.length + " rival skips · " +
    CHALLENGES.length + " challenge set pieces · " + TACTICS.length +
    " convert tactics · 8 stones a side · convert threshold " +
    CONVERT_SPEED + " px/s";
}

// Shared mutable state. v3 adds rings (convert colour-diffusion shockwaves),
// playerThrows (soft-touch assist covers the first 3 throws) and tutorial.
export const G = {
  rink: null,
  skip: null,
  mode: "4",
  stones: [],
  trails: [],
  sweepMarks: [],
  particles: [],
  rings: [],
  endNum: 1,
  totalEnds: 4,
  scoreB: 0,
  scoreR: 0,
  hammer: "B",
  thrower: "B",
  stonesLeft: { B: 8, R: 8 },
  tutorial: true,
  playerThrows: 0,
  moving: false,
  sweeping: false,
  fast: false,
  muted: false,
  over: false,
  leagueRink: 0,
  challengeIdx: 0,
  convertCount: 0,
  convertsThisMatch: 0,
  challengeClears: 0,
  endsWon: 0,
  matchesWon: 0,
  rinksCleared: 0,
  nearMissConverts: 0,
  softestImpact: null,
  aim: { angle: -30, power: 184, spin: 35 },
  lastConvert: null,
  predictedImpact: null,
  liveStone: null,
  codexOpen: false,
  msgLog: [],
  unlocked: {},
  onTurnChange: null,
  onLog: null,
  onSyncAim: null,
};
