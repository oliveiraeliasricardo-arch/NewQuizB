let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    audioCtx = new AudioCtx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playTone(type: 'correct' | 'wrong' | 'win' | 'tick', muted: boolean): void {
  if (muted) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;

  const beep = (freq: number, start: number, duration: number, gainPeak = 0.08, wave: OscillatorType = 'sine') => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  };

  if (type === 'correct') {
    beep(523.25, now, 0.12, 0.07);
    beep(659.25, now + 0.08, 0.18, 0.08);
  } else if (type === 'wrong') {
    beep(246.94, now, 0.16, 0.07, 'triangle');
    beep(196.0, now + 0.1, 0.22, 0.07, 'triangle');
  } else if (type === 'win') {
    beep(523.25, now, 0.12, 0.07);
    beep(659.25, now + 0.09, 0.12, 0.07);
    beep(783.99, now + 0.18, 0.28, 0.09);
  } else if (type === 'tick') {
    beep(440, now, 0.06, 0.04);
  }
}
