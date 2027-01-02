// Canvas HUD: end/hammer/scoreboard, counting box, convert banner and the
// teaching banner. v3 makes the convert moment land bigger — the counting
// box bounces and swells with a gold edge, the main scoreboard flashes
// gold, and the banner pops in — while naming the direction it flipped.
import { G } from "./registry-turncoat-data.js";
import { endScore } from "./scoring-house-counting-stones.js";
import { roundRect } from "./render-sheet-house-hog-line.js";
import { drawGauge } from "./render-impact-gauge-in-canvas.js";

export function drawHUD(ctx) {
  ctx.fillStyle = "rgba(8,28,48,.9)";
  roundRect(ctx, 12, 10, 520, 44, 9);
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.font = "bold 21px sans-serif";
  ctx.fillText(
    "END " + G.endNum + "/" + G.totalEnds + "   🔵 " + G.scoreB + " — " +
      G.scoreR + " 🔴   HAMMER: " + (G.hammer === "B" ? "YOU" : "RIVAL"),
    26, 40,
  );
  ctx.fillStyle = "rgba(8,28,48,.9)";
  roundRect(ctx, 880, 10, 388, 44, 9);
  ctx.fill();
  ctx.font = "bold 17px sans-serif";
  ctx.fillStyle = "#8fd0ff";
  ctx.fillText(G.rink.name + " · vs " + G.skip.name, 896, 39);

  const sc = endScore(G.stones);
  if (sc.team) {
    const cAge = G.lastConvert
      ? Math.max(0, performance.now() - G.lastConvert.t) : 99999;
    const pulse = G.lastConvert && performance.now() - G.lastConvert.t < 3000;
    const bounce = pulse ? Math.abs(Math.sin(cAge / 130)) * 14 : 0;
    const swell = pulse ? 1 + 0.16 * Math.max(0, 1 - cAge / 900) : 1;
    ctx.save();
    ctx.translate(1074, 446 - bounce);
    ctx.scale(swell, swell);
    ctx.translate(-1074, -446);
    ctx.fillStyle = pulse ? "rgba(14,90,50,.96)" : "rgba(8,28,48,.9)";
    roundRect(ctx, 880, 424, 388, 44, 9);
    ctx.fill();
    if (pulse) {
      ctx.strokeStyle = "#ffe066";
      ctx.lineWidth = 3;
      roundRect(ctx, 880, 424, 388, 44, 9);
      ctx.stroke();
    }
    ctx.fillStyle = pulse ? "#ffe066" : sc.team === "B" ? "#57b6ff" : "#ff8a80";
    ctx.font = "bold " + (pulse ? 27 : 19) + "px sans-serif";
    ctx.fillText(
      (pulse ? "⚡ SCORE FLIPS: " : "Counting now: ") +
        (sc.team === "B" ? "YOU" : "RIVAL") + " +" + sc.points,
      896, 453,
    );
    ctx.restore();
  }

  // v3: main scoreboard flashes gold on convert too
  if (G.lastConvert && performance.now() - G.lastConvert.t < 1200) {
    const age = Math.max(0, performance.now() - G.lastConvert.t);
    ctx.strokeStyle = "rgba(255,224,102," +
      Math.min(1, Math.max(0, 1 - age / 1200)) + ")";
    ctx.lineWidth = 4;
    roundRect(ctx, 12, 10, 520, 44, 9);
    ctx.stroke();
  }

  if (G.lastConvert && performance.now() - G.lastConvert.t < 4000) {
    const bAge = performance.now() - G.lastConvert.t;
    ctx.globalAlpha = bAge < 3000 ? 1 : Math.max(0, 1 - (bAge - 3000) / 1000);
    const pop = 1 + 0.1 * Math.max(0, 1 - Math.max(0, bAge) / 350);
    ctx.save();
    ctx.translate(640, 94);
    ctx.scale(pop, pop);
    ctx.translate(-640, -94);
    ctx.fillStyle = G.lastConvert.team === "B" ? "#0e7a3d" : "#a1261f";
    roundRect(ctx, 175, 56, 930, 76, 12);
    ctx.fill();
    ctx.strokeStyle = "#ffe066";
    ctx.lineWidth = 4;
    roundRect(ctx, 175, 56, 930, 76, 12);
    ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.font = "bold 33px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(
      "⚡ CONVERTED! " + (G.lastConvert.team === "B" ? "RED → BLUE" : "BLUE → RED") +
        " — IT'S " + (G.lastConvert.team === "B" ? "YOURS" : "THEIRS") + " NOW",
      640, 106,
    );
    ctx.restore();
    ctx.globalAlpha = 1;
    ctx.textAlign = "left";
  }

  if (G.tutorial && !G.moving && G.thrower === "B") {
    ctx.fillStyle = "#0e7a3d";
    roundRect(ctx, 240, 64, 800, 84, 12);
    ctx.fill();
    ctx.strokeStyle = "#4be38a";
    ctx.lineWidth = 4;
    roundRect(ctx, 240, 64, 800, 84, 12);
    ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.font = "bold 38px sans-serif";
    ctx.fillText("SOFT TOUCH = CONVERT!", 640, 106);
    ctx.font = "bold 21px sans-serif";
    ctx.fillText("Press SPACE — touch the RED stone soft and it turns BLUE", 640, 136);
    ctx.textAlign = "left";
  }

  drawGauge(ctx);
}
