import crypto from 'crypto';
import type { WebSocket } from 'ws';
import type {
  Difficulty,
  DuelPlayerSummary,
  DuelRoomSnapshot,
  OpenDuelRoomItem,
  QuestionRecord,
  ReviewItem,
} from '../shared/types.ts';
import {
  drawNonRepeatingQuestions,
  getLeaderboard,
  insertLeaderboardScore,
  toClientQuestion,
} from './db.ts';

const QUESTION_TIMEOUT_MS = 25000;
const RESULT_PAUSE_MS = 2300;
const COUNTDOWN_SECONDS = 3;

interface InternalDuelPlayer {
  id: string;
  name: string;
  ws: WebSocket | null;
  score: number; // Pontuação total (pontos de ranking + bônus rapidez)
  points: number; // Pontos de duelo (1 ponto por questão ganha primeiro)
  correctCount: number;
  connected: boolean;
  lockedWrong: boolean;
  selectedIndex: number | null;
}

interface InternalQuestionLog {
  winnerPlayerId: string | null;
  winnerName: string | null;
  answersByPlayerId: Record<string, number | null>;
}

interface InternalDuelRoom {
  roomCode: string;
  difficulty: Difficulty;
  status: DuelRoomSnapshot['status'];
  countdownSeconds: number;
  questions: QuestionRecord[];
  currentQuestionIndex: number;
  players: InternalDuelPlayer[];
  questionLogs: InternalQuestionLog[];
  lastResolution: DuelRoomSnapshot['lastResolution'];
  questionStartedAt: number | null;
  questionDeadlineAt: number | null;
  matchStartedAt: number | null;
  createdAt: number;
  timers: {
    countdown?: NodeJS.Timeout;
    questionTimeout?: NodeJS.Timeout;
    advanceTimeout?: NodeJS.Timeout;
  };
  scoresPersisted: boolean;
  excludeIds: number[];
}

export class DuelManager {
  private rooms = new Map<string, InternalDuelRoom>();
  private socketToPlayer = new Map<WebSocket, { roomCode: string; playerId: string }>();
  private allClients = new Set<WebSocket>();

  public registerClient(ws: WebSocket): void {
    this.allClients.add(ws);
  }

  public unregisterClient(ws: WebSocket): void {
    this.allClients.delete(ws);
    const binding = this.socketToPlayer.get(ws);
    if (binding) {
      this.socketToPlayer.delete(ws);
      const room = this.rooms.get(binding.roomCode);
      if (room) {
        const player = room.players.find((p) => p.id === binding.playerId);
        if (player) {
          player.connected = false;
          player.ws = null;
          this.broadcastRoomState(room);
        }
        // Clean up empty waiting rooms
        if (room.players.every((p) => !p.connected) && room.status === 'WAITING') {
          this.clearRoomTimers(room);
          this.rooms.delete(room.roomCode);
          this.broadcastLobbyRooms();
        }
      }
    }
  }

  public getOnlineCount(): number {
    return this.allClients.size;
  }

  public getOpenRooms(): OpenDuelRoomItem[] {
    const list: OpenDuelRoomItem[] = [];
    for (const room of this.rooms.values()) {
      if (room.status === 'WAITING' && room.players.length === 1 && room.players[0].connected) {
        list.push({
          roomCode: room.roomCode,
          hostName: room.players[0].name,
          difficulty: room.difficulty,
          createdAt: room.createdAt,
        });
      }
    }
    return list.sort((a, b) => b.createdAt - a.createdAt);
  }

  public broadcastLeaderboardUpdate(): void {
    const leaderboard = getLeaderboard({ limit: 50 });
    this.broadcastAll({
      type: 'leaderboard:updated',
      leaderboard,
    });
  }

  public broadcastLobbyRooms(): void {
    this.broadcastAll({
      type: 'duel:lobby_updated',
      rooms: this.getOpenRooms(),
      onlinePlayers: this.allClients.size,
    });
  }

  public createRoom(
    ws: WebSocket,
    rawName: string,
    difficulty: Difficulty,
    rawExcludeIds?: number[]
  ): void {
    const name = this.sanitizeName(rawName);
    if (!name) {
      this.send(ws, { type: 'duel:error', message: 'Informe um nome válido (2 a 28 caracteres).' });
      return;
    }

    this.leaveCurrentRoom(ws);

    const excludeIds = Array.isArray(rawExcludeIds)
      ? rawExcludeIds.filter((n) => Number.isInteger(n) && n > 0).slice(0, 2000)
      : [];
    const roomCode = this.generateRoomCode();
    const { questions } = drawNonRepeatingQuestions({
      difficulty,
      count: 20,
      playerNames: [name],
      extraExcludeIds: excludeIds,
      persistHistory: false,
    });
    const playerId = crypto.randomUUID();

    const player: InternalDuelPlayer = {
      id: playerId,
      name,
      ws,
      score: 0,
      points: 0,
      correctCount: 0,
      connected: true,
      lockedWrong: false,
      selectedIndex: null,
    };

    const room: InternalDuelRoom = {
      roomCode,
      difficulty,
      status: 'WAITING',
      countdownSeconds: COUNTDOWN_SECONDS,
      questions,
      currentQuestionIndex: 0,
      players: [player],
      questionLogs: questions.map(() => ({
        winnerPlayerId: null,
        winnerName: null,
        answersByPlayerId: {},
      })),
      lastResolution: null,
      questionStartedAt: null,
      questionDeadlineAt: null,
      matchStartedAt: null,
      createdAt: Date.now(),
      timers: {},
      scoresPersisted: false,
      excludeIds,
    };

    this.rooms.set(roomCode, room);
    this.socketToPlayer.set(ws, { roomCode, playerId });

    this.send(ws, {
      type: 'duel:joined',
      playerId,
      room: this.toSnapshot(room),
    });
    this.broadcastLobbyRooms();
  }

  public joinRoom(
    ws: WebSocket,
    rawCode: string,
    rawName: string,
    rawExcludeIds?: number[]
  ): void {
    const name = this.sanitizeName(rawName);
    if (!name) {
      this.send(ws, { type: 'duel:error', message: 'Informe um nome válido (2 a 28 caracteres).' });
      return;
    }

    const roomCode = rawCode.trim().toUpperCase();
    const room = this.rooms.get(roomCode);
    if (!room) {
      this.send(ws, { type: 'duel:error', message: `Sala "${roomCode}" não encontrada.` });
      return;
    }

    if (room.players.length >= 2) {
      this.send(ws, { type: 'duel:error', message: 'Esta sala já está com os dois jogadores.' });
      return;
    }

    if (room.status !== 'WAITING') {
      this.send(ws, { type: 'duel:error', message: 'Esta partida já está em andamento.' });
      return;
    }

    this.leaveCurrentRoom(ws);

    const joinerExcludeIds = Array.isArray(rawExcludeIds)
      ? rawExcludeIds.filter((n) => Number.isInteger(n) && n > 0).slice(0, 2000)
      : [];
    const combinedExcludeIds = Array.from(new Set([...room.excludeIds, ...joinerExcludeIds]));

    const playerId = crypto.randomUUID();
    const player: InternalDuelPlayer = {
      id: playerId,
      name,
      ws,
      score: 0,
      points: 0,
      correctCount: 0,
      connected: true,
      lockedWrong: false,
      selectedIndex: null,
    };

    room.players.push(player);
    this.socketToPlayer.set(ws, { roomCode, playerId });

    // Draw 20 questions avoiding seen history for BOTH players and persist to both players' history
    const { questions: jointQuestions } = drawNonRepeatingQuestions({
      difficulty: room.difficulty,
      count: 20,
      playerNames: room.players.map((p) => p.name),
      extraExcludeIds: combinedExcludeIds,
      persistHistory: true,
    });
    room.questions = jointQuestions;
    room.excludeIds = combinedExcludeIds;
    room.questionLogs = jointQuestions.map(() => ({
      winnerPlayerId: null,
      winnerName: null,
      answersByPlayerId: {},
    }));

    this.send(ws, {
      type: 'duel:joined',
      playerId,
      room: this.toSnapshot(room),
    });

    this.startCountdown(room);
    this.broadcastLobbyRooms();
  }

  public handleAnswer(ws: WebSocket, questionIndex: number, selectedIndex: number): void {
    const binding = this.socketToPlayer.get(ws);
    if (!binding) return;

    const room = this.rooms.get(binding.roomCode);
    if (!room || room.status !== 'PLAYING') return;
    if (questionIndex !== room.currentQuestionIndex) return;
    if (!Number.isInteger(selectedIndex) || selectedIndex < 0 || selectedIndex > 3) return;

    const player = room.players.find((p) => p.id === binding.playerId);
    if (!player || player.lockedWrong || player.selectedIndex !== null) return;

    const q = room.questions[room.currentQuestionIndex];
    const log = room.questionLogs[room.currentQuestionIndex];
    if (!q || !log) return;

    player.selectedIndex = selectedIndex;
    log.answersByPlayerId[player.id] = selectedIndex;

    const isCorrect = selectedIndex === q.correctIndex;

    if (isCorrect) {
      // Primeiro a acertar ganha o ponto e avança para a próxima questão!
      const elapsedMs = room.questionStartedAt ? Date.now() - room.questionStartedAt : 5000;
      const speedBonus = Math.max(0, Math.round((QUESTION_TIMEOUT_MS - elapsedMs) / 500));
      player.points += 1;
      player.correctCount += 1;
      player.score += 100 + speedBonus;

      log.winnerPlayerId = player.id;
      log.winnerName = player.name;

      this.resolveCurrentQuestion(room, {
        questionIndex: room.currentQuestionIndex,
        correctIndex: q.correctIndex,
        winnerId: player.id,
        winnerName: player.name,
        timedOut: false,
        bothWrong: false,
      });
      return;
    }

    // Errou! Bloqueia este jogador nesta questão; se ambos errarem, revela a correta e pula
    player.lockedWrong = true;
    const allLockedWrong = room.players.every((p) => p.lockedWrong);

    if (allLockedWrong) {
      this.resolveCurrentQuestion(room, {
        questionIndex: room.currentQuestionIndex,
        correctIndex: q.correctIndex,
        winnerId: null,
        winnerName: null,
        timedOut: false,
        bothWrong: true,
      });
    } else {
      this.broadcastRoomState(room);
    }
  }

  public requestRematch(ws: WebSocket): void {
    const binding = this.socketToPlayer.get(ws);
    if (!binding) return;

    const room = this.rooms.get(binding.roomCode);
    if (!room || room.status !== 'FINISHED') return;
    if (room.players.filter((p) => p.connected).length < 2) {
      this.send(ws, {
        type: 'duel:error',
        message: 'O outro jogador desconectou. Crie uma nova sala para duelar.',
      });
      return;
    }

    this.clearRoomTimers(room);
    const prevIds = room.questions.map((q) => q.id);
    const mergedExclude = Array.from(new Set([...room.excludeIds, ...prevIds]));
    const { questions: freshQuestions } = drawNonRepeatingQuestions({
      difficulty: room.difficulty,
      count: 20,
      playerNames: room.players.map((p) => p.name),
      extraExcludeIds: mergedExclude,
      persistHistory: true,
    });
    room.questions = freshQuestions;
    room.excludeIds = mergedExclude;
    room.currentQuestionIndex = 0;
    room.lastResolution = null;
    room.scoresPersisted = false;
    room.questionLogs = freshQuestions.map(() => ({
      winnerPlayerId: null,
      winnerName: null,
      answersByPlayerId: {},
    }));
    for (const p of room.players) {
      p.score = 0;
      p.points = 0;
      p.correctCount = 0;
      p.lockedWrong = false;
      p.selectedIndex = null;
    }

    this.startCountdown(room);
  }

  public leaveCurrentRoom(ws: WebSocket): void {
    const binding = this.socketToPlayer.get(ws);
    if (!binding) return;
    this.socketToPlayer.delete(ws);

    const room = this.rooms.get(binding.roomCode);
    if (!room) return;

    const player = room.players.find((p) => p.id === binding.playerId);
    if (player) {
      player.connected = false;
      player.ws = null;
    }

    if (room.status === 'WAITING') {
      this.clearRoomTimers(room);
      this.rooms.delete(room.roomCode);
    } else {
      this.broadcastRoomState(room);
    }
    this.broadcastLobbyRooms();
  }

  private startCountdown(room: InternalDuelRoom): void {
    room.status = 'COUNTDOWN';
    room.countdownSeconds = COUNTDOWN_SECONDS;
    this.broadcastRoomState(room);

    room.timers.countdown = setInterval(() => {
      room.countdownSeconds -= 1;
      if (room.countdownSeconds <= 0) {
        if (room.timers.countdown) clearInterval(room.timers.countdown);
        room.matchStartedAt = Date.now();
        this.beginQuestion(room, 0);
      } else {
        this.broadcastRoomState(room);
      }
    }, 1000);
  }

  private beginQuestion(room: InternalDuelRoom, index: number): void {
    this.clearQuestionTimers(room);
    room.currentQuestionIndex = index;
    room.status = 'PLAYING';
    room.lastResolution = null;
    room.questionStartedAt = Date.now();
    room.questionDeadlineAt = room.questionStartedAt + QUESTION_TIMEOUT_MS;

    for (const p of room.players) {
      p.lockedWrong = false;
      p.selectedIndex = null;
    }

    this.broadcastRoomState(room);

    room.timers.questionTimeout = setTimeout(() => {
      if (room.status !== 'PLAYING' || room.currentQuestionIndex !== index) return;
      const q = room.questions[index];
      if (!q) return;
      this.resolveCurrentQuestion(room, {
        questionIndex: index,
        correctIndex: q.correctIndex,
        winnerId: null,
        winnerName: null,
        timedOut: true,
        bothWrong: false,
      });
    }, QUESTION_TIMEOUT_MS);
  }

  private resolveCurrentQuestion(
    room: InternalDuelRoom,
    resolution: NonNullable<DuelRoomSnapshot['lastResolution']>
  ): void {
    this.clearQuestionTimers(room);
    room.status = 'QUESTION_RESULT';
    room.lastResolution = resolution;
    room.questionDeadlineAt = null;
    this.broadcastRoomState(room);

    room.timers.advanceTimeout = setTimeout(() => {
      const nextIdx = room.currentQuestionIndex + 1;
      if (nextIdx >= room.questions.length) {
        this.finishMatch(room);
      } else {
        this.beginQuestion(room, nextIdx);
      }
    }, RESULT_PAUSE_MS);
  }

  private finishMatch(room: InternalDuelRoom): void {
    this.clearRoomTimers(room);
    room.status = 'FINISHED';
    room.questionDeadlineAt = null;

    if (!room.scoresPersisted) {
      room.scoresPersisted = true;
      const durationMs = room.matchStartedAt ? Date.now() - room.matchStartedAt : 60000;
      for (const p of room.players) {
        insertLeaderboardScore({
          playerName: p.name,
          score: p.score,
          correctCount: p.points,
          totalQuestions: room.questions.length,
          difficulty: room.difficulty,
          mode: 'duel',
          durationMs,
        });
      }
      this.broadcastLeaderboardUpdate();
    }

    this.broadcastRoomState(room);
  }

  private clearQuestionTimers(room: InternalDuelRoom): void {
    if (room.timers.questionTimeout) {
      clearTimeout(room.timers.questionTimeout);
      room.timers.questionTimeout = undefined;
    }
    if (room.timers.advanceTimeout) {
      clearTimeout(room.timers.advanceTimeout);
      room.timers.advanceTimeout = undefined;
    }
  }

  private clearRoomTimers(room: InternalDuelRoom): void {
    if (room.timers.countdown) {
      clearInterval(room.timers.countdown);
      room.timers.countdown = undefined;
    }
    this.clearQuestionTimers(room);
  }

  private toSnapshot(room: InternalDuelRoom): DuelRoomSnapshot {
    const q = room.questions[room.currentQuestionIndex];
    const playersSummary: DuelPlayerSummary[] = room.players.map((p) => ({
      id: p.id,
      name: p.name,
      score: p.score,
      points: p.points,
      correctCount: p.correctCount,
      connected: p.connected,
      lockedWrong: p.lockedWrong,
      selectedIndex: p.selectedIndex,
    }));

    let reviewItems: ReviewItem[] | null = null;
    if (room.status === 'FINISHED') {
      reviewItems = room.questions.map((item, idx) => {
        const log = room.questionLogs[idx];
        return {
          questionId: item.id,
          questionNumber: idx + 1,
          question: item.question,
          options: item.options,
          correctIndex: item.correctIndex,
          selectedIndex: null,
          winnerPlayerId: log?.winnerPlayerId ?? null,
          winnerName: log?.winnerName ?? null,
          isCorrect: log?.winnerPlayerId !== null,
          book: item.book,
          testament: item.testament,
          category: item.category,
          difficulty: item.difficulty,
          reference: item.reference,
          explanation: item.explanation,
        };
      });
    }

    return {
      roomCode: room.roomCode,
      difficulty: room.difficulty,
      status: room.status,
      countdownSeconds: room.countdownSeconds,
      currentQuestionIndex: room.currentQuestionIndex,
      totalQuestions: room.questions.length,
      currentQuestion: q && room.status !== 'WAITING' && room.status !== 'FINISHED' ? toClientQuestion(q) : null,
      players: playersSummary,
      lastResolution: room.lastResolution,
      questionDeadlineAt: room.questionDeadlineAt,
      reviewItems,
    };
  }

  private broadcastRoomState(room: InternalDuelRoom): void {
    const baseSnapshot = this.toSnapshot(room);
    for (const player of room.players) {
      if (!player.ws || player.ws.readyState !== 1) continue;

      // Personalize review items with each player's own selectedIndex and opponent's selectedIndex
      let personalizedReview = baseSnapshot.reviewItems;
      if (baseSnapshot.status === 'FINISHED' && baseSnapshot.reviewItems) {
        const opponent = room.players.find((p) => p.id !== player.id);
        personalizedReview = baseSnapshot.reviewItems.map((rev, idx) => {
          const log = room.questionLogs[idx];
          const myAns = log?.answersByPlayerId[player.id] ?? null;
          const oppAns = opponent ? (log?.answersByPlayerId[opponent.id] ?? null) : null;
          return {
            ...rev,
            selectedIndex: myAns,
            opponentSelectedIndex: oppAns,
            isCorrect: log?.winnerPlayerId === player.id,
          };
        });
      }

      this.send(player.ws, {
        type: 'duel:state',
        room: {
          ...baseSnapshot,
          reviewItems: personalizedReview,
        },
      });
    }
  }

  private broadcastAll(payload: unknown): void {
    const serialized = JSON.stringify(payload);
    for (const client of this.allClients) {
      if (client.readyState === 1) {
        client.send(serialized);
      }
    }
  }

  private send(ws: WebSocket, payload: unknown): void {
    if (ws.readyState === 1) {
      ws.send(JSON.stringify(payload));
    }
  }

  private generateRoomCode(): string {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    do {
      code = '';
      for (let i = 0; i < 6; i++) {
        code += chars[crypto.randomInt(0, chars.length)];
      }
    } while (this.rooms.has(code));
    return code;
  }

  private sanitizeName(raw: string): string | null {
    if (typeof raw !== 'string') return null;
    const clean = raw.replace(/\s+/g, ' ').trim();
    if (clean.length < 2 || clean.length > 28) return null;
    return clean;
  }
}
