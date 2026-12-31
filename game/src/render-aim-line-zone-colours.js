// Aim preview: dotted line coloured by the predicted impact zone, plus the
// side-panel threshold band marker/text on the same 88/170 scale as the
// canvas gauge. During the tutorial the aim is preset into the green zone.
import { G } from './registry-turncoat-data.js';
import { CONVERT_SPEED, GAUGE_MAX, GAUGE_YELLOW, STONE_R, zoneOf } from './constants-convert-threshold-88.js';
import { previewPath } from './physics-simulate-preview-ai-live.js';

export function drawAim(ctx, ui) {
  if (G.moving || G.over || G.thrower !== 'B') return;
  const p = previewPath(G.stones, G.thrower, G.aim);
  const hit = p.firstHit;
  const zone = zoneOf(hit ? hit.impact : null);
  ctx.strokeStyle = zone === 'convert' ? '#1fae54'
    : zone === 'near' ? '#e8c832'
    : zone === 'clear' ? '#d63a2f' : '#2f7fd0';
  ctx.lineWidth = 4;
  ctx.setLineDash([10, 7]);
  ctx.beginPath();
  p.path.forEach((pt, i) => (i ? ctx.lineTo(pt[0], pt[1]) : ctx.moveTo(pt[0], pt[1])));
  ctx.stroke();
  ctx.setLineDash([]);
  const end = p.path[p.path.length - 1];
  if (end) {
    ctx.beginPath();
    ctx.arc(end[0], end[1], STONE_R, 0, 7);
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  G.predictedImpact = hit ? hit.impact : null;
  if (ui && ui.bandMark && ui.bandText) {
    const pct = hit ? Math.min(100, hit.impact / GAUGE_MAX * 100) : 0;
    ui.bandMark.style.left = 'calc(' + pct + '% - 2px)';
    ui.bandText.innerHTML = !hit
      ? 'Predicted: clean draw, no contact'
      : hit.impact < CONVERT_SPEED
        ? '🟢 Impact ' + Math.round(hit.impact) + ' px/s — CONVERT zone (&lt;' + CONVERT_SPEED + '): their stone turns BLUE'
        : hit.impact < GAUGE_YELLOW
          ? '🟡 Impact ' + Math.round(hit.impact) + ' px/s — NEAR MISS: a touch softer converts'
          : '🔴 Impact ' + Math.round(hit.impact) + ' px/s — CLEAR zone (≥' + CONVERT_SPEED + '): stone gets knocked away';
    ui.bandText.style.color = zone === 'convert' ? '#4be38a'
      : zone === 'near' ? '#ffe066'
      : zone === 'clear' ? '#ff8a80' : '#bfe0ff';
  }
}
