import { useCallback, useEffect, useRef, useState } from 'react';
import type {
  Difficulty,
  DuelRoomSnapshot,
  LeaderboardEntry,
  OpenDuelRoomItem,
} from '../../shared/types.ts';
import { getLocalLeaderboard } from '../utils/offlineEngine.ts';
import { getWebSocketUrl, shouldUseStandaloneOffline } from '../utils/quizApi.ts';

interface SocketState {
  connected: boolean;
  leaderboard: LeaderboardEntry[];
  openRooms: OpenDuelRoomItem[];
  onlinePlayers: number;
  duelRoom: DuelRoomSnapshot | null;
  myPlayerId: string | null;
  duelError: string | null;
}

export function useQuizSocket() {
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimerRef = useRef<number | null>(null);
  const mountedRef = useRef(true);

  const [state, setState] = useState<SocketState>(() => ({
    connected: false,
    leaderboard: shouldUseStandaloneOffline() ? getLocalLeaderboard() : [],
    openRooms: [],
    onlinePlayers: shouldUseStandaloneOffline() ? 1 : 0,
    duelRoom: null,
    myPlayerId: null,
    duelError: null,
  }));

  const connect = useCallback(() => {
    if (!mountedRef.current || shouldUseStandaloneOffline()) return;
    const wsUrl = getWebSocketUrl();

    try {
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        if (!mountedRef.current) return;
        setState((prev) => ({ ...prev, connected: true, duelError: null }));
      };

      ws.onmessage = (event) => {
        if (!mountedRef.current) return;
        try {
          const msg = JSON.parse(event.data as string) as Record<string, unknown>;
          switch (msg.type) {
            case 'init': {
              setState((prev) => ({
                ...prev,
                leaderboard: (msg.leaderboard as LeaderboardEntry[]) ?? prev.leaderboard,
                openRooms: (msg.rooms as OpenDuelRoomItem[]) ?? prev.openRooms,
                onlinePlayers: Number(msg.onlinePlayers ?? prev.onlinePlayers),
              }));
              break;
            }
            case 'leaderboard:updated': {
              setState((prev) => ({
                ...prev,
                leaderboard: (msg.leaderboard as LeaderboardEntry[]) ?? prev.leaderboard,
              }));
              break;
            }
            case 'duel:lobby_updated': {
              setState((prev) => ({
                ...prev,
                openRooms: (msg.rooms as OpenDuelRoomItem[]) ?? prev.openRooms,
                onlinePlayers: Number(msg.onlinePlayers ?? prev.onlinePlayers),
              }));
              break;
            }
            case 'duel:joined': {
              setState((prev) => ({
                ...prev,
                myPlayerId: String(msg.playerId ?? ''),
                duelRoom: msg.room as DuelRoomSnapshot,
                duelError: null,
              }));
              break;
            }
            case 'duel:state': {
              setState((prev) => ({
                ...prev,
                duelRoom: msg.room as DuelRoomSnapshot,
              }));
              break;
            }
            case 'duel:error': {
              setState((prev) => ({
                ...prev,
                duelError: String(msg.message ?? 'Erro na sala de duelo.'),
              }));
              break;
            }
          }
        } catch {
          // Ignore invalid JSON frames
        }
      };

      ws.onclose = () => {
        if (!mountedRef.current) return;
        setState((prev) => ({ ...prev, connected: false }));
        reconnectTimerRef.current = window.setTimeout(() => {
          connect();
        }, 2000);
      };

      ws.onerror = () => {
        ws.close();
      };
    } catch {
      reconnectTimerRef.current = window.setTimeout(() => {
        connect();
      }, 2500);
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    connect();

    const pingInterval = window.setInterval(() => {
      if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
        wsRef.current.send(JSON.stringify({ type: 'ping' }));
      }
    }, 25000);

    return () => {
      mountedRef.current = false;
      window.clearInterval(pingInterval);
      if (reconnectTimerRef.current) {
        window.clearTimeout(reconnectTimerRef.current);
      }
      wsRef.current?.close();
    };
  }, [connect]);

  const sendAction = useCallback((payload: Record<string, unknown>) => {
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(payload));
      return true;
    }
    setState((prev) => ({
      ...prev,
      duelError: 'Reconectando ao servidor em tempo real. Tente novamente em instantes.',
    }));
    return false;
  }, []);

  const createDuelRoom = useCallback(
    (playerName: string, difficulty: Difficulty, excludeIds?: number[]) => {
      setState((prev) => ({ ...prev, duelError: null }));
      sendAction({ type: 'duel:create', playerName, difficulty, excludeIds });
    },
    [sendAction]
  );

  const joinDuelRoom = useCallback(
    (roomCode: string, playerName: string, excludeIds?: number[]) => {
      setState((prev) => ({ ...prev, duelError: null }));
      sendAction({ type: 'duel:join', roomCode, playerName, excludeIds });
    },
    [sendAction]
  );

  const submitDuelAnswer = useCallback(
    (questionIndex: number, selectedIndex: number) => {
      sendAction({ type: 'duel:answer', questionIndex, selectedIndex });
    },
    [sendAction]
  );

  const requestRematch = useCallback(() => {
    sendAction({ type: 'duel:rematch' });
  }, [sendAction]);

  const leaveDuelRoom = useCallback(() => {
    sendAction({ type: 'duel:leave' });
    setState((prev) => ({ ...prev, duelRoom: null, myPlayerId: null, duelError: null }));
  }, [sendAction]);

  const clearDuelError = useCallback(() => {
    setState((prev) => ({ ...prev, duelError: null }));
  }, []);

  const clearLocalLeaderboard = useCallback(() => {
    setState((prev) => ({ ...prev, leaderboard: [] }));
  }, []);

  const refreshLocalLeaderboard = useCallback(() => {
    if (shouldUseStandaloneOffline() || !wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) {
      setState((prev) => ({
        ...prev,
        leaderboard: getLocalLeaderboard(),
      }));
    }
  }, []);

  return {
    ...state,
    createDuelRoom,
    joinDuelRoom,
    submitDuelAnswer,
    requestRematch,
    leaveDuelRoom,
    clearDuelError,
    clearLocalLeaderboard,
    refreshLocalLeaderboard,
  };
}
