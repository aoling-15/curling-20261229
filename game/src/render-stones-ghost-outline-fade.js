// Stones with team caps. A converted stone keeps a dashed ghost outline in
// its old colour plus a "was RED · impact N" label, so before-and-after reads
// in one frame; the label fades after a few seconds so it never parks over
// the house, while the ghost outline stays as the score's memory.
import { STONE_R } from './constants-convert-threshold-78.js';

export function drawStone(ctx, s) {
  ctx.save();
  ctx.translate(s.x, s.y);
  ctx.beginPath(); ctx.arc(3, 4, STONE_R, 0, 7);
  ctx.fillStyle = 'rgba(20,50,90,.25)'; ctx.fill();
  ctx.beginPath(); ctx.arc(0, 0, STONE_R, 0, 7);
  const grad = ctx.createRadialGradient(-5, -6, 3, 0, 0, STONE_R);
  grad.addColorStop(0, '#f4f8fb');
  grad.addColorStop(1, '#9fb4c4');
  ctx.fillStyle = grad; ctx.fill();
  ctx.strokeStyle = '#5a7186'; ctx.lineWidth = 2; ctx.stroke();
  const col = s.team === 'B' ? '#1c7fe0' : '#e0342b';
  ctx.beginPath();
  if (s.flip > 0) ctx.arc(0, 0, 10, -Math.PI / 2, -Math.PI / 2 + Math.PI * (2 - s.flip));
  else ctx.arc(0, 0, 10, 0, 7);
  ctx.fillStyle = col; ctx.fill();
  ctx.fillStyle = '#fff'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText(s.team === 'B' ? 'YOU' : 'RIV', 0, 4);
  ctx.textAlign = 'left';
  ctx.restore();

  if (s.wasTeam && s.wasTeam !== s.team) {
    ctx.save();
    ctx.translate(s.x, s.y);
    ctx.beginPath(); ctx.arc(0, 0, STONE_R + 5, 0, 7);
    ctx.strokeStyle = s.wasTeam === 'R' ? '#e0342b' : '#1c7fe0';
    ctx.lineWidth = 3; ctx.setLineDash([6, 4]); ctx.stroke();
    ctx.setLineDash([]);
    const age = s.convertAt ? performance.now() - s.convertAt : 0;
    const labelAlpha = age < 4000 ? 1 : Math.max(0, 1 - (age - 4000) / 3000);
    if (labelAlpha > 0) {
      ctx.globalAlpha = labelAlpha;
      ctx.fillStyle = s.wasTeam === 'R' ? '#c1271f' : '#1463ad';
      ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
      ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 4;
      const gl = 'was ' + (s.wasTeam === 'R' ? 'RED' : 'BLUE') + ' · impact ' + s.convertImpact;
      ctx.strokeText(gl, 0, -STONE_R - 14);
      ctx.fillText(gl, 0, -STONE_R - 14);
      ctx.globalAlpha = 1; ctx.textAlign = 'left';
    }
    ctx.restore();
  }

  if (s.opening && !s.wasTeam) {
    ctx.fillStyle = '#c1271f'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
    ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 4;
    const label = 'opening stone — convert me soft!';
    ctx.strokeText(label, s.x, s.y - STONE_R - 14);
    ctx.fillText(label, s.x, s.y - STONE_R - 14);
    ctx.textAlign = 'left';
  }
}
