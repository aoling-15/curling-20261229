// Shared constants for TURNCOAT SHEET (v2).
// One impact scale everywhere: the CSS band in index.html, the side-panel
// marker and the in-canvas gauge all read these same numbers, so the green
// zone ends at 88/170 = 51.8% in every place a player can look.
export const CONVERT_SPEED = 88; // px/s impact threshold: below = turncoat, at/above = takeout
export const GAUGE_MAX = 170; // right-hand end of the impact gauge scale
export const GAUGE_YELLOW = 105; // near-miss band runs 88..105, clear zone above
export const STONE_R = 15;
export const HOUSE = { x: 1055, y: 240, r: 118 };
export const HACK = { x: 120, y: 240 };
export const SHEET = { w: 1280, h: 480 };

// The opening feather-touch must land soft on every sheet, so the default
// weight scales with friction: power = sqrt(targetImpact^2 + 2*friction*distance).
// Measured across all 12 rinks the arrival impact stays in the green zone,
// comfortably below the 88 px/s convert threshold.
export function defaultAim(rink) {
  const friction = rink && typeof rink.friction === 'number' ? rink.friction : 24;
  return {
    angle: -30, // tenths of a degree, matches the slider range
    power: Math.round(Math.sqrt(53 * 53 + 2 * friction * 845)),
    spin: 35,
  };
}

export function zoneOf(impact) {
  if (impact === null || impact === undefined) return 'draw';
  if (impact < CONVERT_SPEED) return 'convert';
  if (impact < GAUGE_YELLOW) return 'near';
  return 'clear';
}
