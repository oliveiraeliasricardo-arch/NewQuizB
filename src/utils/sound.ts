export type SoundEffectType =
  | 'click'
  | 'correct'
  | 'streak'
  | 'wrong'
  | 'countdown'
  | 'start'
  | 'duel_point'
  | 'duel_lost'
  | 'tick'
  | 'win';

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

export function playTone(type: SoundEffectType, muted: boolean): void {
  if (muted) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;

  const note = (
    freq: number,
    start: number,
    duration: number,
    gainPeak = 0.08,
    wave: OscillatorType = 'sine'
  ) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.025);
  };

  switch (type) {
    case 'click': {
      note(620, now, 0.045, 0.035, 'triangle');
      break;
    }
    case 'correct': {
      // Warm major triad ascending
      note(523.25, now, 0.14, 0.075, 'sine'); // C5
      note(659.25, now + 0.07, 0.16, 0.08, 'sine'); // E5
      note(783.99, now + 0.14, 0.24, 0.085, 'triangle'); // G5
      break;
    }
    case 'streak': {
      // Sparkling 4-note octave chime for 3+ streak
      note(523.25, now, 0.12, 0.07, 'sine'); // C5
      note(659.25, now + 0.06, 0.14, 0.075, 'sine'); // E5
      note(783.99, now + 0.12, 0.16, 0.08, 'sine'); // G5
      note(1046.5, now + 0.18, 0.28, 0.09, 'triangle'); // C6
      break;
    }
    case 'wrong': {
      // Gentle muted descending tone
      note(246.94, now, 0.15, 0.07, 'triangle'); // B3
      note(185.0, now + 0.1, 0.24, 0.07, 'triangle'); // F#3
      break;
    }
    case 'countdown': {
      note(587.33, now, 0.1, 0.055, 'sine'); // D5
      break;
    }
    case 'start': {
      note(587.33, now, 0.1, 0.06, 'sine');
      note(880.0, now + 0.08, 0.22, 0.085, 'triangle');
      break;
    }
    case 'duel_point': {
      // Snappy competitive point win fanfare
      note(587.33, now, 0.1, 0.075, 'triangle'); // D5
      note(739.99, now + 0.06, 0.12, 0.08, 'triangle'); // F#5
      note(880.0, now + 0.12, 0.24, 0.09, 'sine'); // A5
      break;
    }
    case 'duel_lost': {
      note(329.63, now, 0.12, 0.05, 'sine');
      note(261.63, now + 0.09, 0.18, 0.05, 'sine');
      break;
    }
    case 'tick': {
      note(740, now, 0.045, 0.03, 'sine');
      break;
    }
    case 'win': {
      // Triumphant ending chord progression
      note(523.25, now, 0.14, 0.075, 'sine'); // C5
      note(659.25, now + 0.09, 0.14, 0.075, 'sine'); // E5
      note(783.99, now + 0.18, 0.16, 0.08, 'sine'); // G5
      note(1046.5, now + 0.27, 0.36, 0.095, 'triangle'); // C6
      note(783.99, now + 0.27, 0.36, 0.045, 'sine'); // G5 harmony
      break;
    }
  }
}
