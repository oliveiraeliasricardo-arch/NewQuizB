import type {
  Difficulty,
  QuestionCategory,
  QuestionRecord,
  Testament,
} from '../../shared/types.ts';

export interface RawQuestionInput {
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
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

export function rotateOptionsDeterministically(
  options: [string, string, string, string],
  correctIndex: number,
  seedText: string
): { options: [string, string, string, string]; correctIndex: number } {
  const indexed = options.map((opt, idx) => ({
    opt,
    isCorrect: idx === correctIndex,
  }));

  let seed = deterministicHash(seedText);
  for (let i = indexed.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = seed % (i + 1);
    const tmp = indexed[i];
    indexed[i] = indexed[j];
    indexed[j] = tmp;
  }

  return {
    options: [
      indexed[0].opt,
      indexed[1].opt,
      indexed[2].opt,
      indexed[3].opt,
    ],
    correctIndex: indexed.findIndex((item) => item.isCorrect),
  };
}

export function makeQuestion(
  id: number,
  raw: RawQuestionInput
): QuestionRecord {
  const shuffled = rotateOptionsDeterministically(
    raw.options,
    raw.correctIndex,
    `${id}:${raw.question}`
  );
  return {
    id,
    question: raw.question.trim(),
    options: shuffled.options,
    correctIndex: shuffled.correctIndex,
    difficulty: raw.difficulty,
    book: raw.book,
    testament: raw.testament,
    category: raw.category,
    reference: raw.reference,
    explanation: raw.explanation,
  };
}

export function pickDistractors(
  pool: string[],
  correctValue: string,
  seedText: string,
  count = 3
): [string, string, string] {
  const candidates = Array.from(
    new Set(pool.filter((v) => v.trim().toLowerCase() !== correctValue.trim().toLowerCase()))
  );
  let seed = deterministicHash(seedText);
  for (let i = candidates.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = seed % (i + 1);
    const tmp = candidates[i];
    candidates[i] = candidates[j];
    candidates[j] = tmp;
  }
  const picked = candidates.slice(0, count);
  while (picked.length < count) {
    picked.push(`Opção complementar ${picked.length + 1}`);
  }
  return [picked[0], picked[1], picked[2]];
}
