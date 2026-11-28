// Lightweight Web Audio API sound effects (no external audio assets required)
let audioCtx = null;

function getCtx() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, duration = 0.12, type = 'sine', gainVal = 0.12, delay = 0) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(gainVal, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration);
}

export const sound = {
  click(enabled = true) {
    if (!enabled) return;
    playTone(520, 0.06, 'triangle', 0.08);
  },
  correct(enabled = true) {
    if (!enabled) return;
    playTone(523.25, 0.12, 'triangle', 0.12, 0);
    playTone(659.25, 0.16, 'triangle', 0.12, 0.08);
  },
  wrong(enabled = true) {
    if (!enabled) return;
    playTone(260, 0.14, 'sawtooth', 0.07, 0);
    playTone(210, 0.18, 'sawtooth', 0.07, 0.1);
  },
  win(enabled = true) {
    if (!enabled) return;
    playTone(523.25, 0.12, 'triangle', 0.12, 0);
    playTone(659.25, 0.12, 'triangle', 0.12, 0.1);
    playTone(783.99, 0.14, 'triangle', 0.12, 0.2);
    playTone(1046.5, 0.25, 'triangle', 0.14, 0.32);
  },
};
