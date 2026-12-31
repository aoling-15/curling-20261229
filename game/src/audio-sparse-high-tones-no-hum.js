// Sparse high sine tones only — no low background hum. A convert gets a
// bright three-note rise so the flip is audible before it is read.
import { G } from './registry-turncoat-data.js';

let AC = null;

export function tone(freq, dur = 0.18, gain = 0.05) {
  if (G.muted) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const o = AC.createOscillator();
    const gn = AC.createGain();
    o.frequency.value = Math.max(440, freq);
    o.type = 'sine';
    gn.gain.setValueAtTime(gain, AC.currentTime);
    gn.gain.exponentialRampToValueAtTime(0.0001, AC.currentTime + dur);
    o.connect(gn).connect(AC.destination);
    o.start();
    o.stop(AC.currentTime + dur);
  } catch (e) { /* audio is decoration; never break the game for it */ }
}

export function convertChime() {
  tone(990, 0.25, 0.08);
  setTimeout(() => tone(1320, 0.3, 0.07), 90);
  setTimeout(() => tone(1760, 0.35, 0.06), 190);
}

export function hitTick(impact) { tone(440 + impact, 0.08, 0.03); }
export function throwTone(team) { tone(team === 'B' ? 660 : 520, 0.15, 0.04); }
export function winTone() { tone(880, 0.4, 0.06); }
