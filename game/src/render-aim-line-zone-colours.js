// Aim line coloured by predicted zone, plus the side-panel threshold band.
// One scale everywhere: green 0-88 converts, yellow 88-105 near miss, red
// above clears (gauge max 170, so green ends at 51.8% of the band).
import { G } from "./registry-turncoat-data.js";
import {
  CONVERT_SPEED, GAUGE_MAX, GAUGE_YELLOW, STONE_R,
} from "./constants-convert-threshold-88.js";
import { previewAim } from "./physics-simulate-preview-ai-live.js";

const $ = (id) => document.getElementById(id);

export function drawAim(ctx) {
  if (G.moving || G.over || G.thrower !== "B") return;
  const p = previewAim(G.stones, G.thrower, G.aim, G.rink);
  const hit = p.firstHit;
  const zone = !hit ? "draw"
    : hit.impact < CONVERT_SPEED ? "convert"
    : hit.impact < GAUGE_YELLOW ? "near" : "clear";
  ctx.strokeStyle = zone === "convert" ? "#1fae54"
    : zone === "near" ? "#e8c832"
    : zone === "clear" ? "#d63a2f" : "#2f7fd0";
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
  const pct = hit ? Math.min(100, (hit.impact / GAUGE_MAX) * 100) : 0;
  $("bandMark").style.left = "calc(" + pct + "% - 2px)";
  $("bandText").innerHTML = !hit
    ? "Predicted: clean draw, no contact"
    : hit.impact < CONVERT_SPEED
      ? "🟢 Impact " + Math.round(hit.impact) + " px/s — CONVERT zone (&lt;" +
        CONVERT_SPEED + "): their stone turns BLUE"
      : hit.impact < GAUGE_YELLOW
        ? "🟡 Impact " + Math.round(hit.impact) +
          " px/s — NEAR MISS: a touch softer converts"
        : "🔴 Impact " + Math.round(hit.impact) + " px/s — CLEAR zone (≥" +
          CONVERT_SPEED + "): stone gets knocked away";
  $("bandText").style.color = zone === "convert" ? "#4be38a"
    : zone === "near" ? "#ffe066"
    : zone === "clear" ? "#ff8a80" : "#bfe0ff";
}
