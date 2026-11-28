import type { Difficulty, QuestionCategory, QuestionRecord, Testament } from '../../shared/types.ts';

export interface RawQuestionInput {
  question: string;
  correct: string;
  distractors: [string, string, string];
  difficulty: Difficulty;
  book: string;
  testament: Testament;
  category: QuestionCategory;
  reference: string;
  explanation: string;
}

function deterministicHash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function materializeQuestion(id: number, raw: RawQuestionInput): QuestionRecord {
  const all = [raw.correct, raw.distractors[0], raw.distractors[1], raw.distractors[2]];
  // Deterministic Fisher-Yates shuffle based on id + question hash
  let seed = deterministicHash(`${id}:${raw.question}`);
  const indices = [0, 1, 2, 3];
  for (let i = 3; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    const tmp = indices[i];
    indices[i] = indices[j];
    indices[j] = tmp;
  }
  const shuffled = indices.map((idx) => all[idx]) as [string, string, string, string];
  const correctIndex = indices.indexOf(0);

  return {
    id,
    question: raw.question,
    options: shuffled,
    correctIndex,
    difficulty: raw.difficulty,
    book: raw.book,
    testament: raw.testament,
    category: raw.category,
    reference: raw.reference,
    explanation: raw.explanation,
  };
}
