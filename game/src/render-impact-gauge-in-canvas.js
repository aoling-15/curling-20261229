// Impact gauge INSIDE the canvas so screenshots keep the convert/clear
// distinction. Scale GAUGE_MAX=170: green 0-88, yellow 88-105, red above.
// While the rival throws, the player's stale prediction never lingers.
import { G } from "./registry-turncoat-data.js";
import {
  CONVERT_SPEED, GAUGE_MAX, GAUGE_YELLOW,
} from "./constants-convert-threshold-88.js";
import { roundRect } from "./render-sheet-house-hog-line.js";

export function drawGauge(ctx) {
  const frozen = G.lastConvert && performance.now() - G.lastConvert.t < 4000;
  const rivalTurn = !frozen && (G.thrower !== "B" || G.moving);
  const impact = frozen ? G.lastConvert.impact
    : rivalTurn ? null : G.predictedImpact;
  const x = 16;
  const y = 398;
  const w = 470;
  const h = 66;
  ctx.fillStyle = "rgba(8,28,48,.92)";
  roundRect(ctx, x, y, w, h, 10);
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.font = "bold 16px sans-serif";
  ctx.fillText(
    frozen
      ? "⚡ IMPACT " + impact + " px/s — CONVERTED! (threshold " + CONVERT_SPEED + ")"
      : rivalTurn
        ? "IMPACT GAUGE — rival throwing, resets on your turn"
        : impact === null || impact === undefined
          ? "IMPACT GAUGE — clean draw, no contact predicted"
          : "IMPACT " + Math.round(impact) + " px/s — " +
            (impact < CONVERT_SPEED ? "🟢 CONVERT zone"
              : impact < GAUGE_YELLOW ? "🟡 NEAR MISS — softer converts"
              : "🔴 CLEAR zone") + " (threshold " + CONVERT_SPEED + ")",
    x + 14, y + 24,
  );
  const bx = x + 14;
  const bw = w - 28;
  const by = y + 36;
  const bh = 14;
  const gx = bx + (bw * CONVERT_SPEED) / GAUGE_MAX;
  const yx = bx + (bw * GAUGE_YELLOW) / GAUGE_MAX;
  ctx.fillStyle = "#1fae54";
  ctx.fillRect(bx, by, gx - bx, bh);
  ctx.fillStyle = "#e8c832";
  ctx.fillRect(gx, by, yx - gx, bh);
  ctx.fillStyle = "#d63a2f";
  ctx.fillRect(yx, by, bx + bw - yx, bh);
  ctx.fillStyle = "#fff";
  ctx.font = "bold 11px sans-serif";
  ctx.fillText("0", bx, by + bh + 12);
  ctx.fillText(String(CONVERT_SPEED), gx - 8, by + bh + 12);
  ctx.fillText(String(GAUGE_MAX), bx + bw - 24, by + bh + 12);
  if (impact !== null && impact !== undefined) {
    const mx = bx + bw * Math.min(1, impact / GAUGE_MAX);
    ctx.fillStyle = "#fff";
    ctx.fillRect(mx - 2, by - 5, 5, bh + 10);
    ctx.strokeStyle = "#000";
    ctx.lineWidth = 1;
    ctx.strokeRect(mx - 2, by - 5, 5, bh + 10);
  }
}
