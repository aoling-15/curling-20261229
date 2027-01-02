// Input: sliders, drag-on-ice aiming, keys, sweep hold, and the folded
// match-setup menu (rink / skip / mode). Default is one rink, one opponent,
// quick match — the rest waits in "More".
import { G, sortedRinks, sortedSkips } from "./registry-turncoat-data.js";
import { HACK, defaultAimFor } from "./constants-convert-threshold-88.js";
import { log, newMatch, throwStone, updateHUD } from "./game-flow-ends-hammer-opening-stone.js";

const $ = (id) => document.getElementById(id);

export function syncAim() {
  $("angle").value = G.aim.angle;
  $("power").value = G.aim.power;
  $("spin").value = G.aim.spin;
}

export function initInput() {
  G.onSyncAim = syncAim;
  const cv = $("cv");

  $("angle").oninput = (e) => { G.aim.angle = +e.target.value; };
  $("power").oninput = (e) => { G.aim.power = +e.target.value; };
  $("spin").oninput = (e) => { G.aim.spin = +e.target.value; };

  $("throwBtn").onclick = () => {
    if (G.thrower === "B") throwStone("B", G.aim.angle / 10, G.aim.power, G.aim.spin);
  };
  const sweepOn = (e) => {
    e.preventDefault();
    G.sweeping = true;
    $("sweepBtn").textContent = "🧹 SWEEPING!";
  };
  const sweepOff = () => {
    G.sweeping = false;
    $("sweepBtn").textContent = "🧹 Sweep! hold / S";
  };
  $("sweepBtn").addEventListener("pointerdown", sweepOn);
  addEventListener("pointerup", sweepOff);
  $("fastBtn").onclick = () => {
    G.fast = !G.fast;
    $("fastBtn").textContent = G.fast ? "⏩ Fast-forward ON" : "⏩ Fast-forward";
  };
  $("newBtn").onclick = () => {
    if (G.mode === "challenge") G.challengeIdx++;
    newMatch();
  };
  $("codexBtn").onclick = () => { G.codexOpen = !G.codexOpen; };

  $("rinkSel").onchange = (e) => {
    G.rink = sortedRinks()[+e.target.value];
    G.aim = defaultAimFor(G.rink);
    syncAim();
    G.predictedImpact = null;
    log("Rink: " + G.rink.name + " (friction " + G.rink.friction +
      ", curl " + G.rink.curl + ")");
    updateHUD();
  };
  $("skipSel").onchange = (e) => {
    G.skip = sortedSkips()[+e.target.value];
    log("Opponent: " + G.skip.name + " — " + G.skip.blurb);
    updateHUD();
  };
  $("modeSel").onchange = () => newMatch();

  // Drag on the ice to aim: direction + distance = weight.
  let dragging = false;
  const canvasPos = (e) => {
    const r = cv.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) * 1280) / r.width,
      y: ((e.clientY - r.top) * 480) / r.height,
    };
  };
  const dragAim = (p) => {
    if (G.moving || G.thrower !== "B" || G.tutorial) return;
    const dx = p.x - HACK.x;
    const dy = p.y - HACK.y;
    G.aim.angle = Math.max(-140, Math.min(140,
      (Math.atan2(dy, Math.max(40, dx)) * 180) / Math.PI * 10));
    G.aim.power = Math.max(60, Math.min(420, Math.hypot(dx, dy) * 0.42));
    syncAim();
  };
  cv.addEventListener("pointerdown", (e) => { dragging = true; dragAim(canvasPos(e)); });
  cv.addEventListener("pointermove", (e) => { if (dragging) dragAim(canvasPos(e)); });
  addEventListener("pointerup", () => { dragging = false; });

  addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") G.aim.angle = Math.max(-140, G.aim.angle - 4);
    else if (e.key === "ArrowRight") G.aim.angle = Math.min(140, G.aim.angle + 4);
    else if (e.key === "ArrowUp") { G.aim.power = Math.min(420, G.aim.power + 6); e.preventDefault(); }
    else if (e.key === "ArrowDown") { G.aim.power = Math.max(60, G.aim.power - 6); e.preventDefault(); }
    else if (e.key === "q" || e.key === "Q") G.aim.spin = Math.max(-100, G.aim.spin - 10);
    else if (e.key === "e" || e.key === "E") G.aim.spin = Math.min(100, G.aim.spin + 10);
    else if (e.key === " ") {
      e.preventDefault();
      if (G.thrower === "B" && !G.moving) {
        throwStone("B", G.aim.angle / 10, G.aim.power, G.aim.spin);
      }
    } else if (e.key === "s" || e.key === "S") G.sweeping = true;
    else if (e.key === "n" || e.key === "N") {
      G.muted = !G.muted;
      log(G.muted ? "Muted (N)" : "Sound on (N)");
    }
    syncAim();
  });
  addEventListener("keyup", (e) => {
    if (e.key === "s" || e.key === "S") sweepOff();
  });
}
