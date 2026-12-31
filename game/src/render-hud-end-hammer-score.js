// In-canvas HUD: end/score/hammer, rink vs skip, the counting score with a
// SCORE FLIPS pulse after a convert, the big CONVERTED banner whose
// direction follows who actually stole the stone (RED → BLUE or
// BLUE → RED), and the opening teaching banner.
import { G } from './registry-turncoat-data.js';
import { endScore } from './scoring-house-counting-stones.js';
import { roundRect } from './render-sheet-house-hog-line.js';
import { drawGauge } from './render-impact-gauge-in-canvas.js';

export function drawHUD(ctx) {
  ctx.fillStyle = 'rgba(8,28,48,.9)';
  roundRect(ctx, 12, 10, 520, 44, 9);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 21px sans-serif';
  ctx.fillText('END ' + G.endNum + '/' + G.totalEnds + '   🔵 ' + G.scoreB + ' — ' + G.scoreR +
    ' 🔴   HAMMER: ' + (G.hammer === 'B' ? 'YOU' : 'RIVAL'), 26, 40);
  ctx.fillStyle = 'rgba(8,28,48,.9)';
  roundRect(ctx, 880, 10, 388, 44, 9);
  ctx.fill();
  ctx.font = 'bold 17px sans-serif';
  ctx.fillStyle = '#8fd0ff';
  ctx.fillText(G.rink.name + ' · vs ' + G.skip.name, 896, 39);
  const sc = endScore(G.stones);
  if (sc.team) {
    ctx.fillStyle = 'rgba(8,28,48,.9)';
    roundRect(ctx, 880, 424, 388, 44, 9);
    ctx.fill();
    const pulse = G.lastConvert && performance.now() - G.lastConvert.t < 2500;
    ctx.fillStyle = pulse ? '#ffe066' : sc.team === 'B' ? '#57b6ff' : '#ff8a80';
    ctx.font = 'bold ' + (pulse ? 23 : 19) + 'px sans-serif';
    ctx.fillText((pulse ? '⚡ SCORE FLIPS: ' : 'Counting now: ') +
      (sc.team === 'B' ? 'YOU' : 'RIVAL') + ' +' + sc.points, 896, 453);
  }
  if (G.lastConvert && performance.now() - G.lastConvert.t < 4000) {
    const age = performance.now() - G.lastConvert.t;
    ctx.globalAlpha = age < 3000 ? 1 : Math.max(0, 1 - (age - 3000) / 1000);
    ctx.fillStyle = G.lastConvert.team === 'B' ? '#0e7a3d' : '#a1261f';
    roundRect(ctx, 290, 60, 700, 62, 10);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 27px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('⚡ CONVERTED! ' +
      (G.lastConvert.team === 'B' ? 'RED → BLUE' : 'BLUE → RED') +
      " — IT'S " + (G.lastConvert.team === 'B' ? 'YOURS' : 'THEIRS') + ' NOW', 640, 100);
    ctx.globalAlpha = 1;
    ctx.textAlign = 'left';
  }
  if (G.tutorial && !G.moving && G.thrower === 'B') {
    ctx.fillStyle = '#0e7a3d';
    roundRect(ctx, 240, 64, 800, 84, 12);
    ctx.fill();
    ctx.strokeStyle = '#4be38a';
    ctx.lineWidth = 4;
    roundRect(ctx, 240, 64, 800, 84, 12);
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.font = 'bold 38px sans-serif';
    ctx.fillText('SOFT TOUCH = CONVERT!', 640, 106);
    ctx.font = 'bold 21px sans-serif';
    ctx.fillText('Press SPACE — touch the RED stone soft and it turns BLUE', 640, 136);
    ctx.textAlign = 'left';
  }
  drawGauge(ctx);
}
