// Tiny WebAudio harbor: card slaps, coin chimes, gull cries. No audio files.
let ctx = null;
let muted = false;

export function toggleMute() { muted = !muted; return muted; }
export function isMuted() { return muted; }

function ensure() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, type = 'sine', gain = 0.08, slideTo = null, delay = 0) {
  if (muted) return;
  const ac = ensure();
  if (!ac) return;
  const t = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  amp.gain.setValueAtTime(gain, t);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t); osc.stop(t + dur + 0.02);
}

export const sfx = {
  slap() { tone(180, 0.09, 'triangle', 0.12, 70); },
  coin() { tone(1320, 0.12, 'sine', 0.06); tone(1760, 0.18, 'sine', 0.05, null, 0.07); },
  win() { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, 'triangle', 0.08, null, i * 0.1)); },
  lose() { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.26, 'triangle', 0.08, null, i * 0.12)); },
  gull() { tone(1500, 0.16, 'sawtooth', 0.025, 900); tone(1400, 0.14, 'sawtooth', 0.02, 850, 0.18); },
  splash() { tone(300, 0.3, 'sine', 0.07, 90); },
};
