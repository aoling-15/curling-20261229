// Input: sliders, drag-on-ice aiming, keys, sweep hold, and the folded
// secondary menu (rinks / skips / modes / codex). During the teaching
// throw the sliders and drag are locked — the preset soft touch stands.
import { G, sortedRinks, sortedSkips } from './registry-turncoat-data.js';
import { HACK, defaultAim } from './constants-convert-threshold-88.js';
import { throwStone, newMatch, log } from './game-flow-ends-hammer-opening-stone.js';

export function wireInput(ui) {
  const syncAim = () => {
    ui.angle.value = G.aim.angle;
    ui.power.value = G.aim.power;
    ui.spin.value = G.aim.spin;
  };
  ui.syncAim = syncAim;
  const notify = () => { if (G.onTurnChange) G.onTurnChange(); };

  ui.angle.oninput = (e) => { if (!G.tutorial) G.aim.angle = +e.target.value; };
  ui.power.oninput = (e) => { if (!G.tutorial) G.aim.power = +e.target.value; };
  ui.spin.oninput = (e) => { if (!G.tutorial) G.aim.spin = +e.target.value; };
  ui.throwBtn.onclick = () => {
    if (G.thrower === 'B') throwStone('B', G.aim.angle / 10, G.aim.power, G.aim.spin);
  };
  const sweepOn = (e) => {
    e.preventDefault();
    G.sweeping = true;
    ui.sweepBtn.textContent = '🧹 SWEEPING!';
  };
  const sweepOff = () => {
    G.sweeping = false;
    ui.sweepBtn.textContent = '🧹 Sweep! hold / S';
  };
  ui.sweepBtn.addEventListener('pointerdown', sweepOn);
  addEventListener('pointerup', sweepOff);
  ui.fastBtn.onclick = () => {
    G.fast = !G.fast;
    ui.fastBtn.textContent = G.fast ? '⏩ Fast-forward ON' : '⏩ Fast-forward';
  };
  ui.newBtn.onclick = () => {
    if (G.modeKind === 'challenge') G.challengeIdx++;
    newMatch(ui.modeSel.value, ui.rinkSel, ui.skipSel);
    syncAim();
  };
  ui.codexBtn.onclick = () => { G.codexOpen = !G.codexOpen; };
  ui.rinkSel.onchange = (e) => {
    G.rink = sortedRinks()[+e.target.value];
    G.aim = defaultAim(G.rink);
    syncAim();
    G.predictedImpact = null;
    log('Rink: ' + G.rink.name + ' (friction ' + G.rink.friction + ', curl ' + G.rink.curl + ')');
    notify();
  };
  ui.skipSel.onchange = (e) => {
    G.skip = sortedSkips()[+e.target.value];
    log('Opponent: ' + G.skip.name + ' — ' + G.skip.blurb);
    notify();
  };
  ui.modeSel.onchange = () => {
    newMatch(ui.modeSel.value, ui.rinkSel, ui.skipSel);
    syncAim();
  };

  let dragging = false;
  const canvasPos = (e) => {
    const r = ui.cv.getBoundingClientRect();
    return {
      x: (e.clientX - r.left) * 1280 / r.width,
      y: (e.clientY - r.top) * 480 / r.height,
    };
  };
  const dragAim = (p) => {
    if (G.moving || G.thrower !== 'B' || G.tutorial) return;
    const dx = p.x - HACK.x;
    const dy = p.y - HACK.y;
    G.aim.angle = Math.max(-140, Math.min(140, Math.atan2(dy, Math.max(40, dx)) * 180 / Math.PI * 10));
    G.aim.power = Math.max(60, Math.min(420, Math.hypot(dx, dy) * 0.42));
    syncAim();
  };
  ui.cv.addEventListener('pointerdown', (e) => { dragging = true; dragAim(canvasPos(e)); });
  ui.cv.addEventListener('pointermove', (e) => { if (dragging) dragAim(canvasPos(e)); });
  addEventListener('pointerup', () => { dragging = false; });

  addEventListener('keydown', (e) => {
    const aimKey = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'q', 'Q', 'e', 'E'].includes(e.key);
    if (aimKey && G.tutorial) return; // teaching throw aim is locked
    if (e.key === 'ArrowLeft') G.aim.angle = Math.max(-140, G.aim.angle - 4);
    else if (e.key === 'ArrowRight') G.aim.angle = Math.min(140, G.aim.angle + 4);
    else if (e.key === 'ArrowUp') { G.aim.power = Math.min(420, G.aim.power + 6); e.preventDefault(); }
    else if (e.key === 'ArrowDown') { G.aim.power = Math.max(60, G.aim.power - 6); e.preventDefault(); }
    else if (e.key === 'q' || e.key === 'Q') G.aim.spin = Math.max(-100, G.aim.spin - 10);
    else if (e.key === 'e' || e.key === 'E') G.aim.spin = Math.min(100, G.aim.spin + 10);
    else if (e.key === ' ') {
      e.preventDefault();
      if (G.thrower === 'B' && !G.moving) throwStone('B', G.aim.angle / 10, G.aim.power, G.aim.spin);
    } else if (e.key === 's' || e.key === 'S') G.sweeping = true;
    else if (e.key === 'n' || e.key === 'N') {
      G.muted = !G.muted;
      log(G.muted ? 'Muted (N)' : 'Sound on (N)');
    }
    syncAim();
  });
  addEventListener('keyup', (e) => { if (e.key === 's' || e.key === 'S') sweepOff(); });
  return syncAim;
}
