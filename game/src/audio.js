// Synthesised WebAudio blips: no audio files, no network.
let ctx = null;
let muted = false;

function ac() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, type = 'sine', gain = 0.12, delay = 0, slide = 0) {
  if (muted) return;
  const a = ac();
  if (!a) return;
  const t0 = a.currentTime + delay;
  const osc = a.createOscillator();
  const g = a.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t0 + dur);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(a.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export const sfx = {
  get muted() { return muted; },
  toggleMute() { muted = !muted; return muted; },
  click() { tone(660, 0.07, 'triangle', 0.06); },
  find(combo = 1) {
    const base = 520 * Math.pow(1.059, Math.min(combo - 1, 8));
    tone(base, 0.14, 'triangle', 0.14);
    tone(base * 1.5, 0.2, 'triangle', 0.12, 0.07);
    tone(base * 2, 0.26, 'sine', 0.1, 0.14);
  },
  wrong() { tone(160, 0.22, 'sawtooth', 0.08, 0, -70); tone(110, 0.26, 'square', 0.05, 0.02, -40); },
  hint() { tone(1180, 0.3, 'sine', 0.09, 0, 420); tone(1760, 0.34, 'sine', 0.06, 0.12); },
  pause() { tone(440, 0.1, 'triangle', 0.07); tone(330, 0.14, 'triangle', 0.07, 0.09); },
  win() {
    [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) =>
      tone(f, 0.34, 'triangle', 0.13, i * 0.11));
  },
  star(i) { tone(880 * Math.pow(1.122, i), 0.4, 'sine', 0.12); },
};
