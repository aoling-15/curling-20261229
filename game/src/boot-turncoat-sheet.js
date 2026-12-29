// TURNCOAT SHEET boot: touch soft — their red stone turns blue and stays.
// Hit hard — it flies. One touch rewrites the score, the guard, and the next
// shot. This module wires the registry content, physics, AI, rendering and
// input together and runs the live loop.
import './index-rinks-and-skips.js';
import './index-challenges-24-set-pieces.js';
import './index-tactics-and-achievements.js';
import './index-modes-openings-tips.js';
import {
  G, countsText, sortedRinks, sortedSkips, sortedModes,
} from './registry-turncoat-data.js';
import { defaultAim } from './constants-convert-threshold-78.js';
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

const $ = id => document.getElementById(id);
const ui = {
  cv: $('cv'), angle: $('angle'), power: $('power'), spin: $('spin'),
  bandMark: $('bandMark'), bandText: $('bandText'),
  throwBtn: $('throwBtn'), sweepBtn: $('sweepBtn'), fastBtn: $('fastBtn'),
  codexBtn: $('codexBtn'), rinkSel: $('rinkSel'), skipSel: $('skipSel'),
  modeSel: $('modeSel'), newBtn: $('newBtn'),
};
const ctx = ui.cv.getContext('2d');

G.rink = sortedRinks()[11];
G.skip = sortedSkips()[11];
G.aim = defaultAim(G.rink);
$('counts').textContent = countsText() + '  |  soft touch turns them blue — hard hit clears them out';

ui.rinkSel.innerHTML = sortedRinks()
  .map((r, i) => '<option value="' + i + '">' + r.name + ' — ' + r.blurb + '</option>').join('');
ui.skipSel.innerHTML = sortedSkips()
  .map((s, i) => '<option value="' + i + '">' + s.name + ' — ' + s.blurb + '</option>').join('');
ui.modeSel.innerHTML = sortedModes()
  .map(m => '<option value="' + m.id + '"' + (m.id === '8' ? ' selected' : '') + '>' + m.label + '</option>').join('');
ui.rinkSel.value = '11';
ui.skipSel.value = '11';

const input = wireInput(ui);

function updateHUD() {
  $('score').innerHTML = '🔵 You ' + G.scoreB + ' — ' + G.scoreR + ' ' + G.skip.name + ' 🔴';
  $('turnInfo').textContent = 'End ' + G.endNum + '/' + G.totalEnds +
    ' · Hammer: ' + (G.hammer === 'B' ? 'You' : 'Rival') +
    ' · Stones left You ' + G.stonesLeft.B + ' / Rival ' + G.stonesLeft.R +
    ' · ' + G.rink.name + ' · Converts this match: ' + G.convertsThisMatch +
    (G.over ? ' · MATCH OVER' : '');
  ui.throwBtn.disabled = G.moving || G.over || G.thrower !== 'B';
  input.syncAim();
}

function maybeAI() {
  if (G.over || G.moving || G.thrower !== 'R' || G.stonesLeft.R === 0) return;
  // Clear the gauge while the rival throws: no stale player impact numbers.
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

G.onLog = lines => { $('log').innerHTML = lines.map(x => '• ' + x).join('<br>'); };
G.onTurnChange = () => { updateHUD(); maybeAI(); };

ui.rinkSel.onchange = e => {
  G.rink = sortedRinks()[+e.target.value];
  input.resetAimForRink();
  G.predictedImpact = null;
  log('Rink: ' + G.rink.name + ' (friction ' + G.rink.friction + ', curl ' + G.rink.curl + ')');
  updateHUD();
};
ui.skipSel.onchange = e => {
  G.skip = sortedSkips()[+e.target.value];
  log('Opponent: ' + G.skip.name + ' — ' + G.skip.blurb);
  updateHUD();
};
ui.modeSel.onchange = () => newMatch(ui.modeSel.value, ui.rinkSel, ui.skipSel);
ui.newBtn.onclick = () => {
  if (G.mode === 'challenge') G.challengeIdx++;
  newMatch(ui.modeSel.value, ui.rinkSel, ui.skipSel);
};

function render() {
  ctx.clearRect(0, 0, 1280, 480);
  if (G.codexOpen) { drawCodex(ctx); return; }
  drawSheet(ctx);
  drawAim(ctx, ui);
  for (const s of G.stones) drawStone(ctx, s);
  for (const p of G.particles) {
    ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, 7);
    ctx.fillStyle = p.team === 'B'
      ? 'rgba(60,170,255,' + p.life + ')' : 'rgba(255,90,80,' + p.life + ')';
    ctx.fill();
  }
  drawHUD(ctx);
}

let lastT = performance.now();
function frame(now) {
  const dtReal = Math.min(0.05, (now - lastT) / 1000);
  lastT = now;
  if (G.moving) {
    const steps = G.fast ? 16 : 5, dt = 1 / 120;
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
    if (!G.stones.some(s => stoneSpeed(s) > 0)) {
      G.liveStone = null;
      afterThrow(ui.rinkSel);
    }
  }
  for (const s of G.stones) if (s.flip > 0) s.flip = Math.max(0, s.flip - dtReal * 1.4);
  G.particles = G.particles.filter(p => p.life > 0);
  for (const p of G.particles) {
    p.x += p.vx * dtReal; p.y += p.vy * dtReal; p.life -= dtReal * 1.2;
  }
  render();
  requestAnimationFrame(frame);
}

selfCheck();
const shotParam = new URLSearchParams(location.search).get('shot');
if (shotParam) {
  document.body.classList.add('shot');
  stageShot(parseInt(shotParam, 10) || 1, ui, input.syncAim);
} else {
  log('Championship vs The Turncoat. Feather-touch their reds to steal them — check the green band before you throw!');
  newMatch('8', ui.rinkSel, ui.skipSel);
}
updateHUD();
input.syncAim();
requestAnimationFrame(frame);
