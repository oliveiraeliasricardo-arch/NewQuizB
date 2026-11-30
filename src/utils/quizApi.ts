import type {
  BankStats,
  ClientQuestion,
  Difficulty,
  ReviewItem,
} from '../../shared/types.ts';
import {
  answerOfflineSoloQuestion,
  clearLocalLeaderboardStorage,
  finishOfflineSoloSession,
  getOfflineStats,
  startOfflineSoloSession,
} from './offlineEngine.ts';

interface CapacitorWindow {
  Capacitor?: {
    isNativePlatform?: () => boolean;
  };
}

export function isNativeApp(): boolean {
  if (typeof window === 'undefined') return false;
  const cap = (window as unknown as CapacitorWindow).Capacitor;
  return Boolean(cap?.isNativePlatform?.());
}

export function getConfiguredServerUrl(): string {
  const raw = import.meta.env.VITE_SERVER_URL as string | undefined;
  return typeof raw === 'string' ? raw.trim().replace(/\/+$/, '') : '';
}

export function shouldUseStandaloneOffline(): boolean {
  return isNativeApp() && !getConfiguredServerUrl();
}

function apiUrl(path: string): string {
  const base = getConfiguredServerUrl();
  return base ? `${base}${path}` : path;
}

export function getWebSocketUrl(): string {
  const base = getConfiguredServerUrl();
  if (base) {
    return `${base.replace(/^http:/i, 'ws:').replace(/^https:/i, 'wss:')}/ws`;
  }
  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  return `${protocol}//${window.location.host}/ws`;
}

export async function fetchBankStats(): Promise<BankStats> {
  if (shouldUseStandaloneOffline()) {
    return getOfflineStats();
  }
  try {
    const res = await fetch(apiUrl('/api/stats'));
    if (res.ok) {
      return (await res.json()) as BankStats;
    }
  } catch {
    // Fall back to embedded question bank when server is unreachable
  }
  return getOfflineStats();
}

export interface SoloStartResponse {
  sessionId: string;
  playerName: string;
  difficulty: Difficulty;
  cycleReset: boolean;
  unseenRemaining: number;
  questions: ClientQuestion[];
}

export async function startSoloQuiz(params: {
  playerName: string;
  difficulty: Difficulty;
  excludeIds: number[];
}): Promise<SoloStartResponse> {
  if (shouldUseStandaloneOffline()) {
    return startOfflineSoloSession(params.playerName, params.difficulty, params.excludeIds);
  }
  try {
    const res = await fetch(apiUrl('/api/solo/start'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    if (res.ok) {
      return (await res.json()) as SoloStartResponse;
    }
    if (res.status >= 400 && res.status < 500 && res.status !== 404) {
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      throw new Error(data.error || 'Não foi possível iniciar o quiz.');
    }
  } catch (err) {
    if (err instanceof Error && err.message && !err.message.includes('Failed to fetch')) {
      throw err;
    }
  }
  return startOfflineSoloSession(params.playerName, params.difficulty, params.excludeIds);
}

export interface SoloAnswerResponse {
  isCorrect: boolean;
  correctIndex: number;
  pointsEarned: number;
  totalScore: number;
  correctCount: number;
}

export async function submitSoloAnswer(params: {
  sessionId: string;
  questionIndex: number;
  selectedIndex: number;
  elapsedMs: number;
}): Promise<SoloAnswerResponse> {
  if (params.sessionId.startsWith('offline-')) {
    return answerOfflineSoloQuestion(
      params.sessionId,
      params.questionIndex,
      params.selectedIndex,
      params.elapsedMs
    );
  }
  const res = await fetch(apiUrl('/api/solo/answer'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Erro ao registrar resposta.');
  }
  return data as SoloAnswerResponse;
}

export interface SoloFinishResponse {
  playerName: string;
  difficulty: Difficulty;
  score: number;
  correctCount: number;
  totalQuestions: number;
  durationMs: number;
  rank: number;
  reviewItems: ReviewItem[];
}

export async function finishSoloQuiz(sessionId: string): Promise<SoloFinishResponse> {
  if (sessionId.startsWith('offline-')) {
    return finishOfflineSoloSession(sessionId);
  }
  const res = await fetch(apiUrl('/api/solo/finish'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sessionId }),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Erro ao finalizar quiz.');
  }
  return data as SoloFinishResponse;
}

export async function clearLeaderboardRequest(): Promise<void> {
  clearLocalLeaderboardStorage();
  if (shouldUseStandaloneOffline()) {
    return;
  }
  try {
    const res = await fetch(apiUrl('/api/leaderboard'), { method: 'DELETE' });
    if (!res.ok && res.status !== 404) {
      throw new Error('Não foi possível zerar o placar agora.');
    }
  } catch (err) {
    if (isNativeApp()) return;
    throw err;
  }
}
