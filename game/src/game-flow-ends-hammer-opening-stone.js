// Game flow: ends, hammer, the opening stone, the forced teaching convert,
// the v3 soft-touch assist on the player's first three throws, and applying
// convert events with the enlarged v3 celebration (5-note chime, three
// colour-diffusion shockwaves, 150 particles).
import {
  G, sortedAchievements, sortedChallenges, sortedOpenings, sortedRinks,
} from "./registry-turncoat-data.js";
import {
  CONVERT_SPEED, HACK, HOUSE, defaultAimFor,
} from "./constants-convert-threshold-88.js";
import { launchStone, simulate } from "./physics-simulate-preview-ai-live.js";
import { endScore } from "./scoring-house-counting-stones.js";
import { aiChoose } from "./ai-skip-searches-real-physics.js";
import { convertChime, hitTone, tone } from "./audio-sparse-high-tones-no-hum.js";

const $ = (id) => document.getElementById(id);

export function log(m) {
  G.msgLog.unshift(m);
  G.msgLog = G.msgLog.slice(0, 30);
  $("log").innerHTML = G.msgLog.map((x) => "• " + x).join("<br>");
  if (G.onLog) G.onLog(m);
}

export function updateHUD() {
  $("score").innerHTML = "🔵 You " + G.scoreB + " — " + G.scoreR + " " + G.skip.name + " 🔴";
  $("turnInfo").textContent =
    "End " + G.endNum + "/" + G.totalEnds +
    " · Hammer: " + (G.hammer === "B" ? "You" : "Rival") +
    " · Stones left You " + G.stonesLeft.B + " / Rival " + G.stonesLeft.R +
    " · " + G.rink.name +
    " · Converts this match: " + G.convertsThisMatch +
    (G.over ? " · MATCH OVER" : "");
  $("throwBtn").disabled = G.moving || G.over || G.thrower !== "B";
  $("throwBtn").textContent = G.tutorial
    ? "▶ SOFT TOUCH — CONVERT THE RED! (Space)"
    : "▶ Throw stone (Space)";
  for (const id of ["angle", "power", "spin"]) $(id).disabled = G.tutorial;
  if (G.onTurnChange) G.onTurnChange();
}

function checkAchievements() {
  const metrics = {
    converts: G.convertCount,
    convertsInMatch: G.convertsThisMatch,
    nearMissConverts: G.nearMissConverts,
    challengeClears: G.challengeClears,
    endsWon: G.endsWon,
    matchesWon: G.matchesWon,
    rinksCleared: G.rinksCleared,
  };
  for (const a of sortedAchievements()) {
    if (G.unlocked[a.id]) continue;
    const hit = a.metric === "softestImpact"
      ? G.softestImpact !== null && G.softestImpact <= a.threshold
      : (metrics[a.metric] || 0) >= a.threshold;
    if (hit) {
      G.unlocked[a.id] = true;
      log("🏅 Achievement: " + a.name + " — " + a.desc);
      tone(1568, 0.35, 0.07);
    }
  }
}

export function newEnd() {
  G.trails = [];
  G.sweepMarks = [];
  // The non-hammer team's opening stone is already on the sheet at the house
  // edge — it counts as their first thrown stone (7 left); the hammer team
  // answers and throws the last stone. End 1: you hold the hammer, so a RED
  // target awaits your teaching convert.
  const openings = sortedOpenings();
  const off = openings[(G.endNum - 1) % openings.length];
  const openTeam = G.hammer === "B" ? "R" : "B";
  G.stones = [{
    x: HOUSE.x + off.dx, y: HOUSE.y + off.dy,
    vx: 0, vy: 0, spin: 0, team: openTeam, flip: 0, opening: true,
  }];
  G.stonesLeft = { B: 8, R: 8 };
  G.stonesLeft[openTeam] = 7;
  G.thrower = G.hammer;
  G.aim = defaultAimFor(G.rink);
  if (G.onSyncAim) G.onSyncAim();
  log("End " + G.endNum + " — " +
    (openTeam === "R" ? "rival's opening RED" : "your opening BLUE") +
    " sits at the house edge (counts as their 1st stone, 7 left). Hammer: " +
    (G.hammer === "B" ? "you" : "rival") +
    ". Feather-touch below " + CONVERT_SPEED + " px/s converts; hard hit clears.");
  updateHUD();
  maybeAI();
}

export function newMatch() {
  G.scoreB = 0;
  G.scoreR = 0;
  G.endNum = 1;
  G.over = false;
  G.convertsThisMatch = 0;
  G.playerThrows = 0;
  G.hammer = "B"; // you hold hammer in end 1: red target on the sheet
  G.tutorial = true;
  G.mode = $("modeSel").value;
  if (G.mode === "league") {
    G.totalEnds = 4;
    G.leagueRink = 0;
    G.rink = sortedRinks()[0];
    $("rinkSel").value = "0";
  } else if (G.mode === "challenge") {
    G.totalEnds = 1;
    setupChallenge();
    return;
  } else {
    G.totalEnds = parseInt(G.mode, 10);
  }
  log("New match on " + G.rink.name + " vs " + G.skip.name +
    ". Soft touch turns them blue!");
  newEnd();
}

export function setupChallenge() {
  const list = sortedChallenges();
  const c = list[G.challengeIdx % list.length];
  G.stones = [];
  G.scoreB = 0;
  G.scoreR = 0;
  G.endNum = 1;
  G.totalEnds = 1;
  G.over = false;
  G.tutorial = false;
  const redSpots = c.redSpots && c.redSpots.length ? c.redSpots : null;
  for (let i = 0; i < c.reds; i++) {
    const spot = redSpots ? redSpots[i % redSpots.length] : null;
    const a = i * 2.2;
    G.stones.push({
      x: HOUSE.x + (spot ? spot.dx : Math.cos(a) * (26 + i * 17)),
      y: HOUSE.y + (spot ? spot.dy : Math.sin(a) * (26 + i * 17)),
      vx: 0, vy: 0, spin: 0, team: "R", flip: 0,
    });
  }
  const blueSpots = c.blueSpots && c.blueSpots.length ? c.blueSpots : null;
  for (let i = 0; i < c.blues; i++) {
    const spot = blueSpots ? blueSpots[i % blueSpots.length] : null;
    G.stones.push({
      x: HOUSE.x + (spot ? spot.dx : -70 - i * 38),
      y: HOUSE.y + (spot ? spot.dy : 58 - i * 44),
      vx: 0, vy: 0, spin: 0, team: "B", flip: 0,
    });
  }
  G.stonesLeft = { B: c.stones, R: 0 };
  G.thrower = "B";
  G.hammer = "B";
  G.aim = defaultAimFor(G.rink);
  if (G.onSyncAim) G.onSyncAim();
  log(c.name + ": score " + c.need + " with " + c.stones +
    " stones. Convert the reds! " + (c.blurb || ""));
  updateHUD();
}

function finishEnd() {
  const sc = endScore(G.stones);
  if (sc.team === "B") {
    G.scoreB += sc.points;
    G.hammer = "R";
    G.endsWon++;
    log("You score " + sc.points + "!");
  } else if (sc.team === "R") {
    G.scoreR += sc.points;
    G.hammer = "B";
    log(G.skip.name + " scores " + sc.points + ".");
  } else {
    log("Blank end — no score.");
  }
  if (G.mode === "challenge") {
    const list = sortedChallenges();
    const c = list[G.challengeIdx % list.length];
    const cleared = sc.team === "B" && sc.points >= c.need;
    if (cleared) G.challengeClears++;
    log(cleared ? "★ Challenge cleared!" : "Challenge missed — try again or pick New match.");
    G.over = true;
    checkAchievements();
    updateHUD();
    return;
  }
  if (G.endNum >= G.totalEnds) {
    if (G.mode === "league" && G.leagueRink < sortedRinks().length - 1) {
      if (G.scoreB > G.scoreR) G.rinksCleared++;
      log("Rink cleared " + G.scoreB + "–" + G.scoreR + ". Next rink…");
      G.leagueRink++;
      G.rink = sortedRinks()[G.leagueRink];
      $("rinkSel").value = String(G.leagueRink);
      G.scoreB = 0;
      G.scoreR = 0;
      G.endNum = 1;
      checkAchievements();
      newEnd();
      return;
    }
    G.over = true;
    if (G.scoreB > G.scoreR) G.matchesWon++;
    log(G.scoreB > G.scoreR
      ? "🏆 YOU WIN " + G.scoreB + "–" + G.scoreR + "!"
      : G.scoreB < G.scoreR
        ? "Rival wins " + G.scoreR + "–" + G.scoreB + "."
        : "Drawn match " + G.scoreB + "–" + G.scoreR + ".");
    tone(880, 0.4, 0.06);
    checkAchievements();
    updateHUD();
    return;
  }
  G.endNum++;
  checkAchievements();
  newEnd();
}

// v3 default-difficulty drop: on the player's first 3 throws the aim is
// preset to a feather-convert on the nearest rival stone (real physics
// search, impact target ~62 px/s, well under the 88 threshold) — just press
// Space and it turns. The player can still adjust freely; assist only sets
// the starting aim.
export function assistAim() {
  if (G.tutorial || G.over || G.playerThrows >= 3) return false;
  const reds = G.stones.filter(
    (s) => s.team === "R" && Math.hypot(s.x - HOUSE.x, s.y - HOUSE.y) < HOUSE.r + 70,
  );
  if (!reds.length) return false;
  const tgt = reds.sort(
    (a, b) => Math.hypot(a.x - HOUSE.x, a.y - HOUSE.y) -
      Math.hypot(b.x - HOUSE.x, b.y - HOUSE.y),
  )[0];
  const dx = tgt.x - HACK.x;
  const dy = tgt.y - HACK.y;
  const dist = Math.hypot(dx, dy);
  const baseAng = (Math.atan2(dy, dx) * 180) / Math.PI;
  const basePow = Math.sqrt(62 * 62 + 2 * G.rink.friction * Math.max(0, dist - 30));
  let best = null;
  for (let da = -3; da <= 3; da += 0.5) {
    for (const f of [0.94, 0.97, 1, 1.03]) {
      for (const sp of [35, 0, -35]) {
        const cand = {
          angle: Math.round((baseAng + da) * 10),
          power: Math.round(basePow * f),
          spin: sp,
        };
        const sim = simulate(
          [...G.stones, launchStone("B", cand.angle / 10, cand.power, cand.spin)],
          11, G.rink,
        );
        const conv = sim.events.find(
          (e) => e.type === "convert" && e.attacker.team === "B",
        );
        if (conv) {
          const err = Math.abs(conv.impact - 62);
          if (!best || err < best.err) {
            best = { ...cand, err, impact: Math.round(conv.impact) };
          }
        }
      }
    }
  }
  if (!best) return false;
  G.aim = { angle: best.angle, power: best.power, spin: best.spin };
  if (G.onSyncAim) G.onSyncAim();
  log("🎯 Soft-touch assist (throw " + (G.playerThrows + 1) +
    "/3): aim preset to feather-convert at ~" + best.impact +
    " px/s — just press Space, or adjust freely.");
  return true;
}

export function afterThrow() {
  G.moving = false;
  G.stones = G.stones.filter((s) => s.x > -30 && s.x < 1310 && s.y > 8 && s.y < 472);
  for (const s of G.stones) { s.vx = 0; s.vy = 0; }
  if (G.stonesLeft.B === 0 && G.stonesLeft.R === 0) { finishEnd(); return; }
  G.thrower = G.thrower === "B" ? "R" : "B";
  if (G.stonesLeft[G.thrower] === 0) G.thrower = G.thrower === "B" ? "R" : "B";
  if (G.thrower === "B") assistAim();
  updateHUD();
  maybeAI();
}

export function maybeAI() {
  if (G.over || G.moving || G.thrower !== "R" || G.stonesLeft.R === 0) return;
  G.predictedImpact = null;
  $("bandText").innerHTML = "Rival throwing — impact gauge resets on your turn";
  $("bandMark").style.left = "-10px";
  updateHUD();
  setTimeout(() => {
    if (G.over || G.moving) return;
    const c = aiChoose();
    log(G.skip.name + " throws…");
    throwStone("R", c.ang, c.pw, c.sp);
  }, 650);
}

export function throwStone(team, ang, pw, sp) {
  if (G.moving || G.over) return;
  if (team === "B" && G.tutorial) {
    const da = defaultAimFor(G.rink);
    ang = da.angle / 10;
    pw = da.power;
    sp = da.spin;
    G.tutorial = false;
    log("Teaching throw: soft touch — watch the red stone turn BLUE!");
  }
  if (team === "B") G.playerThrows++;
  const s = launchStone(team, ang, pw, sp);
  G.stones.push(s);
  G.liveStone = s;
  G.stonesLeft[team]--;
  G.moving = true;
  G.sweeping = false;
  G.trails.push([]);
  tone(team === "B" ? 660 : 520, 0.15, 0.04);
  updateHUD();
}

export function applyEvents(events) {
  for (const e of events) {
    if (e.type === "convert" && e.victim.team !== e.attacker.team) {
      e.victim.wasTeam = e.victim.team;
      e.victim.convertImpact = Math.round(e.impact);
      e.victim.convertAt = performance.now();
      e.victim.team = e.attacker.team;
      e.victim.flip = 1;
      G.convertCount++;
      G.convertsThisMatch++;
      if (e.impact >= 70) G.nearMissConverts++;
      if (G.softestImpact === null || e.impact < G.softestImpact) {
        G.softestImpact = Math.round(e.impact);
      }
      G.lastConvert = {
        x: e.victim.x, y: e.victim.y, t: performance.now(),
        team: e.attacker.team, impact: Math.round(e.impact),
      };
      log("⚡ TURNCOAT! Soft touch at " + Math.round(e.impact) +
        " px/s — stone turns " +
        (e.attacker.team === "B" ? "BLUE, it's yours now!" : "RED, the rival stole it!"));
      // v3: convert feedback one size bigger — 5-note rising chime, colour
      // diffusion shockwaves in the new team colour, denser particles.
      convertChime();
      for (let i = 0; i < 3; i++) {
        G.rings.push({
          x: e.victim.x, y: e.victim.y,
          t0: performance.now() + i * 160, team: e.attacker.team,
        });
      }
      for (let i = 0; i < 150; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 40 + Math.random() * 260;
        G.particles.push({
          x: e.victim.x, y: e.victim.y,
          vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
          life: 1.4, team: e.attacker.team, r: 2 + Math.random() * 4,
        });
      }
      checkAchievements();
    } else if (e.type === "hit" && e.impact > CONVERT_SPEED) {
      hitTone(e.impact);
    }
  }
}
