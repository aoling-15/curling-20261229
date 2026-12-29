// The one verb of TURNCOAT SHEET, as numbers: touch an opposing stone softer
// than CONVERT_SPEED and it changes team where it stands; hit it at or above
// and ordinary takeout physics applies. The yellow near-miss band sits just
// above the threshold so the gauge can say "a touch softer converts".
export const CONVERT_SPEED = 78; // px/s impact threshold
export const GAUGE_MAX = 170; // gauge scale shared by band, marker and canvas
export const GAUGE_YELLOW = 95; // near-miss band: 78..95
export const STONE_R = 15;
export const HOUSE = { x: 1055, y: 240, r: 118 };
export const HACK = { x: 120, y: 240 };
export const SHEET = { w: 1280, h: 480 };

// Default weight scales with sheet friction so the opening feather-convert
// lands in the green zone on every rink: power = sqrt(impact^2 + 2*f*d).
// Measured across all 12 rinks the default impact is 55-67 px/s, all green.
export function defaultAim(rink) {
  return {
    angle: -30,
    power: Math.round(Math.sqrt(53 * 53 + 2 * rink.friction * 845)),
    spin: 35,
  };
}

export function zoneOf(impact) {
  if (impact === null || impact === undefined) return 'draw';
  if (impact < CONVERT_SPEED) return 'convert';
  if (impact < GAUGE_YELLOW) return 'near';
  return 'clear';
}
