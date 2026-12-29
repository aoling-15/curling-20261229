// Match flow: ends, hammer, and the opening stone. Each end the non-hammer
// team's first stone already sits at the house edge (counts as thrown, 7
// left), so the very first throw of the match has something to convert and
// the hammer team still throws last. Converts flip team in place and are
// counted for achievements; near-miss converts (impact 70-78) are tracked.
import {
  G, sortedRinks, sortedChallenges, sortedOpenings, sortedAchievements,
} from './registry-turncoat-data.js';
import { HOUSE, CONVERT_SPEED, defaultAim } from './constants-convert-threshold-78.js';
import { launchStone } from './physics-simulate-preview-ai-live.js';
import { endScore } from './scoring-house-counting-stones.js';
import { convertChime, hitTick, throwTone, winTone } from './audio-sparse-high-tones-no-hum.js';

export function log(m) {
  G.msgLog.unshift(m);
  G.msgLog = G.msgLog.slice(0, 30);
  if (G.onLog) G.onLog(G.msgLog);
}

function checkAchievements() {
  const metrics = {
    converts: G.convertCount, convertsInMatch: G.convertsThisMatch,
    nearMissConverts: G.nearMissConverts, challengeClears: G.challengeClears,
    endsWon: G.endsWon, matchesWon: G.matchesWon, rinksCleared: G.rinksCleared,
    softestImpact: G.softestImpact === null ? 999 : 100 - G.softestImpact,
  };
  for (const a of sortedAchievements()) {
    if (!G.unlocked.has(a.id) && metrics[a.metric] >= a.threshold) {
      G.unlocked.add(a.id);
      log('★ Achievement: ' + a.name + ' — ' + a.desc);
    }
  }
}

export function newEnd() {
  G.trails = []; G.sweepMarks = []; G.lastConvert = null; G.predictedImpact = null;
  const openings = sortedOpenings();
  const off = openings[(G.endNum - 1) % openings.length];
  const openTeam = G.hammer === 'B' ? 'R' : 'B';
  G.stones = [{
    x: HOUSE.x + off.dx, y: HOUSE.y + off.dy, vx: 0, vy: 0, spin: 0,
    team: openTeam, flip: 0, opening: true,
  }];
  G.stonesLeft = { B: 8, R: 8 };
  G.stonesLeft[openTeam] = 7;
  G.thrower = G.hammer;
  G.aim = defaultAim(G.rink);
  log('End ' + G.endNum + ' — ' + (openTeam === 'R' ? "rival's opening RED" : 'your opening BLUE') +
    ' sits at the house edge (counts as their 1st stone, 7 left). Hammer: ' +
    (G.hammer === 'B' ? 'you' : 'rival') + '. Feather-touch below ' + CONVERT_SPEED +
    ' px/s converts; hard hit clears.');
  if (G.onTurnChange) G.onTurnChange();
}

export function setupChallenge() {
  const challenges = sortedChallenges();
  const c = challenges[G.challengeIdx % challenges.length];
  G.stones = []; G.trails = []; G.sweepMarks = []; G.particles = []; G.lastConvert = null; G.predictedImpact = null; G.scoreB = 0; G.scoreR = 0; G.endNum = 1; G.totalEnds = 1; G.over = false;
  for (const p of c.redSpots) {
    G.stones.push({ x: HOUSE.x + p.dx, y: HOUSE.y + p.dy, vx: 0, vy: 0, spin: 0, team: 'R', flip: 0 });
  }
  for (const p of c.blueSpots) {
    G.stones.push({ x: HOUSE.x + p.dx, y: HOUSE.y + p.dy, vx: 0, vy: 0, spin: 0, team: 'B', flip: 0 });
  }
  G.stonesLeft = { B: c.stones, R: 0 };
  G.thrower = 'B'; G.hammer = 'B';
  G.aim = defaultAim(G.rink);
  log(c.name + ': score ' + c.need + ' with ' + c.stones + ' stones. ' + c.blurb);
  if (G.onTurnChange) G.onTurnChange();
}

export function newMatch(modeValue, rinkSel, skipSel) {
  G.scoreB = 0; G.scoreR = 0; G.endNum = 1; G.over = false;
  G.convertCount = 0; G.convertsThisMatch = 0; G.hammer = 'B';
  G.mode = modeValue;
  if (G.mode === 'league') {
    G.totalEnds = 4; G.leagueRink = 0; G.rink = sortedRinks()[0];
    if (rinkSel) rinkSel.value = '0';
  } else if (G.mode === 'challenge') {
    G.totalEnds = 1; setupChallenge(); return;
  } else {
    G.totalEnds = parseInt(G.mode, 10);
  }
  log('New match on ' + G.rink.name + ' vs ' + G.skip.name + '. Soft touch turns them blue!');
  newEnd();
}

function finishEnd(rinkSel) {
  const sc = endScore(G.stones);
  if (sc.team === 'B') { G.scoreB += sc.points; G.hammer = 'R'; G.endsWon++; log('You score ' + sc.points + '!'); }
  else if (sc.team === 'R') { G.scoreR += sc.points; G.hammer = 'B'; log(G.skip.name + ' scores ' + sc.points + '.'); }
  else log('Blank end — no score.');
  checkAchievements();
  if (G.mode === 'challenge') {
    const c = sortedChallenges()[G.challengeIdx % sortedChallenges().length];
    const cleared = sc.team === 'B' && sc.points >= c.need;
    if (cleared) G.challengeClears++;
    log(cleared ? '★ Challenge cleared!' : 'Challenge missed — try again or pick New match.');
    G.over = true; checkAchievements();
    if (G.onTurnChange) G.onTurnChange();
    return;
  }
  if (G.endNum >= G.totalEnds) {
    if (G.mode === 'league' && G.leagueRink < sortedRinks().length - 1) {
      log('Rink cleared ' + G.scoreB + '–' + G.scoreR + '. Next rink…');
      G.rinksCleared++; G.leagueRink++;
      G.rink = sortedRinks()[G.leagueRink];
      if (rinkSel) rinkSel.value = String(G.leagueRink);
      G.scoreB = 0; G.scoreR = 0; G.endNum = 1;
      checkAchievements(); newEnd(); return;
    }
    G.over = true;
    if (G.scoreB > G.scoreR) G.matchesWon++;
    log(G.scoreB > G.scoreR ? '🏆 YOU WIN ' + G.scoreB + '–' + G.scoreR + '!'
      : G.scoreB < G.scoreR ? 'Rival wins ' + G.scoreR + '–' + G.scoreB + '.'
      : 'Drawn match ' + G.scoreB + '–' + G.scoreR + '.');
    winTone(); checkAchievements();
    if (G.onTurnChange) G.onTurnChange();
    return;
  }
  G.endNum++; newEnd();
}

export function afterThrow(rinkSel) {
  G.moving = false;
  G.stones = G.stones.filter(s => s.x > -30 && s.x < 1310 && s.y > 8 && s.y < 472);
  for (const s of G.stones) { s.vx = 0; s.vy = 0; }
  if (G.stonesLeft.B === 0 && G.stonesLeft.R === 0) { finishEnd(rinkSel); return; }
  G.thrower = G.thrower === 'B' ? 'R' : 'B';
  if (G.stonesLeft[G.thrower] === 0) G.thrower = G.thrower === 'B' ? 'R' : 'B';
  G.predictedImpact = null;
  if (G.onTurnChange) G.onTurnChange();
}

export function throwStone(team, ang, pw, sp) {
  if (G.moving || G.over) return;
  const s = launchStone(team, ang, pw, sp);
  G.stones.push(s); G.liveStone = s;
  G.stonesLeft[team]--; G.moving = true; G.sweeping = false;
  G.trails.push([]);
  throwTone(team);
  if (G.onTurnChange) G.onTurnChange();
}

export function applyEvents(events) {
  for (const e of events) {
    if (e.type === 'convert' && e.victim.team !== e.attacker.team) {
      e.victim.wasTeam = e.victim.team;
      e.victim.convertImpact = Math.round(e.impact);
      e.victim.convertAt = performance.now();
      e.victim.team = e.attacker.team;
      e.victim.flip = 1;
      G.convertCount++; G.convertsThisMatch++;
      if (e.impact >= 70) G.nearMissConverts++;
      if (G.softestImpact === null || e.impact < G.softestImpact) G.softestImpact = Math.round(e.impact);
      G.lastConvert = {
        x: e.victim.x, y: e.victim.y, t: performance.now(),
        team: e.attacker.team, impact: Math.round(e.impact),
      };
      log('⚡ TURNCOAT! Soft touch at ' + Math.round(e.impact) + ' px/s — stone turns ' +
        (e.attacker.team === 'B' ? "BLUE, it's yours now!" : 'RED, the rival stole it!'));
      convertChime();
      for (let i = 0; i < 26; i++) {
        G.particles.push({
          x: e.victim.x, y: e.victim.y,
          vx: (Math.random() - 0.5) * 160, vy: (Math.random() - 0.5) * 160,
          life: 1, team: e.attacker.team,
        });
      }
      checkAchievements();
    } else if (e.type === 'hit' && e.impact > CONVERT_SPEED) {
      hitTick(e.impact);
    }
  }
}
