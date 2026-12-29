// The sheet from above, as the bounty asks: house rings, hog line, tee line,
// hack, brush (sweep) trails and stone trails. Ice tint comes from the rink
// module so each of the 12 sheets looks like its own place.
import { G } from './registry-turncoat-data.js';
import { HOUSE, HACK } from './constants-convert-threshold-78.js';

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function drawSheet(ctx) {
  const g = ctx.createLinearGradient(0, 0, 1280, 0);
  g.addColorStop(0, G.rink.sheetTint || '#e8f4fd');
  g.addColorStop(0.6, '#d7ecfb');
  g.addColorStop(1, '#cfe9fa');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 480);
  ctx.strokeStyle = 'rgba(90,150,200,.25)';
  ctx.lineWidth = 1;
  for (let x = 60; x < 1280; x += 60) {
    ctx.beginPath(); ctx.moveTo(x, 18); ctx.lineTo(x, 462); ctx.stroke();
  }
  ctx.strokeStyle = G.rink.lineTint || '#7fb2dd';
  ctx.lineWidth = 3;
  ctx.strokeRect(36, 26, 1210, 428);
  ctx.strokeStyle = '#d63a2f'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(760, 26); ctx.lineTo(760, 454); ctx.stroke();
  ctx.fillStyle = '#d63a2f'; ctx.font = 'bold 15px sans-serif';
  ctx.fillText('HOG LINE', 700, 46);
  ctx.strokeStyle = 'rgba(40,90,150,.6)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(36, 240); ctx.lineTo(1246, 240); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(HOUSE.x, 26); ctx.lineTo(HOUSE.x, 454); ctx.stroke();
  ctx.fillStyle = '#285a96';
  ctx.fillText('TEE', HOUSE.x + 8, 46);
  const rings = [[118, '#2f7fd0'], [84, '#ffffff'], [50, '#d63a2f'], [22, '#ffffff']];
  for (const [r, c] of rings) {
    ctx.beginPath(); ctx.arc(HOUSE.x, HOUSE.y, r, 0, 7);
    ctx.fillStyle = c; ctx.fill();
    ctx.strokeStyle = 'rgba(30,70,120,.35)'; ctx.stroke();
  }
  ctx.beginPath(); ctx.arc(HOUSE.x, HOUSE.y, 7, 0, 7);
  ctx.fillStyle = '#123'; ctx.fill();
  ctx.fillStyle = '#123c63'; ctx.font = 'bold 16px sans-serif';
  ctx.fillText('HOUSE', HOUSE.x - 34, HOUSE.y - HOUSE.r - 10);
  ctx.fillStyle = '#123c63';
  ctx.fillRect(HACK.x - 16, HACK.y - 26, 10, 52);
  ctx.font = 'bold 14px sans-serif';
  ctx.fillText('HACK', HACK.x - 24, HACK.y + 48);
  // Brush trails: orange sweep marks left where the broom worked the ice.
  ctx.strokeStyle = 'rgba(255,170,40,.4)';
  ctx.lineWidth = 7; ctx.lineCap = 'round';
  for (const m of G.sweepMarks) {
    ctx.beginPath(); ctx.moveTo(m[0] - 16, m[1]); ctx.lineTo(m[0] + 16, m[1]); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(70,130,190,.35)';
  ctx.lineWidth = 3;
  for (const t of G.trails) {
    if (t.length < 2) continue;
    ctx.beginPath(); ctx.moveTo(t[0][0], t[0][1]);
    for (const p of t) ctx.lineTo(p[0], p[1]);
    ctx.stroke();
  }
}
