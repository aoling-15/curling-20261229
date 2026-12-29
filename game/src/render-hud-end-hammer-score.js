// On-canvas HUD the bounty requires in screenshots: end, hammer and score,
// plus who is counting right now and the convert banner (fading out over its
// last second so it never parks over the house).
import { G } from './registry-turncoat-data.js';
import { endScore } from './scoring-house-counting-stones.js';
import { roundRect } from './render-sheet-house-hog-line.js';
import { drawGauge } from './render-impact-gauge-in-canvas.js';

export function drawHUD(ctx) {
  ctx.fillStyle = 'rgba(8,28,48,.9)';
  roundRect(ctx, 12, 10, 520, 44, 9); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.font = 'bold 21px sans-serif';
  ctx.fillText('END ' + G.endNum + '/' + G.totalEnds + '   🔵 ' + G.scoreB + ' — ' +
    G.scoreR + ' 🔴   HAMMER: ' + (G.hammer === 'B' ? 'YOU' : 'RIVAL'), 26, 40);
  ctx.fillStyle = 'rgba(8,28,48,.9)';
  roundRect(ctx, 880, 10, 388, 44, 9); ctx.fill();
  ctx.font = 'bold 17px sans-serif'; ctx.fillStyle = '#8fd0ff';
  ctx.fillText(G.rink.name + ' · vs ' + G.skip.name, 896, 39);
  const sc = endScore(G.stones);
  if (sc.team) {
    ctx.fillStyle = 'rgba(8,28,48,.9)';
    roundRect(ctx, 880, 424, 388, 44, 9); ctx.fill();
    ctx.fillStyle = sc.team === 'B' ? '#57b6ff' : '#ff8a80';
    ctx.font = 'bold 19px sans-serif';
    ctx.fillText('Counting now: ' + (sc.team === 'B' ? 'YOU' : 'RIVAL') + ' +' + sc.points, 896, 453);
  }
  if (G.lastConvert && performance.now() - G.lastConvert.t < 4000) {
    const age = performance.now() - G.lastConvert.t;
    ctx.globalAlpha = age < 3000 ? 1 : Math.max(0, 1 - (age - 3000) / 1000);
    ctx.fillStyle = G.lastConvert.team === 'B' ? '#0e7a3d' : '#a1261f';
    roundRect(ctx, 330, 64, 620, 50, 10); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = 'bold 23px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('⚡ IMPACT ' + G.lastConvert.impact + ' — CONVERTED! IT\'S ' +
      (G.lastConvert.team === 'B' ? 'YOURS' : 'THEIRS') + ' NOW', 640, 98);
    ctx.globalAlpha = 1; ctx.textAlign = 'left';
  }
  drawGauge(ctx);
}
