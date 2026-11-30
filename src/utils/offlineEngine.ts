import { buildQuestionBank } from '../../server/data/index.ts';
import type {
  BankStats,
  ClientQuestion,
  Difficulty,
  LeaderboardEntry,
  QuestionRecord,
  ReviewItem,
  Testament,
} from '../../shared/types.ts';
import { getSeenQuestionIds, markQuestionsSeen } from './seenQuestions.ts';

const LOCAL_LEADERBOARD_KEY = 'quiz_biblico_local_leaderboard_v1';

interface OfflineSoloSession {
  id: string;
  playerName: string;
  difficulty: Difficulty;
  questions: QuestionRecord[];
  answers: Array<number | null>;
  score: number;
  correctCount: number;
  startedAt: number;
  finished: boolean;
}

let cachedBank: QuestionRecord[] | null = null;
const offlineSessions = new Map<string, OfflineSoloSession>();

function getBank(): QuestionRecord[] {
  if (!cachedBank) {
    cachedBank = buildQuestionBank();
  }
  return cachedBank;
}

function browserShuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  const randomBuffer = new Uint32Array(copy.length);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(randomBuffer);
  } else {
    for (let i = 0; i < randomBuffer.length; i++) {
      randomBuffer[i] = Math.floor(Math.random() * 0xffffffff);
    }
  }
  for (let i = copy.length - 1; i > 0; i--) {
    const j = randomBuffer[i] % (i + 1);
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

function toClientQuestion(q: QuestionRecord): ClientQuestion {
  return {
    id: q.id,
    question: q.question,
    options: q.options,
    difficulty: q.difficulty,
    book: q.book,
    testament: q.testament,
    category: q.category,
  };
}

export function getOfflineStats(): BankStats {
  const bank = getBank();
  const byDifficulty: Record<Difficulty, number> = {
    facil: 0,
    medio: 0,
    dificil: 0,
    misto: bank.length,
  };
  const byTestament: Record<Testament, number> = {
    'Antigo Testamento': 0,
    'Novo Testamento': 0,
  };
  const byCategory: Record<string, number> = {};

  for (const q of bank) {
    byDifficulty[q.difficulty]++;
    byTestament[q.testament]++;
    byCategory[q.category] = (byCategory[q.category] || 0) + 1;
  }

  return {
    totalQuestions: bank.length,
    byDifficulty,
    byTestament,
    byCategory,
    onlinePlayers: 1,
    openDuelRooms: 0,
  };
}

export function getLocalLeaderboard(limit = 50): LeaderboardEntry[] {
  try {
    const raw = window.localStorage.getItem(LOCAL_LEADERBOARD_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as LeaderboardEntry[];
    if (!Array.isArray(parsed)) return [];
    return [...parsed]
      .sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        if (b.correctCount !== a.correctCount) return b.correctCount - a.correctCount;
        if (a.durationMs !== b.durationMs) return a.durationMs - b.durationMs;
        return a.createdAt.localeCompare(b.createdAt);
      })
      .slice(0, limit);
  } catch {
    return [];
  }
}

function saveLocalLeaderboard(entries: LeaderboardEntry[]): void {
  try {
    window.localStorage.setItem(LOCAL_LEADERBOARD_KEY, JSON.stringify(entries.slice(0, 200)));
  } catch {
    // Ignore storage quota errors
  }
}

export function insertLocalLeaderboardScore(entry: {
  playerName: string;
  score: number;
  correctCount: number;
  totalQuestions: number;
  difficulty: Difficulty;
  mode: 'solo' | 'duel';
  durationMs: number;
}): { saved: LeaderboardEntry; rank: number } {
  const current = getLocalLeaderboard(200);
  const nextId = current.reduce((max, item) => Math.max(max, item.id), 0) + 1;
  const saved: LeaderboardEntry = {
    id: nextId,
    playerName: entry.playerName,
    score: entry.score,
    correctCount: entry.correctCount,
    totalQuestions: entry.totalQuestions,
    difficulty: entry.difficulty,
    mode: entry.mode,
    durationMs: entry.durationMs,
    createdAt: new Date().toISOString(),
  };

  const merged = [...current, saved].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (b.correctCount !== a.correctCount) return b.correctCount - a.correctCount;
    if (a.durationMs !== b.durationMs) return a.durationMs - b.durationMs;
    return a.createdAt.localeCompare(b.createdAt);
  });

  saveLocalLeaderboard(merged);
  const idx = merged.findIndex((item) => item.id === saved.id);
  return { saved, rank: idx >= 0 ? idx + 1 : 1 };
}

export function clearLocalLeaderboardStorage(): void {
  try {
    window.localStorage.removeItem(LOCAL_LEADERBOARD_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function startOfflineSoloSession(
  playerName: string,
  difficulty: Difficulty,
  excludeIds: number[] = []
): {
  sessionId: string;
  playerName: string;
  difficulty: Difficulty;
  cycleReset: boolean;
  unseenRemaining: number;
  questions: ClientQuestion[];
} {
  const bank = getBank();
  const pool =
    difficulty === 'misto' ? bank : bank.filter((q) => q.difficulty === difficulty);

  const seenSet = new Set<number>([...getSeenQuestionIds(difficulty), ...excludeIds]);
  const unseen = browserShuffle(pool.filter((q) => !seenSet.has(q.id)));

  let chosen: QuestionRecord[] = [];
  let cycleReset = false;

  if (unseen.length >= 20) {
    chosen = unseen.slice(0, 20);
  } else {
    chosen = [...unseen];
    cycleReset = true;
    const chosenIds = new Set(chosen.map((q) => q.id));
    const fallback = browserShuffle(pool.filter((q) => !chosenIds.has(q.id)));
    for (const q of fallback) {
      if (chosen.length >= 20) break;
      chosen.push(q);
    }
  }

  chosen = browserShuffle(chosen);
  markQuestionsSeen(
    difficulty,
    chosen.map((q) => q.id),
    cycleReset
  );

  const unseenRemaining = cycleReset
    ? Math.max(0, pool.length - chosen.length)
    : Math.max(0, unseen.length - chosen.length);

  const sessionId = `offline-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  offlineSessions.set(sessionId, {
    id: sessionId,
    playerName,
    difficulty,
    questions: chosen,
    answers: new Array(chosen.length).fill(null),
    score: 0,
    correctCount: 0,
    startedAt: Date.now(),
    finished: false,
  });

  return {
    sessionId,
    playerName,
    difficulty,
    cycleReset,
    unseenRemaining,
    questions: chosen.map(toClientQuestion),
  };
}

export function answerOfflineSoloQuestion(
  sessionId: string,
  questionIndex: number,
  selectedIndex: number,
  elapsedMs: number
): {
  isCorrect: boolean;
  correctIndex: number;
  pointsEarned: number;
  totalScore: number;
  correctCount: number;
} {
  const session = offlineSessions.get(sessionId);
  if (!session || session.finished) {
    throw new Error('Sessão de quiz não encontrada ou já encerrada.');
  }

  const q = session.questions[questionIndex];
  if (!q) {
    throw new Error('Índice de questão inválido.');
  }

  if (session.answers[questionIndex] !== null) {
    const prevSelected = session.answers[questionIndex]!;
    return {
      isCorrect: prevSelected === q.correctIndex,
      correctIndex: q.correctIndex,
      pointsEarned: 0,
      totalScore: session.score,
      correctCount: session.correctCount,
    };
  }

  session.answers[questionIndex] = selectedIndex;
  const isCorrect = selectedIndex === q.correctIndex;
  let pointsEarned = 0;

  if (isCorrect) {
    const clampedElapsed = Math.max(0, Math.min(elapsedMs || 10000, 60000));
    const speedBonus =
      clampedElapsed <= 20000 ? Math.round((20000 - clampedElapsed) / 400) : 0;
    pointsEarned = 100 + speedBonus;
    session.score += pointsEarned;
    session.correctCount += 1;
  }

  return {
    isCorrect,
    correctIndex: q.correctIndex,
    pointsEarned,
    totalScore: session.score,
    correctCount: session.correctCount,
  };
}

export function finishOfflineSoloSession(sessionId: string): {
  playerName: string;
  difficulty: Difficulty;
  score: number;
  correctCount: number;
  totalQuestions: number;
  durationMs: number;
  rank: number;
  reviewItems: ReviewItem[];
} {
  const session = offlineSessions.get(sessionId);
  if (!session) {
    throw new Error('Sessão de quiz não encontrada.');
  }

  const durationMs = Date.now() - session.startedAt;
  let rank = 1;

  if (!session.finished) {
    session.finished = true;
    const saved = insertLocalLeaderboardScore({
      playerName: session.playerName,
      score: session.score,
      correctCount: session.correctCount,
      totalQuestions: session.questions.length,
      difficulty: session.difficulty,
      mode: 'solo',
      durationMs,
    });
    rank = saved.rank;
  }

  const reviewItems: ReviewItem[] = session.questions.map((q, idx) => {
    const selectedIndex = session.answers[idx];
    return {
      questionId: q.id,
      questionNumber: idx + 1,
      question: q.question,
      options: q.options,
      correctIndex: q.correctIndex,
      selectedIndex,
      isCorrect: selectedIndex === q.correctIndex,
      book: q.book,
      testament: q.testament,
      category: q.category,
      difficulty: q.difficulty,
      reference: q.reference,
      explanation: q.explanation,
    };
  });

  return {
    playerName: session.playerName,
    difficulty: session.difficulty,
    score: session.score,
    correctCount: session.correctCount,
    totalQuestions: session.questions.length,
    durationMs,
    rank,
    reviewItems,
  };
}
