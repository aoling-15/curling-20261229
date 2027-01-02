// Audio: sparse high tones only, no low hum. The v3 convert celebration is
// a five-note rising chime, one size bigger than the old three-note rise.
import { G } from "./registry-turncoat-data.js";

let AC = null;

export function tone(f, d = 0.18, g = 0.05) {
  if (G.muted) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const o = AC.createOscillator();
    const gn = AC.createGain();
    o.frequency.value = Math.max(440, f);
    o.type = "sine";
    gn.gain.setValueAtTime(g, AC.currentTime);
    gn.gain.exponentialRampToValueAtTime(0.0001, AC.currentTime + d);
    o.connect(gn).connect(AC.destination);
    o.start();
    o.stop(AC.currentTime + d);
  } catch (e) { /* audio is decoration; never break the game for it */ }
}

export function convertChime() {
  tone(880, 0.3, 0.1);
  setTimeout(() => tone(1175, 0.32, 0.1), 80);
  setTimeout(() => tone(1568, 0.36, 0.09), 170);
  setTimeout(() => tone(2093, 0.42, 0.08), 270);
  setTimeout(() => tone(2637, 0.5, 0.06), 390);
}

export function hitTone(impact) {
  tone(440 + impact, 0.08, 0.03);
}
