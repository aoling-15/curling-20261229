// Codex screen: the full content tables, sampled live from the registry so
// every advertised number can be checked against the data — 12 rinks with
// distinct friction/curl, 12 skips with distinct personalities, plus the
// convert tactics and a rotating tip.
import {
  countsText, sortedRinks, sortedSkips, sortedTactics, sortedTips,
} from './registry-turncoat-data.js';
import { CONVERT_SPEED } from './constants-convert-threshold-78.js';

export function drawCodex(ctx) {
  ctx.fillStyle = 'rgba(6,22,40,.96)';
  ctx.fillRect(0, 0, 1280, 480);
  ctx.fillStyle = '#fff'; ctx.font = 'bold 30px sans-serif';
  ctx.fillText('CODEX — every number is real, sampled live from the data tables', 40, 52);
  ctx.font = '17px sans-serif'; ctx.fillStyle = '#8fd0ff';
  ctx.fillText(countsText(), 40, 84);
  ctx.fillStyle = '#fff'; ctx.font = 'bold 20px sans-serif';
  ctx.fillText('12 RINKS (friction / curl differ)', 40, 124);
  ctx.font = '15px sans-serif';
  sortedRinks().forEach((r, i) => {
    const x = 40 + (i % 3) * 410, y = 152 + Math.floor(i / 3) * 30;
    ctx.fillStyle = '#cfe8ff';
    ctx.fillText('• ' + r.name + ' — fric ' + r.friction + ' curl ' + r.curl, x, y);
  });
  ctx.fillStyle = '#fff'; ctx.font = 'bold 20px sans-serif';
  ctx.fillText('12 RIVAL SKIPS (skill / aggression / convert-love differ)', 40, 296);
  ctx.font = '15px sans-serif';
  sortedSkips().forEach((s, i) => {
    const x = 40 + (i % 3) * 410, y = 324 + Math.floor(i / 3) * 30;
    ctx.fillStyle = '#ffd9d4';
    ctx.fillText('• ' + s.name + ' — ' + s.blurb, x, y);
  });
  const tactics = sortedTactics();
  const tips = sortedTips();
  ctx.fillStyle = '#8fd0ff'; ctx.font = '16px sans-serif';
  ctx.fillText('Convert rule: impact below ' + CONVERT_SPEED +
    ' px/s flips the stone\'s team where it stands; at or above, takeout physics.', 40, 448);
  ctx.fillText(tactics.length + ' tactics in the codex. Tip: ' +
    (tips.length ? tips[0].title : '') + '. Click Codex again to close.', 40, 470);
}
