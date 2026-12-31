// Match flow: ends, hammer, the opening stone, the forced teaching throw,
// challenge set pieces, league progression and convert bookkeeping.
// Default game (v2): a quick 4-end match on one rink against one skip —
// the 12 rinks / 12 skips / league / 24 challenges live in the folded menu.
import {
  G, sortedRinks, sortedChallenges, sortedOpenings, sortedAchievements, sortedModes,
} from './registry-turncoat-data.js';
import { HOUSE, CONVERT_SPEED, GAUGE_YELLOW, defaultAim } from './constants-convert-threshold-88.js';
import { launchStone } from './physics-simulate-preview-ai-live.js';
import { endScore } from './scoring-house-counting-stones.js';
import { convertChime, hitTick, throwTone, winTone } from './audio-sparse-high-tones-no-hum.js';

export function log(m) {
  G.msgLog = G.msgLog || [];
  G.msgLog.unshift(m);
  G.msgLog = G.msgLog.slice(0, 30);
  if (G.onLog) G.onLog();
}

function notify() { if (G.onTurnChange) G.onTurnChange(); }

function checkAchievements() {
  G.unlocked = G.unlocked || new Set();
  for (const a of sortedAchievements()) {
    if (G.unlocked.has(a.id)) continue;
    const value = typeof G[a.metric] === 'number' ? G[a.metric] : 0;
    if (value >= a.threshold) {
      G.unlocked.add(a.id);
      log('★ Achievement: ' + a.name + ' — ' + a.desc);
    }
  }
}

export function newEnd() {
  G.trails = [];
  G.sweepMarks = [];
  G.lastConvert = null;
  G.predictedImpact = null;
  // The non-hammer team's opening stone already sits at the house edge and
  // counts as their first thrown stone (7 left); the hammer team answers
  // and throws last. End 1: you hold the hammer, so a RED target awaits.
  const openings = sortedOpenings();
  const off = openings.length
    ? openings[(G.endNum - 1) % openings.length]
    : { dx: -95, dy: 0 };
  const openTeam = G.hammer === 'B' ? 'R' : 'B';
  G.stones = [{
    x: HOUSE.x + off.dx, y: HOUSE.y + off.dy,
    vx: 0, vy: 0, spin: 0, team: openTeam, flip: 0, opening: true,
  }];
  G.stonesLeft = { B: 8, R: 8 };
  G.stonesLeft[openTeam] = 7;
  G.thrower = G.hammer;
  G.aim = defaultAim(G.rink);
  log('End ' + G.endNum + ' — ' + (openTeam === 'R' ? "rival's opening RED" : 'your opening BLUE') +
    ' sits at the house edge (counts as their 1st stone, 7 left). Hammer: ' +
    (G.hammer === 'B' ? 'you' : 'rival') +
    '. Feather-touch below ' + CONVERT_SPEED + ' px/s converts; hard hit clears.');
  notify();
}

export function setupChallenge() {
  const challenges = sortedChallenges();
  const c = challenges[G.challengeIdx % challenges.length];
  G.stones = [];
  G.scoreB = 0; G.scoreR = 0;
  G.endNum = 1; G.totalEnds = 1;
  G.over = false; G.tutorial = false;
  G.lastConvert = null; G.predictedImpact = null;
  G.trails = []; G.sweepMarks = [];
  if (c.redSpots && c.redSpots.length) {
    for (const p of c.redSpots) {
      G.stones.push({ x: HOUSE.x + p.dx, y: HOUSE.y + p.dy, vx: 0, vy: 0, spin: 0, team: 'R', flip: 0 });
    }
  } else {
    for (let i = 0; i < c.reds; i++) {
      const a = i * 2.2;
      G.stones.push({ x: HOUSE.x + Math.cos(a) * (26 + i * 17), y: HOUSE.y + Math.sin(a) * (26 + i * 17), vx: 0, vy: 0, spin: 0, team: 'R', flip: 0 });
    }
  }
  if (c.blueSpots && c.blueSpots.length) {
    for (const p of c.blueSpots) {
      G.stones.push({ x: HOUSE.x + p.dx, y: HOUSE.y + p.dy, vx: 0, vy: 0, spin: 0, team: 'B', flip: 0 });
    }
  } else {
    for (let i = 0; i < c.blues; i++) {
      G.stones.push({ x: HOUSE.x - 70 - i * 38, y: HOUSE.y + 58 - i * 44, vx: 0, vy: 0, spin: 0, team: 'B', flip: 0 });
    }
  }
  G.stonesLeft = { B: c.stones, R: 0 };
  G.thrower = 'B';
  G.hammer = 'B';
  G.aim = defaultAim(G.rink);
  log(c.name + ': score ' + c.need + ' with ' + c.stones + ' stones. Convert the reds!');
  notify();
}

export function newMatch(modeValue, rinkSel, skipSel) {
  G.scoreB = 0; G.scoreR = 0;
  G.endNum = 1; G.over = false;
  G.convertCount = 0; G.convertsThisMatch = 0;
  G.hammer = 'B';
  G.tutorial = true; // first throw is the forced teaching convert
  G.mode = modeValue;
  const mode = sortedModes().find((m) => String(m.id) === String(modeValue));
  const kind = modeValue === 'league' || (mode && /league/i.test(mode.id + mode.label)) ? 'league'
    : modeValue === 'challenge' || (mode && /challenge/i.test(mode.id + mode.label)) ? 'challenge'
    : 'match';
  G.modeKind = kind;
  if (kind === 'league') {
    G.totalEnds = 4;
    G.leagueRink = 0;
    G.rink = sortedRinks()[0];
    if (rinkSel) rinkSel.value = '0';
  } else if (kind === 'challenge') {
    G.totalEnds = 1;
    setupChallenge();
    return;
  } else {
    G.totalEnds = mode && mode.ends ? mode.ends : (parseInt(modeValue, 10) || 4);
  }
  log('New match on ' + G.rink.name + ' vs ' + G.skip.name + '. Soft touch turns them blue!');
  newEnd();
}

function finishEnd(rinkSel) {
  const sc = endScore(G.stones);
  if (sc.team === 'B') { G.scoreB += sc.points; G.hammer = 'R'; G.endsWon = (G.endsWon || 0) + 1; log('You score ' + sc.points + '!'); }
  else if (sc.team === 'R') { G.scoreR += sc.points; G.hammer = 'B'; log(G.skip.name + ' scores ' + sc.points + '.'); }
  else log('Blank end — no score.');
  checkAchievements();
  if (G.modeKind === 'challenge') {
    const challenges = sortedChallenges();
    const c = challenges[G.challengeIdx % challenges.length];
    const cleared = sc.team === 'B' && sc.points >= c.need;
    if (cleared) G.challengeClears = (G.challengeClears || 0) + 1;
    log(cleared ? '★ Challenge cleared!' : 'Challenge missed — try again or pick New match.');
    G.over = true;
    checkAchievements();
    notify();
    return;
  }
  if (G.endNum >= G.totalEnds) {
    if (G.modeKind === 'league' && G.leagueRink < sortedRinks().length - 1) {
      log('Rink cleared ' + G.scoreB + '–' + G.scoreR + '. Next rink…');
      G.rinksCleared = (G.rinksCleared || 0) + 1;
      G.leagueRink++;
      G.rink = sortedRinks()[G.leagueRink];
      if (rinkSel) rinkSel.value = String(G.leagueRink);
      G.scoreB = 0; G.scoreR = 0; G.endNum = 1;
      G.tutorial = false;
      newEnd();
      return;
    }
    G.over = true;
    if (G.scoreB > G.scoreR) G.matchesWon = (G.matchesWon || 0) + 1;
    log(G.scoreB > G.scoreR ? '🏆 YOU WIN ' + G.scoreB + '–' + G.scoreR + '!'
      : G.scoreB < G.scoreR ? 'Rival wins ' + G.scoreR + '–' + G.scoreB + '.'
      : 'Drawn match ' + G.scoreB + '–' + G.scoreR + '.');
    winTone();
    checkAchievements();
    notify();
    return;
  }
  G.endNum++;
  newEnd();
}

export function afterThrow(rinkSel) {
  G.moving = false;
  G.liveStone = null;
  G.stones = G.stones.filter((s) => s.x > -30 && s.x < 1310 && s.y > 8 && s.y < 472);
  for (const s of G.stones) { s.vx = 0; s.vy = 0; s.moving = false; }
  if (G.stonesLeft.B === 0 && G.stonesLeft.R === 0) { finishEnd(rinkSel); return; }
  G.thrower = G.thrower === 'B' ? 'R' : 'B';
  if (G.stonesLeft[G.thrower] === 0) G.thrower = G.thrower === 'B' ? 'R' : 'B';
  notify();
}

export function throwStone(team, ang, pw, sp) {
  if (G.moving || G.over) return;
  if (team === 'B' && G.tutorial) {
    // Teaching throw: whatever the sliders say, the first stone is the
    // preset soft touch into the green zone — it must convert.
    const da = defaultAim(G.rink);
    ang = da.angle / 10; pw = da.power; sp = da.spin;
    G.aim = da;
    G.tutorial = false;
    log('Teaching throw: soft touch — watch the red stone turn BLUE!');
  }
  const s = launchStone(team, ang, pw, sp);
  G.stones.push(s);
  G.liveStone = s;
  G.stonesLeft[team]--;
  G.moving = true;
  G.sweeping = false;
  G.trails.push([]);
  throwTone(team);
  notify();
}

export function applyEvents(events) {
  for (const e of events) {
    if (e.type === 'convert' && e.victim.team !== e.attacker.team) {
      e.victim.wasTeam = e.victim.team;
      e.victim.convertImpact = Math.round(e.impact);
      e.victim.convertAt = performance.now();
      e.victim.team = e.attacker.team;
      e.victim.flip = 1;
      G.convertCount++;
      G.convertsThisMatch = (G.convertsThisMatch || 0) + 1;
      if (G.softestImpact === undefined || e.impact < G.softestImpact) G.softestImpact = e.impact;
      G.lastConvert = {
        x: e.victim.x, y: e.victim.y, t: performance.now(),
        team: e.attacker.team, impact: Math.round(e.impact),
      };
      log('⚡ TURNCOAT! Soft touch at ' + Math.round(e.impact) + ' px/s — stone turns ' +
        (e.attacker.team === 'B' ? 'BLUE, it\'s yours now!' : 'RED, the rival stole it!'));
      convertChime();
      for (let i = 0; i < 64; i++) {
        G.particles.push({
          x: e.victim.x, y: e.victim.y,
          vx: (Math.random() - 0.5) * 160, vy: (Math.random() - 0.5) * 160,
          life: 1, team: e.attacker.team,
        });
      }
      checkAchievements();
    } else if (e.type === 'hit') {
      if (e.impact >= CONVERT_SPEED && e.impact < GAUGE_YELLOW) {
        G.nearMissConverts = (G.nearMissConverts || 0) + 1;
      }
      if (e.impact > CONVERT_SPEED) hitTick(e.impact);
    }
  }
}
