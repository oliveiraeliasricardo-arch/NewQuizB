import type { Difficulty } from '../../shared/types.ts';

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  facil: 'Fácil',
  medio: 'Médio',
  dificil: 'Difícil',
  misto: 'Misto',
};

export const DIFFICULTY_SUBLABELS: Record<Difficulty, string> = {
  facil: 'Iniciante',
  medio: 'Intermediário',
  dificil: 'Teológico',
  misto: 'Desafio Total',
};

export const DIFFICULTY_DESCRIPTIONS: Record<Difficulty, string> = {
  facil: 'Histórias essenciais, personagens centrais e acontecimentos bíblicos célebres.',
  medio: 'Profecias de Daniel e Apocalipse, cartas apostólicas e doutrina do santuário.',
  dificil: 'Genealogias, cidades antigas, detalhes minuciosos e profunda teologia bíblica.',
  misto: 'Sorteio aleatório abrangendo os 3 níveis entre todas as 1.500 questões da Bíblia.',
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
