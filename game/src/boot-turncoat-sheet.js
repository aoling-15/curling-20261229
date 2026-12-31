// Boot: register all content tables, set the v2 default game (quick
// 4 ends, Northgate Club, Marta the Wall — everything else waits in the
// folded menu), wire the HUD/AI loop, run self-checks, start rendering.
import './index-rinks-and-skips.js';
import './index-challenges-24-set-pieces.js';
import './index-tactics-and-achievements.js';
import './index-modes-openings-tips.js';
import {
  G, RINKS, SKIPS, CHALLENGES, sortedRinks, sortedSkips, sortedModes,
} from './registry-turncoat-data.js';
import { CONVERT_SPEED, defaultAim } from './constants-convert-threshold-88.js';
import { stepStone, stoneSpeed } from './physics-step-stone-friction-curl.js';
import { collide } from './physics-collide-convert-or-clear.js';
import { aiChoose } from './ai-skip-searches-real-physics.js';
import {
  log, newMatch, afterThrow, throwStone, applyEvents,
} from './game-flow-ends-hammer-opening-stone.js';
import { drawSheet } from './render-sheet-house-hog-line.js';
import { drawStone } from './render-stones-ghost-outline-fade.js';
import { drawHUD } from './render-hud-end-hammer-score.js';
import { drawAim } from './render-aim-line-zone-colours.js';
import { drawCodex } from './render-codex-12-rinks-12-skips.js';
import { wireInput } from './input-drag-sliders-keys-sweep.js';
import { stageShot } from './shots-staging-4-screenshots.js';
import { selfCheck } from './selfcheck-counts-window-default-aim.js';

const $ = (id) => document.getElementById(id);
const ui = {
  cv: $('cv'), counts: $('counts'), score: $('score'), turnInfo: $('turnInfo'),
  angle: $('angle'), power: $('power'), spin: $('spin'),
  band: $('band'), bandMark: $('bandMark'), bandText: $('bandText'),
  throwBtn: $('throwBtn'), sweepBtn: $('sweepBtn'), fastBtn: $('fastBtn'),
  rinkSel: $('rinkSel'), skipSel: $('skipSel'), modeSel: $('modeSel'),
  newBtn: $('newBtn'), codexBtn: $('codexBtn'), log: $('log'),
};
const ctx = ui.cv.getContext('2d');

// ---- initial state: one rink, one opponent, quick match ----
const rinks = sortedRinks();
const skips = sortedSkips();
const modes = sortedModes();
const northgateIdx = Math.max(0, rinks.findIndex((r) => /northgate/i.test(r.name)));
const martaIdx = Math.max(0, skips.findIndex((s) => /marta/i.test(s.name)));
const quickMode = modes.find((m) => m.ends === 4 && !/league|challenge/i.test(m.id + m.label)) || modes[0];

Object.assign(G, {
  rink: rinks[northgateIdx],
  skip: skips[martaIdx],
  mode: quickMode ? quickMode.id : '4',
  modeKind: 'match',
  stones: [], trails: [], sweepMarks: [], particles: [],
  endNum: 1, totalEnds: 4, scoreB: 0, scoreR: 0,
  hammer: 'B', thrower: 'B', stonesLeft: { B: 8, R: 8 },
  tutorial: true, moving: false, sweeping: false, fast: false,
  muted: false, over: false, leagueRink: 0, challengeIdx: 0,
  convertCount: 0, convertsThisMatch: 0, challengeClears: 0,
  nearMissConverts: 0, rinksCleared: 0, matchesWon: 0, endsWon: 0,
  aim: defaultAim(rinks[northgateIdx]),
  lastConvert: null, msgLog: [], predictedImpact: null,
  liveStone: null, codexOpen: false, unlocked: new Set(),
});

// Counts strip: real table sizes, stated once, threshold included.
ui.counts.textContent =
  RINKS.length + ' rinks · ' + SKIPS.length + ' rival skips · ' +
  CHALLENGES.length + ' challenge set pieces · 8 stones a side · convert threshold ' +
  CONVERT_SPEED + ' px/s  |  soft touch turns them blue — hard hit clears them out';

ui.rinkSel.innerHTML = rinks.map((r, i) =>
  '<option value="' + i + '">' + r.name + ' — ' + r.blurb + '</option>').join('');
ui.skipSel.innerHTML = skips.map((s, i) =>
  '<option value="' + i + '">' + s.name + ' — ' + s.blurb + '</option>').join('');
ui.modeSel.innerHTML = modes.map((m) =>
  '<option value="' + m.id + '">' + m.label + '</option>').join('');
ui.rinkSel.value = String(northgateIdx);
ui.skipSel.value = String(martaIdx);
if (quickMode) ui.modeSel.value = String(quickMode.id);

function renderLog() {
  ui.log.innerHTML = G.msgLog.map((x) => '• ' + x).join('<br>');
}
G.onLog = renderLog;

function updateHUD() {
  ui.score.innerHTML = '🔵 You ' + G.scoreB + ' — ' + G.scoreR + ' ' + G.skip.name + ' 🔴';
  ui.turnInfo.textContent =
    'End ' + G.endNum + '/' + G.totalEnds +
    ' · Hammer: ' + (G.hammer === 'B' ? 'You' : 'Rival') +
    ' · Stones left You ' + G.stonesLeft.B + ' / Rival ' + G.stonesLeft.R +
    ' · ' + G.rink.name +
    ' · Converts this match: ' + G.convertCount +
    (G.over ? ' · MATCH OVER' : '');
  ui.throwBtn.disabled = G.moving || G.over || G.thrower !== 'B';
  ui.throwBtn.textContent = G.tutorial
    ? '▶ SOFT TOUCH — CONVERT THE RED! (Space)'
    : '▶ Throw stone (Space)';
  for (const el of [ui.angle, ui.power, ui.spin]) el.disabled = G.tutorial;
  if (ui.syncAim) ui.syncAim();
}

function maybeAI() {
  if (G.over || G.moving || G.thrower !== 'R' || G.stonesLeft.R === 0) return;
  G.predictedImpact = null;
  ui.bandText.innerHTML = 'Rival throwing — impact gauge resets on your turn';
  ui.bandMark.style.left = '-10px';
  updateHUD();
  setTimeout(() => {
    if (G.over || G.moving) return;
    const c = aiChoose();
    log(G.skip.name + ' throws…');
    throwStone('R', c.ang, c.pw, c.sp);
  }, 650);
}

G.onTurnChange = () => { updateHUD(); maybeAI(); };

const syncAim = wireInput(ui);

function render() {
  ctx.clearRect(0, 0, 1280, 480);
  if (G.codexOpen) { drawCodex(ctx); return; }
  drawSheet(ctx);
  drawAim(ctx, ui);
  for (const s of G.stones) drawStone(ctx, s);
  for (const p of G.particles) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 4, 0, 7);
    ctx.fillStyle = p.team === 'B'
      ? 'rgba(60,170,255,' + p.life + ')'
      : 'rgba(255,90,80,' + p.life + ')';
    ctx.fill();
  }
  drawHUD(ctx);
}

let lastT = performance.now();
function frame(now) {
  const dtReal = Math.min(0.05, (now - lastT) / 1000);
  lastT = now;
  if (G.moving) {
    const steps = G.fast ? 16 : 5;
    const dt = 1 / 120;
    for (let i = 0; i < steps; i++) {
      const events = [];
      for (const s of G.stones) {
        s.moving = stoneSpeed(s) > 0;
        if (s.moving) stepStone(s, dt, G.sweeping && s === G.liveStone);
      }
      for (let a = 0; a < G.stones.length; a++) {
        for (let b = a + 1; b < G.stones.length; b++) collide(G.stones[a], G.stones[b], events);
      }
      applyEvents(events);
      if (G.liveStone && stoneSpeed(G.liveStone) > 0) {
        const t = G.trails[G.trails.length - 1];
        if (t) t.push([G.liveStone.x, G.liveStone.y]);
        if (G.sweeping && Math.random() < 0.7) {
          G.sweepMarks.push([G.liveStone.x + 34, G.liveStone.y + (Math.random() - 0.5) * 22]);
        }
      }
    }
    if (!G.stones.some((s) => stoneSpeed(s) > 0)) afterThrow(ui.rinkSel);
  }
  for (const s of G.stones) if (s.flip > 0) s.flip = Math.max(0, s.flip - dtReal * 1.4);
  G.particles = G.particles.filter((p) => p.life > 0);
  for (const p of G.particles) {
    p.x += p.vx * dtReal;
    p.y += p.vy * dtReal;
    p.life -= dtReal * 1.2;
  }
  render();
  requestAnimationFrame(frame);
}

selfCheck();
const shotParam = new URLSearchParams(location.search).get('shot');
if (shotParam) {
  stageShot(parseInt(shotParam, 10) || 1, ui, syncAim);
} else {
  log('Quick match, 4 ends. First throw is set up for you: soft touch converts the red!');
  newMatch(ui.modeSel.value, ui.rinkSel, ui.skipSel);
}
updateHUD();
syncAim();
requestAnimationFrame(frame);
