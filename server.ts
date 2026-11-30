import crypto from 'crypto';
import 'dotenv/config';
import express from 'express';
import http from 'http';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { WebSocketServer } from 'ws';
import type { Difficulty, QuestionRecord, ReviewItem } from './shared/types.ts';
import {
  clearLeaderboard,
  drawNonRepeatingQuestions,
  getBankStats,
  getLeaderboard,
  getLeaderboardRank,
  initializeDatabase,
  insertLeaderboardScore,
  toClientQuestion,
} from './server/db.ts';
import { DuelManager } from './server/duel.ts';

interface SoloSession {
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

const VALID_DIFFICULTIES = new Set<Difficulty>(['facil', 'medio', 'dificil', 'misto']);

function sanitizePlayerName(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.replace(/\s+/g, ' ').trim();
  if (trimmed.length < 2 || trimmed.length > 28) return null;
  return trimmed;
}

async function startServer(): Promise<void> {
  initializeDatabase();

  const app = express();
  app.use(express.json({ limit: '64kb' }));

  const server = http.createServer(app);
  const wss = new WebSocketServer({ server, path: '/ws' });
  const duelManager = new DuelManager();
  const soloSessions = new Map<string, SoloSession>();

  // Periodically prune finished/abandoned solo sessions older than 2 hours
  setInterval(() => {
    const cutoff = Date.now() - 2 * 60 * 60 * 1000;
    for (const [id, session] of soloSessions.entries()) {
      if (session.startedAt < cutoff) {
        soloSessions.delete(id);
      }
    }
  }, 15 * 60 * 1000);

  wss.on('connection', (ws) => {
    duelManager.registerClient(ws);

    ws.send(
      JSON.stringify({
        type: 'init',
        leaderboard: getLeaderboard({ limit: 50 }),
        rooms: duelManager.getOpenRooms(),
        onlinePlayers: duelManager.getOnlineCount(),
      })
    );

    duelManager.broadcastLobbyRooms();

    ws.on('message', (raw) => {
      try {
        const msg = JSON.parse(raw.toString()) as Record<string, unknown>;
        if (!msg || typeof msg.type !== 'string') return;

        switch (msg.type) {
          case 'duel:create': {
            const diff = msg.difficulty as Difficulty;
            if (!VALID_DIFFICULTIES.has(diff)) {
              ws.send(JSON.stringify({ type: 'duel:error', message: 'Dificuldade inválida.' }));
              return;
            }
            const excludeIds = Array.isArray(msg.excludeIds)
              ? msg.excludeIds.map(Number)
              : undefined;
            duelManager.createRoom(ws, String(msg.playerName ?? ''), diff, excludeIds);
            break;
          }
          case 'duel:join': {
            const excludeIds = Array.isArray(msg.excludeIds)
              ? msg.excludeIds.map(Number)
              : undefined;
            duelManager.joinRoom(
              ws,
              String(msg.roomCode ?? ''),
              String(msg.playerName ?? ''),
              excludeIds
            );
            break;
          }
          case 'duel:answer': {
            duelManager.handleAnswer(
              ws,
              Number(msg.questionIndex),
              Number(msg.selectedIndex)
            );
            break;
          }
          case 'duel:rematch': {
            duelManager.requestRematch(ws);
            break;
          }
          case 'duel:leave': {
            duelManager.leaveCurrentRoom(ws);
            break;
          }
          case 'ping': {
            ws.send(JSON.stringify({ type: 'pong' }));
            break;
          }
        }
      } catch {
        // Ignore malformed socket payloads
      }
    });

    ws.on('close', () => {
      duelManager.unregisterClient(ws);
      duelManager.broadcastLobbyRooms();
    });
  });

  // REST API Endpoints
  app.get('/api/stats', (_req, res) => {
    const stats = getBankStats(duelManager.getOnlineCount(), duelManager.getOpenRooms().length);
    res.json(stats);
  });

  app.get('/api/leaderboard', (req, res) => {
    const entries = getLeaderboard({
      difficulty: typeof req.query.difficulty === 'string' ? req.query.difficulty : undefined,
      mode: typeof req.query.mode === 'string' ? req.query.mode : undefined,
      limit: req.query.limit ? Number(req.query.limit) : 50,
    });
    res.json({ entries });
  });

  app.delete('/api/leaderboard', (_req, res) => {
    clearLeaderboard();
    duelManager.broadcastLeaderboardUpdate();
    res.json({ ok: true });
  });

  app.get('/api/duel/rooms', (_req, res) => {
    res.json({
      rooms: duelManager.getOpenRooms(),
      onlinePlayers: duelManager.getOnlineCount(),
    });
  });

  app.post('/api/solo/start', (req, res) => {
    const playerName = sanitizePlayerName(req.body?.playerName);
    const difficulty = req.body?.difficulty as Difficulty;

    if (!playerName) {
      res.status(400).json({ error: 'Informe um nome de jogador válido (2 a 28 caracteres).' });
      return;
    }
    if (!VALID_DIFFICULTIES.has(difficulty)) {
      res.status(400).json({ error: 'Selecione um nível de dificuldade: fácil, médio ou difícil.' });
      return;
    }

    const rawExcludeIds: unknown = req.body?.excludeIds;
    const extraExcludeIds = Array.isArray(rawExcludeIds)
      ? rawExcludeIds
          .map((n) => Number(n))
          .filter((n) => Number.isInteger(n) && n > 0)
          .slice(0, 2000)
      : [];

    const { questions, cycleReset, unseenRemaining } = drawNonRepeatingQuestions({
      difficulty,
      count: 20,
      playerNames: [playerName],
      extraExcludeIds,
      persistHistory: true,
    });
    const sessionId = crypto.randomUUID();
    const session: SoloSession = {
      id: sessionId,
      playerName,
      difficulty,
      questions,
      answers: new Array(questions.length).fill(null),
      score: 0,
      correctCount: 0,
      startedAt: Date.now(),
      finished: false,
    };

    soloSessions.set(sessionId, session);

    res.json({
      sessionId,
      playerName,
      difficulty,
      cycleReset,
      unseenRemaining,
      questions: questions.map(toClientQuestion),
    });
  });

  app.post('/api/solo/answer', (req, res) => {
    const sessionId = typeof req.body?.sessionId === 'string' ? req.body.sessionId : '';
    const questionIndex = Number(req.body?.questionIndex);
    const selectedIndex = Number(req.body?.selectedIndex);
    const elapsedMs = Math.max(0, Math.min(Number(req.body?.elapsedMs) || 10000, 60000));

    const session = soloSessions.get(sessionId);
    if (!session || session.finished) {
      res.status(404).json({ error: 'Sessão de quiz não encontrada ou já encerrada.' });
      return;
    }
    if (!Number.isInteger(questionIndex) || questionIndex < 0 || questionIndex >= session.questions.length) {
      res.status(400).json({ error: 'Índice de questão inválido.' });
      return;
    }
    if (!Number.isInteger(selectedIndex) || selectedIndex < 0 || selectedIndex > 3) {
      res.status(400).json({ error: 'Opção selecionada inválida.' });
      return;
    }

    const q = session.questions[questionIndex];
    if (session.answers[questionIndex] !== null) {
      const prevSelected = session.answers[questionIndex]!;
      res.json({
        isCorrect: prevSelected === q.correctIndex,
        correctIndex: q.correctIndex,
        pointsEarned: 0,
        totalScore: session.score,
        correctCount: session.correctCount,
      });
      return;
    }

    session.answers[questionIndex] = selectedIndex;
    const isCorrect = selectedIndex === q.correctIndex;
    let pointsEarned = 0;

    if (isCorrect) {
      const speedBonus = elapsedMs <= 20000 ? Math.round((20000 - elapsedMs) / 400) : 0;
      pointsEarned = 100 + speedBonus;
      session.score += pointsEarned;
      session.correctCount += 1;
    }

    res.json({
      isCorrect,
      correctIndex: q.correctIndex,
      pointsEarned,
      totalScore: session.score,
      correctCount: session.correctCount,
    });
  });

  app.post('/api/solo/finish', (req, res) => {
    const sessionId = typeof req.body?.sessionId === 'string' ? req.body.sessionId : '';
    const session = soloSessions.get(sessionId);
    if (!session) {
      res.status(404).json({ error: 'Sessão de quiz não encontrada.' });
      return;
    }

    const durationMs = Date.now() - session.startedAt;
    let rank = 1;
    let savedEntry = null;

    if (!session.finished) {
      session.finished = true;
      savedEntry = insertLeaderboardScore({
        playerName: session.playerName,
        score: session.score,
        correctCount: session.correctCount,
        totalQuestions: session.questions.length,
        difficulty: session.difficulty,
        mode: 'solo',
        durationMs,
      });
      rank = getLeaderboardRank(savedEntry.id);
      duelManager.broadcastLeaderboardUpdate();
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

    res.json({
      playerName: session.playerName,
      difficulty: session.difficulty,
      score: session.score,
      correctCount: session.correctCount,
      totalQuestions: session.questions.length,
      durationMs,
      rank,
      reviewItems,
    });
  });

  // Vite / Static Middleware
  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  const PORT = Number(process.env.PORT) || 3000;
  server.listen(PORT, '0.0.0.0', () => {
    console.log(`[Server] Quiz Bíblico rodando na porta ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Erro ao iniciar servidor:', err);
  process.exit(1);
});
