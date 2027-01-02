// TURNCOAT SHEET boot: load the data tables, wire the page, run the live
// loop. Default landing is a quick 4-end match on Northgate Club ice
// against Marta the Wall, first throw preset to convert the opening red.
import "./index-rinks-and-skips.js";
import "./index-challenges-24-set-pieces.js";
import "./index-modes-openings-tips.js";
import "./index-tactics-and-achievements.js";
import {
  G, countsText, sortedModes, sortedRinks, sortedSkips,
} from "./registry-turncoat-data.js";
import { defaultAimFor } from "./constants-convert-threshold-88.js";
import { stepStone } from "./physics-step-stone-friction-curl.js";
import { collide } from "./physics-collide-convert-or-clear.js";
import {
  afterThrow, applyEvents, assistAim, log, newMatch, throwStone, updateHUD,
} from "./game-flow-ends-hammer-opening-stone.js";
import { drawSheet } from "./render-sheet-house-hog-line.js";
import { drawStone } from "./render-stones-ghost-outline-fade.js";
import { drawAim } from "./render-aim-line-zone-colours.js";
import { drawHUD } from "./render-hud-end-hammer-score.js";
import { drawCodex } from "./render-codex-12-rinks-12-skips.js";
import { initInput, syncAim } from "./input-drag-sliders-keys-sweep.js";
import { runSelfChecks } from "./selfcheck-counts-window-default-aim.js";
import { stageShot } from "./shots-staging-4-screenshots.js";

const $ = (id) => document.getElementById(id);
const cv = $("cv");
const ctx = cv.getContext("2d");

G.rink = sortedRinks()[6]; // Northgate Club: honest club ice, true lines
G.skip = sortedSkips()[0]; // Marta the Wall
G.mode = "4";
G.aim = defaultAimFor(G.rink);

$("counts").textContent = countsText() +
  "  |  soft touch turns them blue — hard hit clears them out";
$("rinkSel").innerHTML = sortedRinks().map(
  (r, i) => '<option value="' + i + '">' + r.name + " — " + r.blurb + "</option>",
).join("");
$("skipSel").innerHTML = sortedSkips().map(
  (s, i) => '<option value="' + i + '">' + s.name + " — " + s.blurb + "</option>",
).join("");
$("modeSel").innerHTML = sortedModes().map(
  (m) => '<option value="' + m.id + '">' + m.label + "</option>",
).join("");
$("rinkSel").value = "6";
$("skipSel").value = "0";
$("modeSel").value = "4";

initInput();
runSelfChecks();

function render() {
  ctx.clearRect(0, 0, 1280, 480);
  if (G.codexOpen) { drawCodex(ctx); return; }
  drawSheet(ctx);
  drawAim(ctx);
  // v3 colour diffusion: expanding filled shockwaves in the new team colour
  const nowMs = performance.now();
  G.rings = G.rings.filter((r) => nowMs - r.t0 < 1100);
  for (const r of G.rings) {
    const age = (nowMs - r.t0) / 1100;
    if (age < 0) continue;
    const rad = 18 + age * 230;
    const alpha = (1 - age) * 0.34;
    ctx.beginPath();
    ctx.arc(r.x, r.y, rad, 0, 7);
    ctx.fillStyle = r.team === "B"
      ? "rgba(28,127,224," + alpha + ")" : "rgba(224,52,43," + alpha + ")";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(r.x, r.y, rad, 0, 7);
    ctx.strokeStyle = r.team === "B"
      ? "rgba(28,127,224," + (1 - age) * 0.85 + ")"
      : "rgba(224,52,43," + (1 - age) * 0.85 + ")";
    ctx.lineWidth = 7 * (1 - age) + 1;
    ctx.stroke();
  }
  for (const s of G.stones) drawStone(ctx, s);
  for (const p of G.particles) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r || 4, 0, 7);
    ctx.fillStyle = p.team === "B"
      ? "rgba(60,170,255," + Math.min(1, p.life) + ")"
      : "rgba(255,90,80," + Math.min(1, p.life) + ")";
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
        s.moving = Math.hypot(s.vx, s.vy) > 0;
        if (s.moving) stepStone(s, dt, G.sweeping && s === G.liveStone, G.rink);
      }
      for (let a = 0; a < G.stones.length; a++) {
        for (let b = a + 1; b < G.stones.length; b++) {
          collide(G.stones[a], G.stones[b], events);
        }
      }
      applyEvents(events);
      if (G.liveStone && Math.hypot(G.liveStone.vx, G.liveStone.vy) > 0) {
        const t = G.trails[G.trails.length - 1];
        if (t) t.push([G.liveStone.x, G.liveStone.y]);
        if (G.sweeping && Math.random() < 0.7) {
          G.sweepMarks.push([
            G.liveStone.x + 34, G.liveStone.y + (Math.random() - 0.5) * 22,
          ]);
        }
      }
    }
    if (!G.stones.some((s) => Math.hypot(s.vx, s.vy) > 0)) {
      G.liveStone = null;
      afterThrow();
    }
  }
  for (const s of G.stones) {
    if (s.flip > 0) s.flip = Math.max(0, s.flip - dtReal * 1.4);
  }
  G.particles = G.particles.filter((p) => p.life > 0);
  for (const p of G.particles) {
    p.x += p.vx * dtReal;
    p.y += p.vy * dtReal;
    p.vx *= 0.985;
    p.vy *= 0.985;
    p.life -= dtReal * 0.85;
  }
  render();
  requestAnimationFrame(frame);
}

const shotParam = new URLSearchParams(location.search).get("shot");
if (shotParam) {
  stageShot(parseInt(shotParam, 10) || 1);
} else {
  log("Quick match, 4 ends. First throw is set up for you: " +
    "soft touch converts the red!");
  newMatch();
}
updateHUD();
syncAim();
requestAnimationFrame(frame);

// Small handle for automated checks and screenshot staging.
window.__turncoat = { G, stageShot, render, throwStone, newMatch, assistAim };
