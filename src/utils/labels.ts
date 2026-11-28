import type { Difficulty } from '../../shared/types.ts';

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  facil: 'Fácil',
  medio: 'Médio',
  dificil: 'Difícil',
};

export const DIFFICULTY_DESCRIPTIONS: Record<Difficulty, string> = {
  facil: 'Histórias centrais da Bíblia, mandamentos e doutrinas fundamentais.',
  medio: 'Profecias de Daniel e Apocalipse, cartas apostólicas e santuário.',
  dificil: 'Detalhes históricos, cronologias proféticas e exegese bíblica.',
};

export function formatDurationMs(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatRelativeDate(iso: string): string {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return 'Agora';
  }
}

export const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;
