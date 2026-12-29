// Sparse high sine tones only, every note at or above 440 Hz and fading out:
// no sustained low pad, no hum. A convert chimes up, a hard hit ticks.
import { G } from './registry-turncoat-data.js';

let AC = null;
export function tone(freq, dur = 0.18, gain = 0.05) {
  if (G.muted) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const o = AC.createOscillator(), gn = AC.createGain();
    o.frequency.value = Math.max(440, freq);
    o.type = 'sine';
    gn.gain.setValueAtTime(gain, AC.currentTime);
    gn.gain.exponentialRampToValueAtTime(0.0001, AC.currentTime + dur);
    o.connect(gn).connect(AC.destination);
    o.start(); o.stop(AC.currentTime + dur);
  } catch (e) { /* audio is decoration, never a blocker */ }
}

export function convertChime() {
  tone(990, 0.25, 0.07);
  setTimeout(() => tone(1320, 0.3, 0.06), 90);
}
export function hitTick(impact) { tone(440 + impact, 0.08, 0.03); }
export function throwTone(team) { tone(team === 'B' ? 660 : 520, 0.15, 0.04); }
export function winTone() { tone(880, 0.4, 0.06); }
