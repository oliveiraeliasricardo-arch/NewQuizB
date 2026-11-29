export type Difficulty = 'facil' | 'medio' | 'dificil' | 'misto';

export type Testament = 'Antigo Testamento' | 'Novo Testamento';

export type QuestionCategory =
  | 'Pentateuco'
  | 'Históricos'
  | 'Poéticos & Sabedoria'
  | 'Profetas'
  | 'Evangelhos & Atos'
  | 'Epístolas'
  | 'Apocalipse & Profecia'
  | 'Doutrina Adventista';

export interface QuestionRecord {
  id: number;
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

export interface ClientQuestion {
  id: number;
  question: string;
  options: [string, string, string, string];
  difficulty: Difficulty;
  book: string;
  testament: Testament;
  category: QuestionCategory;
}

export interface ReviewItem {
  questionId: number;
  questionNumber: number;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  selectedIndex: number | null;
  opponentSelectedIndex?: number | null;
  winnerPlayerId?: string | null;
  winnerName?: string | null;
  isCorrect: boolean;
  book: string;
  testament: Testament;
  category: QuestionCategory;
  difficulty: Difficulty;
  reference: string;
  explanation: string;
}

export interface LeaderboardEntry {
  id: number;
  playerName: string;
  score: number;
  correctCount: number;
  totalQuestions: number;
  difficulty: Difficulty;
  mode: 'solo' | 'duel';
  durationMs: number;
  createdAt: string;
}

export interface BankStats {
  totalQuestions: number;
  byDifficulty: Record<Difficulty, number>;
  byTestament: Record<Testament, number>;
  byCategory: Record<string, number>;
  onlinePlayers: number;
  openDuelRooms: number;
}

export interface DuelPlayerSummary {
  id: string;
  name: string;
  score: number;
  points: number;
  correctCount: number;
  connected: boolean;
  lockedWrong: boolean;
  selectedIndex: number | null;
}

export interface DuelRoomSnapshot {
  roomCode: string;
  difficulty: Difficulty;
  status: 'WAITING' | 'COUNTDOWN' | 'PLAYING' | 'QUESTION_RESULT' | 'FINISHED';
  countdownSeconds: number;
  currentQuestionIndex: number;
  totalQuestions: number;
  currentQuestion: ClientQuestion | null;
  players: DuelPlayerSummary[];
  lastResolution: {
    questionIndex: number;
    correctIndex: number;
    winnerId: string | null;
    winnerName: string | null;
    timedOut: boolean;
    bothWrong: boolean;
  } | null;
  questionDeadlineAt: number | null;
  reviewItems: ReviewItem[] | null;
}

export interface OpenDuelRoomItem {
  roomCode: string;
  hostName: string;
  difficulty: Difficulty;
  createdAt: number;
}
