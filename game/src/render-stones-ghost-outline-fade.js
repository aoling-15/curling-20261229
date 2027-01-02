// Stones with team caps. A converted stone keeps a dashed ghost outline of
// its old colour; its label rides on a dark pill lifted 44px clear of the
// stone on a leader line, so it never sits on a neighbour or washes out on
// the ice (v3 label fix), then fades after a few seconds.
import { STONE_R } from "./constants-convert-threshold-88.js";
import { roundRect } from "./render-sheet-house-hog-line.js";

export function drawStone(ctx, s) {
  ctx.save();
  ctx.translate(s.x, s.y);
  ctx.beginPath();
  ctx.arc(3, 4, STONE_R, 0, 7);
  ctx.fillStyle = "rgba(20,50,90,.25)";
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, STONE_R, 0, 7);
  const grad = ctx.createRadialGradient(-5, -6, 3, 0, 0, STONE_R);
  grad.addColorStop(0, "#f4f8fb");
  grad.addColorStop(1, "#9fb4c4");
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = "#5a7186";
  ctx.lineWidth = 2;
  ctx.stroke();
  // team cap, with half-flip animation right after a convert
  const col = s.team === "B" ? "#1c7fe0" : "#e0342b";
  ctx.beginPath();
  if (s.flip > 0) ctx.arc(0, 0, 10, -Math.PI / 2, -Math.PI / 2 + Math.PI * (2 - s.flip));
  else ctx.arc(0, 0, 10, 0, 7);
  ctx.fillStyle = col;
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.font = "bold 11px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(s.team === "B" ? "YOU" : "RIV", 0, 4);
  ctx.textAlign = "left";
  ctx.restore();

  if (s.wasTeam && s.wasTeam !== s.team) {
    ctx.save();
    ctx.translate(s.x, s.y);
    ctx.beginPath();
    ctx.arc(0, 0, STONE_R + 5, 0, 7);
    ctx.strokeStyle = s.wasTeam === "R" ? "#e0342b" : "#1c7fe0";
    ctx.lineWidth = 3;
    ctx.setLineDash([6, 4]);
    ctx.stroke();
    ctx.setLineDash([]);
    const age = s.convertAt ? performance.now() - s.convertAt : 0;
    const labelAlpha = age < 4000 ? 1 : Math.max(0, 1 - (age - 4000) / 3000);
    ctx.globalAlpha = labelAlpha;
    ctx.font = "bold 13px sans-serif";
    ctx.textAlign = "center";
    const gl = "was " + (s.wasTeam === "R" ? "RED" : "BLUE") +
      " · impact " + s.convertImpact;
    const tw = ctx.measureText(gl).width;
    const above = s.y > 94;
    const ly = above ? -STONE_R - 44 : STONE_R + 56;
    ctx.strokeStyle = s.wasTeam === "R" ? "#c1271f" : "#1463ad";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, above ? -STONE_R - 7 : STONE_R + 7);
    ctx.lineTo(0, above ? ly + 9 : ly - 19);
    ctx.stroke();
    ctx.fillStyle = "rgba(8,28,48,.94)";
    roundRect(ctx, -tw / 2 - 10, ly - 17, tw + 20, 25, 12);
    ctx.fill();
    ctx.strokeStyle = s.wasTeam === "R" ? "#ff7a70" : "#6db9ff";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.fillText(gl, 0, ly);
    ctx.globalAlpha = 1;
    ctx.textAlign = "left";
    ctx.restore();
  }

  if (s.opening && !s.wasTeam) {
    ctx.fillStyle = "#c1271f";
    ctx.font = "bold 13px sans-serif";
    ctx.textAlign = "center";
    ctx.strokeStyle = "rgba(255,255,255,.9)";
    ctx.lineWidth = 4;
    const label = "opening stone — convert me soft!";
    ctx.strokeText(label, s.x, s.y - STONE_R - 14);
    ctx.fillText(label, s.x, s.y - STONE_R - 14);
    ctx.textAlign = "left";
  }
}
