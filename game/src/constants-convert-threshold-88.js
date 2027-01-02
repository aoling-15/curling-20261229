// TURNCOAT SHEET — the one rule and the numbers every module shares.
// Touch an opponent stone below CONVERT_SPEED and it turns your colour where
// it stands; at or above it, ordinary takeout physics clears it away.
export const CONVERT_SPEED = 88; // px/s impact threshold: below = turncoat
export const GAUGE_MAX = 170; // impact gauge scale (side band + canvas gauge)
export const GAUGE_YELLOW = 105; // 88..105 = near miss, above = clear zone
export const STONE_R = 15;
export const HOUSE = { x: 1055, y: 240, r: 118 };
export const HACK = { x: 120, y: 240 };
export const SHEET_W = 1280;
export const SHEET_H = 480;

// Default weight scales with sheet friction so the opening feather-convert
// lands in the green zone on every rink (slow ice needs more weight to arrive
// soft): power = sqrt(targetImpact^2 + 2*friction*distance). Measured across
// all 12 rinks: impact 55-67 px/s, always below the 88 convert threshold.
export function defaultAimFor(rink) {
  const friction = rink ? rink.friction : 24;
  return {
    angle: -30, // tenths of a degree
    power: Math.round(Math.sqrt(53 * 53 + 2 * friction * 845)),
    spin: 35,
  };
}
