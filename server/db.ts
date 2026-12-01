import crypto from 'crypto';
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
import { buildQuestionBank } from './data/index.ts';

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

  CREATE TABLE IF NOT EXISTS player_seen_questions (
    player_key TEXT NOT NULL,
    difficulty TEXT NOT NULL,
    question_id INTEGER NOT NULL,
    seen_at INTEGER NOT NULL,
    PRIMARY KEY (player_key, difficulty, question_id)
  );

  CREATE INDEX IF NOT EXISTS idx_player_seen_lookup
    ON player_seen_questions(player_key, difficulty, seen_at ASC);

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

  CREATE TABLE IF NOT EXISTS bank_meta (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );

  CREATE INDEX IF NOT EXISTS idx_leaderboard_rank
    ON leaderboard(score DESC, correct_count DESC, duration_ms ASC, created_at ASC);
`);

let cachedQuestions: QuestionRecord[] = [];
let questionById = new Map<number, QuestionRecord>();

function normalizePlayerKey(name: string): string {
  return name.replace(/\s+/g, ' ').trim().toLowerCase();
}

function cryptoShuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = crypto.randomInt(0, i + 1);
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

export function initializeDatabase(): void {
  const countRow = db.prepare('SELECT COUNT(*) as total FROM questions').get() as { total: number };
  const metaChecksum = db
    .prepare("SELECT value FROM bank_meta WHERE key = 'checksum'")
    .get() as { value: string } | undefined;
  const builtQuestions = buildQuestionBank();
  const checksum = crypto
    .createHash('sha256')
    .update(
      builtQuestions
        .map(
          (q: QuestionRecord) =>
            `${q.id}|${q.difficulty}|${q.category}|${q.question}|${q.options.join('~')}|${q.correctIndex}|${q.explanation}`
        )
        .join('\n')
    )
    .digest('hex');

  const countChanged = countRow.total !== builtQuestions.length;
  const contentChanged = metaChecksum?.value !== checksum;

  if (countChanged || contentChanged) {
    const clearAndSeed = db.transaction((items: QuestionRecord[], wipeSeen: boolean) => {
      db.prepare('DELETE FROM questions').run();
      if (wipeSeen) {
        db.prepare('DELETE FROM player_seen_questions').run();
      }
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
      db.prepare(`
        INSERT INTO bank_meta (key, value) VALUES ('checksum', ?)
        ON CONFLICT(key) DO UPDATE SET value = excluded.value
      `).run(checksum);
    });
    clearAndSeed(builtQuestions, countChanged);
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

export interface DrawQuestionsResult {
  questions: QuestionRecord[];
  cycleReset: boolean;
  unseenRemaining: number;
}

export function drawNonRepeatingQuestions(options: {
  difficulty: Difficulty;
  count?: number;
  playerNames?: string[];
  extraExcludeIds?: number[];
  persistHistory?: boolean;
}): DrawQuestionsResult {
  const count = options.count ?? 20;
  const difficulty = options.difficulty;
  const persistHistory = options.persistHistory ?? true;

  const playerKeys = Array.from(
    new Set(
      (options.playerNames ?? [])
        .map(normalizePlayerKey)
        .filter((k) => k.length > 0)
    )
  );

  const pool =
    difficulty === 'misto'
      ? [...cachedQuestions]
      : cachedQuestions.filter((q) => q.difficulty === difficulty);
  const poolIdSet = new Set(pool.map((q) => q.id));

  // Track seen_at timestamps so if a cycle resets we pick oldest-seen first
  const seenAtById = new Map<number, number>();
  const now = Date.now();

  if (options.extraExcludeIds && options.extraExcludeIds.length > 0) {
    for (const rawId of options.extraExcludeIds) {
      if (Number.isInteger(rawId) && poolIdSet.has(rawId)) {
        seenAtById.set(rawId, now);
      }
    }
  }

  if (playerKeys.length > 0) {
    const selectSeenStmt = db.prepare(
      'SELECT question_id, seen_at FROM player_seen_questions WHERE player_key = ? AND difficulty = ?'
    );
    for (const key of playerKeys) {
      const rows = selectSeenStmt.all(key, difficulty) as Array<{
        question_id: number;
        seen_at: number;
      }>;
      for (const r of rows) {
        if (!poolIdSet.has(r.question_id)) continue;
        const prev = seenAtById.get(r.question_id) ?? 0;
        if (r.seen_at > prev) {
          seenAtById.set(r.question_id, r.seen_at);
        }
      }
    }
  }

  const unseen = cryptoShuffle(pool.filter((q) => !seenAtById.has(q.id)));
  let chosen: QuestionRecord[] = [];
  let cycleReset = false;

  if (unseen.length >= count) {
    chosen = unseen.slice(0, count);
  } else {
    // Take all remaining unseen questions first, then start a fresh cycle using oldest-seen
    chosen = [...unseen];
    cycleReset = true;
    const chosenIds = new Set(chosen.map((q) => q.id));

    const seenFallback = pool
      .filter((q) => !chosenIds.has(q.id))
      .sort((a, b) => {
        const diff = (seenAtById.get(a.id) ?? 0) - (seenAtById.get(b.id) ?? 0);
        if (diff !== 0) return diff;
        return crypto.randomInt(-1, 2);
      });

    for (const q of seenFallback) {
      if (chosen.length >= count) break;
      chosen.push(q);
    }
  }

  // Record drawn questions so they won't repeat in subsequent matches
  if (persistHistory && playerKeys.length > 0) {
    const recordSeenTx = db.transaction((keys: string[], ids: number[], reset: boolean) => {
      if (reset) {
        const clearStmt = db.prepare(
          'DELETE FROM player_seen_questions WHERE player_key = ? AND difficulty = ?'
        );
        for (const k of keys) {
          clearStmt.run(k, difficulty);
        }
      }
      const upsertStmt = db.prepare(`
        INSERT INTO player_seen_questions (player_key, difficulty, question_id, seen_at)
        VALUES (?, ?, ?, ?)
        ON CONFLICT(player_key, difficulty, question_id)
        DO UPDATE SET seen_at = excluded.seen_at
      `);
      const ts = Date.now();
      for (const k of keys) {
        for (const id of ids) {
          upsertStmt.run(k, difficulty, id, ts);
        }
      }
    });
    recordSeenTx(
      playerKeys,
      chosen.map((q) => q.id),
      cycleReset
    );
  }

  const unseenRemaining = cycleReset
    ? Math.max(0, pool.length - chosen.length)
    : Math.max(0, unseen.length - chosen.length);

  return {
    questions: cryptoShuffle(chosen),
    cycleReset,
    unseenRemaining,
  };
}

export function recordPlayerSeenQuestions(
  playerNames: string[],
  difficulty: Difficulty,
  questionIds: number[]
): void {
  const playerKeys = Array.from(
    new Set(playerNames.map(normalizePlayerKey).filter((k) => k.length > 0))
  );
  if (playerKeys.length === 0 || questionIds.length === 0) return;

  const tx = db.transaction((keys: string[], ids: number[]) => {
    const upsertStmt = db.prepare(`
      INSERT INTO player_seen_questions (player_key, difficulty, question_id, seen_at)
      VALUES (?, ?, ?, ?)
      ON CONFLICT(player_key, difficulty, question_id)
      DO UPDATE SET seen_at = excluded.seen_at
    `);
    const ts = Date.now();
    for (const k of keys) {
      for (const id of ids) {
        upsertStmt.run(k, difficulty, id, ts);
      }
    }
  });
  tx(playerKeys, questionIds);
}

export function drawRandomQuestions(difficulty: Difficulty, count = 20): QuestionRecord[] {
  return drawNonRepeatingQuestions({ difficulty, count, persistHistory: false }).questions;
}

export function getBankStats(onlinePlayers: number, openDuelRooms: number): BankStats {
  const byDifficulty: Record<Difficulty, number> = {
    facil: 0,
    medio: 0,
    dificil: 0,
    misto: cachedQuestions.length,
  };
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

  if (params?.difficulty && ['facil', 'medio', 'dificil', 'misto'].includes(params.difficulty)) {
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

export function clearLeaderboard(): void {
  db.prepare('DELETE FROM leaderboard').run();
}
