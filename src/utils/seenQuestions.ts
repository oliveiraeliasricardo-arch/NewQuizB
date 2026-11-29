import type { Difficulty } from '../../shared/types.ts';

const STORAGE_KEY = 'quiz_biblico_seen_questions_v1';

type SeenStore = Record<Difficulty, number[]>;

function emptyStore(): SeenStore {
  return { facil: [], medio: [], dificil: [], misto: [] };
}

function readStore(): SeenStore {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyStore();
    const parsed = JSON.parse(raw) as Partial<SeenStore>;
    return {
      facil: Array.isArray(parsed.facil) ? parsed.facil.filter(Number.isInteger) : [],
      medio: Array.isArray(parsed.medio) ? parsed.medio.filter(Number.isInteger) : [],
      dificil: Array.isArray(parsed.dificil) ? parsed.dificil.filter(Number.isInteger) : [],
      misto: Array.isArray(parsed.misto) ? parsed.misto.filter(Number.isInteger) : [],
    };
  } catch {
    return emptyStore();
  }
}

function writeStore(store: SeenStore): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota / private-mode errors
  }
}

export function getSeenQuestionIds(difficulty: Difficulty): number[] {
  return readStore()[difficulty];
}

export function getAllSeenQuestionIds(): number[] {
  const store = readStore();
  return Array.from(
    new Set([...store.facil, ...store.medio, ...store.dificil, ...store.misto])
  );
}

export function markQuestionsSeen(
  difficulty: Difficulty,
  questionIds: number[],
  resetCycle = false
): void {
  if (questionIds.length === 0) return;
  const store = readStore();
  const base = resetCycle ? [] : store[difficulty];
  const merged = Array.from(new Set([...base, ...questionIds])).slice(-1500);
  store[difficulty] = merged;
  writeStore(store);
}
