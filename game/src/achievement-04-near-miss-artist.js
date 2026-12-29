// Achievement 04 — Near-Miss Artist
// Trigger timing: checked after a convert whose impact landed in the
// near-miss window just under the threshold, when that counter reaches five.
import { registerAchievement } from './registry-turncoat-data.js';

registerAchievement({
  order: 4,
  id: 'near-miss-artist',
  name: 'Near-Miss Artist',
  desc: 'Land five converts with impacts that only just stayed under the threshold.',
  metric: 'nearMissConverts',
  threshold: 5,
});
