import type { QuestionRecord } from '../../shared/types.ts';
import { generateAdventist28Questions } from './adventist-28.ts';
import { generateCharacterQuestions } from './biblical-characters.ts';
import { generateExpansionQuestions } from './biblical-expansion.ts';
import { generateExtraBankQuestions } from './biblical-extra-bank.ts';
import { generateGeographyAndKingsQuestions } from './biblical-geography-and-kings.ts';
import { generateSceneQuestions } from './biblical-scenes.ts';
import { generateVerseQuestions } from './biblical-verses.ts';
import { generate66BooksQuestions } from './books-66.ts';
import { makeQuestion, type RawQuestionInput } from './question-helper.ts';

export function buildQuestionBank(): QuestionRecord[] {
  const combinedRaw: RawQuestionInput[] = [
    ...generate66BooksQuestions(),
    ...generateAdventist28Questions(),
    ...generateCharacterQuestions(),
    ...generateSceneQuestions(),
    ...generateVerseQuestions(),
    ...generateGeographyAndKingsQuestions(),
    ...generateExpansionQuestions(),
    ...generateExtraBankQuestions(),
  ];

  const seenQuestions = new Set<string>();
  const finalized: QuestionRecord[] = [];
  let nextId = 1;

  for (const item of combinedRaw) {
    const normalized = item.question.replace(/\s+/g, ' ').trim().toLowerCase();
    if (seenQuestions.has(normalized)) continue;

    // Ensure 4 distinct non-empty options
    const uniqueOpts = new Set(item.options.map((o) => o.trim().toLowerCase()));
    if (uniqueOpts.size !== 4) continue;

    seenQuestions.add(normalized);
    finalized.push(makeQuestion(nextId++, item));
  }

  return finalized;
}

export function build1000Questions(): QuestionRecord[] {
  return buildQuestionBank();
}
