// Input: drag on the ice to aim (direction + distance = weight), sliders,
// arrow keys for line/weight, Q/E curl, Space throw, S or hold-button sweep,
// N mute. No auto-scroll anywhere — the page stays where the player left it.
import { G } from './registry-turncoat-data.js';
import { HACK, defaultAim } from './constants-convert-threshold-78.js';
import { throwStone, log } from './game-flow-ends-hammer-opening-stone.js';

export function wireInput(ui) {
  const syncAim = () => {
    ui.angle.value = G.aim.angle;
    ui.power.value = G.aim.power;
    ui.spin.value = G.aim.spin;
  };
  ui.angle.oninput = e => { G.aim.angle = +e.target.value; };
  ui.power.oninput = e => { G.aim.power = +e.target.value; };
  ui.spin.oninput = e => { G.aim.spin = +e.target.value; };
  ui.throwBtn.onclick = () => {
    if (G.thrower === 'B') throwStone('B', G.aim.angle / 10, G.aim.power, G.aim.spin);
  };
  const sweepOn = e => {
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
  ui.codexBtn.onclick = () => { G.codexOpen = !G.codexOpen; };

  let dragging = false;
  const canvasPos = e => {
    const r = ui.cv.getBoundingClientRect();
    return { x: (e.clientX - r.left) * 1280 / r.width, y: (e.clientY - r.top) * 480 / r.height };
  };
  const dragAim = p => {
    if (G.moving || G.thrower !== 'B') return;
    const dx = p.x - HACK.x, dy = p.y - HACK.y;
    G.aim.angle = Math.max(-140, Math.min(140, Math.atan2(dy, Math.max(40, dx)) * 180 / Math.PI * 10));
    G.aim.power = Math.max(60, Math.min(420, Math.hypot(dx, dy) * 0.42));
    syncAim();
  };
  ui.cv.addEventListener('pointerdown', e => { dragging = true; dragAim(canvasPos(e)); });
  ui.cv.addEventListener('pointermove', e => { if (dragging) dragAim(canvasPos(e)); });
  addEventListener('pointerup', () => { dragging = false; });

  addEventListener('keydown', e => {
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
  addEventListener('keyup', e => { if (e.key === 's' || e.key === 'S') sweepOff(); });

  return { syncAim, resetAimForRink: () => { G.aim = defaultAim(G.rink); syncAim(); } };
}
