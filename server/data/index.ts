import type { Difficulty, QuestionRecord } from '../../shared/types.ts';
import { generateAdventistBeliefQuestions } from './adventist-28.ts';
import { generateCharacterQuestions } from './biblical-characters.ts';
import { generateGeographyAndMilestoneQuestions } from './biblical-geography-and-kings.ts';
import { generateSceneQuestions } from './biblical-scenes.ts';
import { generateVerseQuestions } from './biblical-verses.ts';
import { generateBookQuestions } from './books-66.ts';
import { HANDCRAFTED_ADVENTIST_QUESTIONS } from './handcrafted-adventist.ts';
import { HANDCRAFTED_NT_QUESTIONS } from './handcrafted-nt.ts';
import { HANDCRAFTED_OT_QUESTIONS } from './handcrafted-ot.ts';
import { materializeQuestion, type RawQuestionInput } from './question-helper.ts';

export function build1000Questions(): QuestionRecord[] {
  const combinedRaw: RawQuestionInput[] = [
    ...HANDCRAFTED_ADVENTIST_QUESTIONS,
    ...HANDCRAFTED_OT_QUESTIONS,
    ...HANDCRAFTED_NT_QUESTIONS,
    ...generateAdventistBeliefQuestions(),
    ...generateBookQuestions(),
    ...generateCharacterQuestions(),
    ...generateVerseQuestions(),
    ...generateSceneQuestions(),
    ...generateGeographyAndMilestoneQuestions(),
  ];

  // Deduplicate by normalized question text while preserving order
  const seen = new Set<string>();
  const uniqueRaw: RawQuestionInput[] = [];
  for (const item of combinedRaw) {
    const key = item.question.trim().toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      uniqueRaw.push(item);
    }
  }

  if (uniqueRaw.length < 1000) {
    throw new Error(`Insufficient unique questions generated: ${uniqueRaw.length} < 1000`);
  }

  // Balance selection across facil, medio, dificil up to 1000 exact questions
  const byDiff: Record<Difficulty, RawQuestionInput[]> = {
    facil: [],
    medio: [],
    dificil: [],
  };
  for (const q of uniqueRaw) {
    byDiff[q.difficulty].push(q);
  }

  // Target ~334 facil, 333 medio, 333 dificil (adjusted if one bucket has slightly fewer)
  const selected: RawQuestionInput[] = [];
  const usedKeys = new Set<string>();

  const takeFromBucket = (bucket: RawQuestionInput[], limit: number) => {
    for (const q of bucket) {
      if (selected.length >= 1000) break;
      if (limit <= 0) break;
      const key = q.question.trim().toLowerCase();
      if (!usedKeys.has(key)) {
        usedKeys.add(key);
        selected.push(q);
        limit--;
      }
    }
  };

  takeFromBucket(byDiff.facil, 340);
  takeFromBucket(byDiff.medio, 340);
  takeFromBucket(byDiff.dificil, 340);

  // Top up to exactly 1000 from any remaining unique questions
  for (const q of uniqueRaw) {
    if (selected.length >= 1000) break;
    const key = q.question.trim().toLowerCase();
    if (!usedKeys.has(key)) {
      usedKeys.add(key);
      selected.push(q);
    }
  }

  return selected.slice(0, 1000).map((raw, idx) => materializeQuestion(idx + 1, raw));
}
