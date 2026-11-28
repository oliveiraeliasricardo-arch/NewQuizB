import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';
import type {
  BankStats,
  ClientQuestion,
  Difficulty,
  LeaderboardEntry,
  QuestionRecord,
  Testament,
} from '../shared/types.ts';
import { build1000Questions } from './data/index.ts';

const DATA_DIR = path.resolve(process.cwd(), 'data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const DB_PATH = path.join(DATA_DIR, 'quiz.db');
const db = new Database(DB_PATH);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

db.exec(`
  CREATE TABLE IF NOT EXISTS questions (
    id INTEGER PRIMARY KEY,
    question TEXT NOT NULL,
    options_json TEXT NOT NULL,
    correct_index INTEGER NOT NULL,
    difficulty TEXT NOT NULL,
    book TEXT NOT NULL,
    testament TEXT NOT NULL,
    category TEXT NOT NULL,
    reference TEXT NOT NULL,
    explanation TEXT NOT NULL
  );

  CREATE INDEX IF NOT EXISTS idx_questions_difficulty ON questions(difficulty);
  CREATE INDEX IF NOT EXISTS idx_questions_testament ON questions(testament);

  CREATE TABLE IF NOT EXISTS leaderboard (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    player_name TEXT NOT NULL,
    score INTEGER NOT NULL,
    correct_count INTEGER NOT NULL,
    total_questions INTEGER NOT NULL,
    difficulty TEXT NOT NULL,
    mode TEXT NOT NULL,
    duration_ms INTEGER NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE INDEX IF NOT EXISTS idx_leaderboard_rank
    ON leaderboard(score DESC, correct_count DESC, duration_ms ASC, created_at ASC);
`);

let cachedQuestions: QuestionRecord[] = [];
let questionById = new Map<number, QuestionRecord>();

export function initializeDatabase(): void {
  const countRow = db.prepare('SELECT COUNT(*) as total FROM questions').get() as { total: number };
  const builtQuestions = build1000Questions();

  if (countRow.total !== 1000) {
    const clearAndSeed = db.transaction((items: QuestionRecord[]) => {
      db.prepare('DELETE FROM questions').run();
      const insertStmt = db.prepare(`
        INSERT INTO questions (
          id, question, options_json, correct_index, difficulty,
          book, testament, category, reference, explanation
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      for (const q of items) {
        insertStmt.run(
          q.id,
          q.question,
          JSON.stringify(q.options),
          q.correctIndex,
          q.difficulty,
          q.book,
          q.testament,
          q.category,
          q.reference,
          q.explanation
        );
      }
    });
    clearAndSeed(builtQuestions);
  }

  const rows = db.prepare('SELECT * FROM questions ORDER BY id ASC').all() as Array<{
    id: number;
    question: string;
    options_json: string;
    correct_index: number;
    difficulty: Difficulty;
    book: string;
    testament: Testament;
    category: QuestionRecord['category'];
    reference: string;
    explanation: string;
  }>;

  cachedQuestions = rows.map((r) => ({
    id: r.id,
    question: r.question,
    options: JSON.parse(r.options_json) as [string, string, string, string],
    correctIndex: r.correct_index,
    difficulty: r.difficulty,
    book: r.book,
    testament: r.testament,
    category: r.category,
    reference: r.reference,
    explanation: r.explanation,
  }));

  questionById = new Map(cachedQuestions.map((q) => [q.id, q]));
  console.log(`[DB] Banco bíblico carregado com ${cachedQuestions.length} questões.`);
}

export function getQuestionById(id: number): QuestionRecord | undefined {
  return questionById.get(id);
}

export function toClientQuestion(q: QuestionRecord): ClientQuestion {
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

export function drawRandomQuestions(difficulty: Difficulty, count = 20): QuestionRecord[] {
  const rows = db
    .prepare('SELECT id FROM questions WHERE difficulty = ? ORDER BY RANDOM() LIMIT ?')
    .all(difficulty, count) as Array<{ id: number }>;

  const result: QuestionRecord[] = [];
  for (const row of rows) {
    const q = questionById.get(row.id);
    if (q) result.push(q);
  }
  return result;
}

export function getBankStats(onlinePlayers: number, openDuelRooms: number): BankStats {
  const byDifficulty: Record<Difficulty, number> = { facil: 0, medio: 0, dificil: 0 };
  const byTestament: Record<Testament, number> = {
    'Antigo Testamento': 0,
    'Novo Testamento': 0,
  };
  const byCategory: Record<string, number> = {};

  for (const q of cachedQuestions) {
    byDifficulty[q.difficulty]++;
    byTestament[q.testament]++;
    byCategory[q.category] = (byCategory[q.category] || 0) + 1;
  }

  return {
    totalQuestions: cachedQuestions.length,
    byDifficulty,
    byTestament,
    byCategory,
    onlinePlayers,
    openDuelRooms,
  };
}

export function insertLeaderboardScore(entry: {
  playerName: string;
  score: number;
  correctCount: number;
  totalQuestions: number;
  difficulty: Difficulty;
  mode: 'solo' | 'duel';
  durationMs: number;
}): LeaderboardEntry {
  const createdAt = new Date().toISOString();
  const res = db
    .prepare(`
      INSERT INTO leaderboard (
        player_name, score, correct_count, total_questions,
        difficulty, mode, duration_ms, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `)
    .run(
      entry.playerName,
      entry.score,
      entry.correctCount,
      entry.totalQuestions,
      entry.difficulty,
      entry.mode,
      entry.durationMs,
      createdAt
    );

  return {
    id: Number(res.lastInsertRowid),
    playerName: entry.playerName,
    score: entry.score,
    correctCount: entry.correctCount,
    totalQuestions: entry.totalQuestions,
    difficulty: entry.difficulty,
    mode: entry.mode,
    durationMs: entry.durationMs,
    createdAt,
  };
}

export function getLeaderboard(params?: {
  difficulty?: string;
  mode?: string;
  limit?: number;
}): LeaderboardEntry[] {
  const conditions: string[] = [];
  const args: Array<string | number> = [];

  if (params?.difficulty && ['facil', 'medio', 'dificil'].includes(params.difficulty)) {
    conditions.push('difficulty = ?');
    args.push(params.difficulty);
  }
  if (params?.mode && ['solo', 'duel'].includes(params.mode)) {
    conditions.push('mode = ?');
    args.push(params.mode);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const limit = Math.min(Math.max(Number(params?.limit) || 50, 1), 100);

  const rows = db
    .prepare(`
      SELECT id, player_name, score, correct_count, total_questions,
             difficulty, mode, duration_ms, created_at
      FROM leaderboard
      ${whereClause}
      ORDER BY score DESC, correct_count DESC, duration_ms ASC, id ASC
      LIMIT ?
    `)
    .all(...args, limit) as Array<{
    id: number;
    player_name: string;
    score: number;
    correct_count: number;
    total_questions: number;
    difficulty: Difficulty;
    mode: 'solo' | 'duel';
    duration_ms: number;
    created_at: string;
  }>;

  return rows.map((r) => ({
    id: r.id,
    playerName: r.player_name,
    score: r.score,
    correctCount: r.correct_count,
    totalQuestions: r.total_questions,
    difficulty: r.difficulty,
    mode: r.mode,
    durationMs: r.duration_ms,
    createdAt: r.created_at,
  }));
}

export function getLeaderboardRank(entryId: number): number {
  const row = db
    .prepare(`
      SELECT 1 + COUNT(*) as rank
      FROM leaderboard l
      JOIN leaderboard target ON target.id = ?
      WHERE (l.score > target.score)
         OR (l.score = target.score AND l.correct_count > target.correct_count)
         OR (l.score = target.score AND l.correct_count = target.correct_count AND l.duration_ms < target.duration_ms)
         OR (l.score = target.score AND l.correct_count = target.correct_count AND l.duration_ms = target.duration_ms AND l.id < target.id)
    `)
    .get(entryId) as { rank: number } | undefined;
  return row?.rank ?? 1;
}
