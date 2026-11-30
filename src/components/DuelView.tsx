import {
  Check,
  CheckCircle2,
  Copy,
  RotateCcw,
  Swords,
  Trophy,
  Users,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import React, { useEffect, useRef, useState } from 'react';
import type {
  Difficulty,
  DuelRoomSnapshot,
  OpenDuelRoomItem,
} from '../../shared/types.ts';
import {
  DIFFICULTY_DESCRIPTIONS,
  DIFFICULTY_LABELS,
  OPTION_LETTERS,
} from '../utils/labels.ts';
import type { PlayerTitleId } from '../utils/playerTitles.ts';
import { shouldUseStandaloneOffline } from '../utils/quizApi.ts';
import {
  getAllSeenQuestionIds,
  getSeenQuestionIds,
  markQuestionsSeen,
} from '../utils/seenQuestions.ts';
import { playTone } from '../utils/sound.ts';
import { CelebrationCanvas } from './CelebrationCanvas.tsx';
import { QuizReviewPanel } from './QuizReviewPanel.tsx';
import { TitleEmblemIcon } from './TitleEmblemIcon.tsx';

interface DuelViewProps {
  initialPlayerName: string;
  playerTitle: PlayerTitleId;
  initialDifficulty: Difficulty;
  initialJoinCode?: string;
  connected: boolean;
  onlinePlayers: number;
  openRooms: OpenDuelRoomItem[];
  duelRoom: DuelRoomSnapshot | null;
  myPlayerId: string | null;
  duelError: string | null;
  muted: boolean;
  onToggleMute: () => void;
  onPlayerNameChange: (name: string) => void;
  onCreateRoom: (playerName: string, difficulty: Difficulty, excludeIds?: number[]) => void;
  onJoinRoom: (roomCode: string, playerName: string, excludeIds?: number[]) => void;
  onSubmitAnswer: (questionIndex: number, selectedIndex: number) => void;
  onRematch: () => void;
  onLeaveRoom: () => void;
  onClearError: () => void;
  onGoLeaderboard: () => void;
  onGoHome: () => void;
}

export const DuelView: React.FC<DuelViewProps> = ({
  initialPlayerName,
  playerTitle,
  initialDifficulty,
  initialJoinCode = '',
  connected,
  onlinePlayers,
  openRooms,
  duelRoom,
  myPlayerId,
  duelError,
  muted,
  onToggleMute,
  onPlayerNameChange,
  onCreateRoom,
  onJoinRoom,
  onSubmitAnswer,
  onRematch,
  onLeaveRoom,
  onClearError,
  onGoLeaderboard,
  onGoHome,
}) => {
  const [playerName, setPlayerName] = useState(initialPlayerName);
  const [difficulty, setDifficulty] = useState<Difficulty>(initialDifficulty);
  const [joinCode, setJoinCode] = useState(initialJoinCode);
  const [copiedLink, setCopiedLink] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(25);

  const prevResolutionIdxRef = useRef<number | null>(null);
  const prevCountdownRef = useRef<number | null>(null);
  const prevStatusRef = useRef<string | null>(null);
  const prevLockedWrongRef = useRef<boolean>(false);
  const lastTickSecRef = useRef<number | null>(null);

  useEffect(() => {
    setPlayerName(initialPlayerName);
  }, [initialPlayerName]);

  useEffect(() => {
    if (initialJoinCode) {
      setJoinCode(initialJoinCode.toUpperCase());
    }
  }, [initialJoinCode]);

  // Record seen duel question IDs locally as each question appears
  useEffect(() => {
    if (duelRoom?.currentQuestion) {
      markQuestionsSeen(duelRoom.difficulty, [duelRoom.currentQuestion.id]);
    }
  }, [duelRoom?.currentQuestion?.id, duelRoom?.difficulty]);

  // Countdown bar & urgent last-5s ticks for active question
  useEffect(() => {
    if (!duelRoom || duelRoom.status !== 'PLAYING' || !duelRoom.questionDeadlineAt) {
      lastTickSecRef.current = null;
      return;
    }
    const updateTimer = () => {
      const remaining = Math.max(
        0,
        Math.ceil((duelRoom.questionDeadlineAt! - Date.now()) / 1000)
      );
      setSecondsLeft(remaining);
      if (remaining > 0 && remaining <= 5 && lastTickSecRef.current !== remaining) {
        lastTickSecRef.current = remaining;
        playTone('tick', muted);
      }
    };
    updateTimer();
    const id = window.setInterval(updateTimer, 250);
    return () => window.clearInterval(id);
  }, [duelRoom?.status, duelRoom?.questionDeadlineAt, duelRoom?.currentQuestionIndex, muted]);

  // Audio cues for Countdown, Start, Wrong Attempt, Round Resolution, and Match End
  useEffect(() => {
    if (!duelRoom) {
      prevResolutionIdxRef.current = null;
      prevCountdownRef.current = null;
      prevStatusRef.current = null;
      prevLockedWrongRef.current = false;
      return;
    }

    const mePlayer = duelRoom.players.find((p) => p.id === myPlayerId);
    const isNowLockedWrong = Boolean(mePlayer?.lockedWrong);
    if (isNowLockedWrong && !prevLockedWrongRef.current && duelRoom.status === 'PLAYING') {
      playTone('wrong', muted);
    }
    prevLockedWrongRef.current = isNowLockedWrong;

    if (
      duelRoom.status === 'COUNTDOWN' &&
      prevCountdownRef.current !== duelRoom.countdownSeconds
    ) {
      prevCountdownRef.current = duelRoom.countdownSeconds;
      playTone('countdown', muted);
    }

    if (prevStatusRef.current === 'COUNTDOWN' && duelRoom.status === 'PLAYING') {
      playTone('start', muted);
    }
    prevStatusRef.current = duelRoom.status;

    if (
      duelRoom.status === 'QUESTION_RESULT' &&
      duelRoom.lastResolution &&
      prevResolutionIdxRef.current !== duelRoom.lastResolution.questionIndex
    ) {
      prevResolutionIdxRef.current = duelRoom.lastResolution.questionIndex;
      if (duelRoom.lastResolution.winnerId === myPlayerId) {
        playTone('duel_point', muted);
      } else if (duelRoom.lastResolution.winnerId) {
        playTone('duel_lost', muted);
      } else {
        playTone('wrong', muted);
      }
    } else if (duelRoom.status === 'FINISHED' && prevResolutionIdxRef.current !== 999) {
      prevResolutionIdxRef.current = 999;
      playTone('win', muted);
    }
  }, [duelRoom, myPlayerId, muted]);

  // Keyboard shortcuts (1-4 / A-D) during active duel questions
  useEffect(() => {
    if (!duelRoom || duelRoom.status !== 'PLAYING') return;
    const meActive = duelRoom.players.find((p) => p.id === myPlayerId) ?? duelRoom.players[0];
    if (meActive?.lockedWrong) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      const key = e.key.toLowerCase();
      const keyMap: Record<string, number> = {
        '1': 0,
        a: 0,
        '2': 1,
        b: 1,
        '3': 2,
        c: 2,
        '4': 3,
        d: 3,
      };
      if (key in keyMap) {
        e.preventDefault();
        onSubmitAnswer(duelRoom.currentQuestionIndex, keyMap[key]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [duelRoom, myPlayerId, onSubmitAnswer]);

  const handleCopyInviteLink = async (roomCode: string) => {
    playTone('click', muted);
    const url = `${window.location.origin}/?duel=${roomCode}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setCopiedLink(false);
    }
  };

  // 1. LOBBY VIEW (Not in a room yet)
  if (!duelRoom) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-5xl mx-auto px-4 sm:px-6 py-10"
      >
        <div className="pb-6 border-b border-[#4E2E14] flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#4A280E] border border-[#7C481E] shrink-0 hidden sm:flex items-center justify-center shadow-sm">
              <Swords className="w-6 h-6 text-[#FDCB35]" />
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-[#CBB290] mb-1.5">
                <span
                  className={`w-2 h-2 rounded-full ${
                    connected ? 'bg-[#34D399]' : 'bg-[#FBBF24]'
                  }`}
                  aria-hidden="true"
                />
                <span>
                  {connected
                    ? `Servidor de Duelo Online · ${onlinePlayers} ${
                        onlinePlayers === 1 ? 'jogador conectado' : 'jogadores conectados'
                      }`
                    : shouldUseStandaloneOffline()
                      ? 'Modo aplicativo offline — o Duelo 1×1 requer conexão com servidor online'
                      : 'Conectando ao servidor em tempo real...'}
                </span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#FAF2E1] [text-wrap:balance]">
                Duelo Bíblico 1×1
              </h1>
              <p className="text-sm sm:text-base text-[#CBB290] mt-1 max-w-2xl">
                Dois jogadores respondem simultaneamente às mesmas 20 questões. Quem acertar primeiro garante o ponto e avança imediatamente para a próxima pergunta.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 self-start md:self-auto shrink-0">
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? 'Ativar sons' : 'Silenciar sons'}
              className="p-2.5 rounded-xl border border-[#593517] bg-[#2D190B] text-[#C8AE8C] hover:text-[#FDCB35] cursor-pointer transition-colors"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => {
                playTone('click', muted);
                onGoHome();
              }}
              className="px-4 py-2.5 text-sm font-semibold rounded-xl border border-[#5F3A1A] bg-[#2D190B] text-[#F2DEC0] hover:border-[#F59E0B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              ← Voltar ao Início
            </button>
          </div>
        </div>

        {/* Player Name Input shared for Create or Join */}
        <div className="mt-8 surface-card rounded-3xl p-6">
          <div className="flex items-center justify-between gap-3 mb-2">
            <label
              htmlFor="duel-player-name"
              className="block text-sm font-semibold text-[#FAF0DC]"
            >
              Seu Nome de Jogador no Duelo
            </label>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#C8AE8C]">
              <TitleEmblemIcon titleId={playerTitle} className="w-3.5 h-3.5" />
            </span>
          </div>
          <input
            id="duel-player-name"
            type="text"
            maxLength={28}
            value={playerName}
            onChange={(e) => {
              setPlayerName(e.target.value);
              onPlayerNameChange(e.target.value);
              if (duelError) onClearError();
            }}
            placeholder="Digite seu nome (ex.: Daniel Mendes)"
            className="w-full max-w-md px-4 py-3 text-base sanctuary-input rounded-2xl transition-all"
          />

          {duelError && (
            <div
              role="alert"
              className="mt-4 p-3.5 rounded-xl bg-[#3A1417] border border-[#EF4444]/50 text-sm text-[#FCA5A5]"
            >
              {duelError}
            </div>
          )}
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* Create Duel Room */}
          <div className="surface-card rounded-3xl overflow-hidden">
            <div
              className="h-1 w-full bg-gradient-to-r from-[#593517] via-[#F59E0B] to-[#593517]"
              aria-hidden="true"
            />
            <div className="p-6">
              <div className="flex items-center gap-2.5 mb-2">
                <Swords className="w-5 h-5 text-[#F59E0B]" />
                <h2 className="font-display text-xl font-bold text-[#FAF2E1]">
                  Criar Nova Sala de Duelo
                </h2>
              </div>
              <p className="text-sm text-[#CBB290] mb-5">
                Escolha o nível das 20 questões e envie o código ou link para seu adversário.
              </p>

              <div className="space-y-2.5 mb-6">
                {(['facil', 'medio', 'dificil', 'misto'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => {
                      playTone('click', muted);
                      setDifficulty(lvl);
                    }}
                    className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                      difficulty === lvl
                        ? 'border-[#F59E0B] bg-[#4B280E] ring-1 ring-[#F59E0B]/35'
                        : 'border-[#593517] bg-[#331C0C] hover:border-[#8E5625]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-sm text-[#FAF2E1]">
                        Nível {DIFFICULTY_LABELS[lvl]}
                      </span>
                      {difficulty === lvl && (
                        <CheckCircle2 className="w-4 h-4 text-[#FDCB35] shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-[#CBB290] mt-0.5">
                      {DIFFICULTY_DESCRIPTIONS[lvl]}
                    </p>
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  playTone('click', muted);
                  onCreateRoom(playerName, difficulty, getSeenQuestionIds(difficulty));
                }}
                className="w-full py-3.5 px-5 rounded-2xl gold-cta font-bold text-sm transition-all cursor-pointer"
              >
                Criar Sala e Aguardar Oponente
              </button>
            </div>
          </div>

          {/* Join by Code or Open Lobby */}
          <div className="surface-card rounded-3xl overflow-hidden">
            <div
              className="h-1 w-full bg-gradient-to-r from-[#A94A18] via-[#F59E0B] to-[#A94A18]"
              aria-hidden="true"
            />
            <div className="p-6 space-y-6">
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <Users className="w-5 h-5 text-[#F59E0B]" />
                  <h2 className="font-display text-xl font-bold text-[#FAF2E1]">
                    Entrar em uma Sala
                  </h2>
                </div>
                <p className="text-sm text-[#CBB290] mb-4">
                  Digite o código de 6 dígitos compartilhado ou escolha uma sala aberta abaixo.
                </p>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    playTone('click', muted);
                    onJoinRoom(joinCode, playerName, getAllSeenQuestionIds());
                  }}
                  className="flex items-center gap-3"
                >
                  <input
                    type="text"
                    maxLength={6}
                    value={joinCode}
                    onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                    placeholder="CÓDIGO (ex: A7K92M)"
                    className="flex-1 px-4 py-3 font-mono uppercase tracking-widest text-base sanctuary-input rounded-2xl"
                  />
                  <button
                    type="submit"
                    className="px-5 py-3 rounded-2xl copper-cta font-semibold text-sm transition-all cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Entrar
                  </button>
                </form>
              </div>

              <div className="pt-5 border-t border-[#4E2E14]">
                <h3 className="text-sm font-semibold text-[#FAF0DC] mb-3">
                  Salas Abertas Aguardando Adversário ({openRooms.length})
                </h3>

                {openRooms.length === 0 ? (
                  <div className="py-7 px-4 rounded-2xl bg-[#201106] border border-dashed border-[#593517] text-center text-sm text-[#B89872]">
                    Nenhuma sala aberta no momento. Crie uma sala ao lado ou abra uma segunda aba para duelar!
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {openRooms.map((rm) => (
                      <div
                        key={rm.roomCode}
                        className="flex items-center justify-between gap-4 p-3.5 rounded-2xl border border-[#593517] bg-[#331C0C]"
                      >
                        <div>
                          <div className="font-semibold text-sm text-[#FAF2E1]">
                            {rm.hostName}
                          </div>
                          <div className="text-xs text-[#CBB290] mt-0.5">
                            Código{' '}
                            <span className="font-mono font-semibold text-[#FDCB35]">
                              {rm.roomCode}
                            </span>
                            <span aria-hidden="true"> · </span>
                            Nível {DIFFICULTY_LABELS[rm.difficulty]}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            playTone('click', muted);
                            onJoinRoom(rm.roomCode, playerName, getSeenQuestionIds(rm.difficulty));
                          }}
                          className="px-4 py-2 rounded-xl gold-cta text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0"
                        >
                          Desafiar
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  const me = duelRoom.players.find((p) => p.id === myPlayerId) ?? duelRoom.players[0];
  const opponent = duelRoom.players.find((p) => p.id !== myPlayerId);

  // 2. WAITING FOR OPPONENT
  if (duelRoom.status === 'WAITING') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-2xl mx-auto px-4 sm:px-6 py-12"
      >
        <div className="surface-card rounded-3xl overflow-hidden text-center">
          <div className="sapphire-panel p-8 text-[#FAF0DC]">
            <div className="w-16 h-16 rounded-2xl border border-[#F59E0B]/40 bg-[#4A280E] mx-auto mb-4 shadow-md flex items-center justify-center">
              <Swords className="w-8 h-8 text-[#FDCB35]" />
            </div>
            <div className="text-xs font-medium text-[#D6C1A6] mb-1.5">
              Sala de Duelo Criada · Nível {DIFFICULTY_LABELS[duelRoom.difficulty]} · 20 Questões
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#FAF2E1]">
              Aguardando o Segundo Jogador
            </h1>
            <p className="text-sm text-[#DFCCB3] mt-2 max-w-md mx-auto">
              Compartilhe o código abaixo ou copie o link direto para que seu adversário entre na mesma partida.
            </p>
          </div>

          <div className="p-8 bg-[#271509]">
            <div className="mb-7 py-5 px-8 rounded-2xl bg-[#341C0C] border border-[#6E421B] inline-block">
              <div className="text-xs font-medium text-[#C8AE8C] mb-1">Código da Sala</div>
              <div className="font-mono text-4xl font-bold tracking-[0.22em] text-[#FDCB35]">
                {duelRoom.roomCode}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => handleCopyInviteLink(duelRoom.roomCode)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl gold-cta text-sm font-bold transition-all cursor-pointer"
              >
                {copiedLink ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copiedLink ? 'Link de Convite Copiado!' : 'Copiar Link do Duelo'}
              </button>
              <button
                type="button"
                onClick={onLeaveRoom}
                className="px-4 py-2.5 rounded-xl border border-[#5F3A1A] bg-[#2D190B] text-sm font-semibold text-[#CBB290] hover:text-[#FCA5A5] transition-colors cursor-pointer"
              >
                Cancelar Sala
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  // 3. COUNTDOWN
  if (duelRoom.status === 'COUNTDOWN') {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
        <div className="sapphire-panel rounded-3xl border border-[#6E421B] p-8 sm:p-10 text-center text-[#FAF0DC]">
          <div className="w-16 h-16 rounded-2xl border border-[#F59E0B]/40 bg-[#4A280E] mx-auto mb-4 shadow-md flex items-center justify-center">
            <Swords className="w-7 h-7 text-[#FDCB35]" />
          </div>
          <div className="text-xs font-medium text-[#D6C1A6] mb-2">
            Sala {duelRoom.roomCode} · Nível {DIFFICULTY_LABELS[duelRoom.difficulty]}
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#FAF2E1]">
            {me?.name} <span className="text-[#FDCB35]">×</span> {opponent?.name}
          </h2>
          <p className="text-sm text-[#DFCCB3] mt-2">
            As mesmas 20 questões vão começar. Quem acertar primeiro ganha o ponto e avança!
          </p>
          <AnimatePresence mode="wait">
            <motion.div
              key={duelRoom.countdownSeconds}
              initial={{ opacity: 0, scale: 1.45 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 font-mono text-7xl font-bold text-[#FDCB35] tabular-nums"
            >
              {duelRoom.countdownSeconds}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    );
  }

  // 4. FINISHED
  if (duelRoom.status === 'FINISHED') {
    const myPoints = me?.points ?? 0;
    const oppPoints = opponent?.points ?? 0;
    const iWon = myPoints > oppPoints;
    const isDraw = myPoints === oppPoints;

    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        <CelebrationCanvas active={iWon || isDraw} />
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="surface-card rounded-3xl overflow-hidden"
        >
          <div className="sapphire-panel p-6 sm:p-8 text-[#FAF0DC]">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border border-[#F59E0B]/45 bg-[#4A280E] shrink-0 flex items-center justify-center shadow-md">
                  <Trophy className="w-7 h-7 text-[#FDCB35]" />
                </div>
                <div>
                  <div className="text-xs font-medium text-[#D6C1A6] mb-1">
                    Duelo Encerrado · Sala {duelRoom.roomCode} · Nível {DIFFICULTY_LABELS[duelRoom.difficulty]}
                  </div>
                  <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#FAF2E1] flex items-center gap-2.5">
                    {isDraw
                      ? 'Empate Técnico no Duelo!'
                      : iWon
                      ? `Vitória de ${me?.name}!`
                      : `Vitória de ${opponent?.name}!`}
                  </h1>
                  <p className="text-sm text-[#DFCCB3] mt-1">
                    As duas pontuações foram salvas automaticamente no Placar Online.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    playTone('click', muted);
                    onRematch();
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl gold-cta text-sm font-bold transition-all cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4" />
                  Revanche (20 Questões)
                </button>
                <button
                  type="button"
                  onClick={onGoLeaderboard}
                  className="px-4 py-2.5 rounded-xl border border-[#6E421B] bg-[#2D190B] text-[#FAF0DC] text-sm font-semibold hover:border-[#F59E0B] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Placar Online
                </button>
                <button
                  type="button"
                  onClick={onLeaveRoom}
                  className="px-4 py-2.5 rounded-xl border border-[#593517] text-[#CBB290] text-sm font-semibold hover:text-[#FAF0DC] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Sair
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#4E2E14] bg-[#271509]">
            {duelRoom.players.map((p) => {
              const isMe = p.id === myPlayerId;
              const isWinner = !isDraw && p.points === Math.max(myPoints, oppPoints);
              return (
                <div
                  key={p.id}
                  className={`p-6 ${isWinner ? 'bg-[#331C0C]' : 'bg-[#271509]'}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#B89872]">
                      {isMe ? 'Você' : 'Adversário'}
                    </span>
                    {isWinner && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#FDCB35]">
                        <Trophy className="w-3.5 h-3.5" />
                        Vencedor
                      </span>
                    )}
                  </div>
                  <div className="font-display text-xl font-bold text-[#FAF2E1] mt-0.5">
                    {p.name}
                  </div>
                  <div className="mt-4 flex items-baseline gap-8">
                    <div>
                      <div className="text-xs text-[#B89872]">Pontos (Questões ganhas)</div>
                      <div className="font-mono text-3xl font-bold text-[#FDCB35] tabular-nums mt-0.5">
                        {p.points}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-[#B89872]">Pontuação Ranking</div>
                      <div className="font-mono text-2xl font-semibold text-[#FAF0DC] tabular-nums mt-0.5">
                        {p.score.toLocaleString('pt-BR')}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {duelRoom.reviewItems && (
          <QuizReviewPanel
            items={duelRoom.reviewItems}
            isDuel
            opponentName={opponent?.name}
          />
        )}
      </div>
    );
  }

  // 5. PLAYING / QUESTION_RESULT
  const q = duelRoom.currentQuestion;
  if (!q) return null;

  const isResult = duelRoom.status === 'QUESTION_RESULT';
  const resolution = duelRoom.lastResolution;
  const iAmLockedWrong = Boolean(me?.lockedWrong);
  const canClickOptions = duelRoom.status === 'PLAYING' && !iAmLockedWrong;
  const isUrgent = !isResult && secondsLeft <= 5;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      {/* Dual Scoreboard Header */}
      <div className="sapphire-panel border border-[#6E421B] text-[#FAF0DC] rounded-3xl p-5 sm:p-6 mb-6 relative">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 mb-4 border-b border-white/10 text-xs text-[#CBB290]">
          <span>
            Sala <strong className="font-mono text-[#FAF2E1]">{duelRoom.roomCode}</strong>
            <span aria-hidden="true"> · </span>
            Nível {DIFFICULTY_LABELS[duelRoom.difficulty]}
          </span>

          <div className="flex items-center gap-4">
            <span className="font-mono font-semibold text-[#FAF2E1] tabular-nums">
              Questão {String(duelRoom.currentQuestionIndex + 1).padStart(2, '0')} / {duelRoom.totalQuestions}
            </span>
            <motion.span
              animate={isUrgent ? { scale: [1, 1.12, 1] } : { scale: 1 }}
              transition={{ duration: 0.45 }}
              className={`font-mono tabular-nums font-semibold ${
                isUrgent ? 'text-[#FCA5A5]' : 'text-[#FDCB35]'
              }`}
            >
              {isResult ? 'Próxima...' : `${secondsLeft}s`}
            </motion.span>
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? 'Ativar sons' : 'Silenciar sons'}
              className="text-[#C8AE8C] hover:text-[#FDCB35] cursor-pointer transition-colors"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-[1fr_auto_1fr] gap-4 items-center relative">
          <div className="relative">
            <div className="text-xs text-[#CBB290]">
              {me?.name ?? 'Você'} (Você)
            </div>
            <motion.div
              key={me?.points ?? 0}
              initial={{ scale: 1.15 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.25 }}
              className="font-mono text-2xl sm:text-3xl font-bold tabular-nums text-[#FAF2E1] mt-0.5"
            >
              {me?.points ?? 0}{' '}
              <span className="text-xs font-normal text-[#B89872]">pts</span>
            </motion.div>
            <AnimatePresence>
              {isResult && resolution?.winnerId === myPlayerId && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: -10 }}
                  exit={{ opacity: 0 }}
                  className="pointer-events-none absolute -top-2 left-20 font-mono text-xs font-bold text-[#4ADE80]"
                >
                  +1 Ponto!
                </motion.div>
              )}
            </AnimatePresence>
            {me?.lockedWrong && !isResult && (
              <div className="text-xs text-[#FCA5A5] mt-0.5">
                Errou — bloqueado nesta questão
              </div>
            )}
          </div>

          <div className="hidden sm:flex items-center justify-center">
            <div className="w-11 h-11 rounded-xl border border-[#F59E0B]/40 bg-[#4A280E] flex items-center justify-center shadow-sm">
              <Swords className="w-5 h-5 text-[#FDCB35]" />
            </div>
          </div>

          <div className="text-right relative">
            <div className="text-xs text-[#CBB290]">
              {opponent?.name ?? 'Oponente'}
              {opponent && !opponent.connected ? ' (desconectado)' : ''}
            </div>
            <motion.div
              key={opponent?.points ?? 0}
              initial={{ scale: 1.15 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.25 }}
              className="font-mono text-2xl sm:text-3xl font-bold tabular-nums text-[#FDCB35] mt-0.5"
            >
              {opponent?.points ?? 0}{' '}
              <span className="text-xs font-normal text-[#B89872]">pts</span>
            </motion.div>
            {opponent?.lockedWrong && !isResult && (
              <div className="text-xs text-[#FCA5A5] mt-0.5">
                Errou — sua chance!
              </div>
            )}
          </div>
        </div>

        {/* Question Timer Progress */}
        <div className="w-full h-1.5 bg-[#1F1006] rounded-full overflow-hidden mt-4">
          <div
            className={`h-full transition-all duration-300 rounded-full ${
              isUrgent ? 'bg-[#EF4444]' : 'bg-gradient-to-r from-[#B47B2B] to-[#FDCB35]'
            }`}
            style={{ width: `${isResult ? 100 : (secondsLeft / 25) * 100}%` }}
          />
        </div>

        {/* 20-Step Duel Progress Strip */}
        <div
          className="grid grid-cols-20 gap-1 mt-3"
          aria-label="Progresso das 20 questões do duelo"
        >
          {Array.from({ length: duelRoom.totalQuestions }).map((_, idx) => {
            const done = idx < duelRoom.currentQuestionIndex || (idx === duelRoom.currentQuestionIndex && isResult);
            const active = idx === duelRoom.currentQuestionIndex && !isResult;
            return (
              <div
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  done
                    ? 'bg-[#F59E0B]'
                    : active
                    ? 'bg-[#FDCB35] ring-2 ring-[#FDCB35]/35'
                    : 'bg-[#2B170A]'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Animated Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={q.id}
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -18 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="surface-card rounded-3xl p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#B89872] mb-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[#FDCB35] font-semibold">{q.book}</span>
              <span aria-hidden="true">·</span>
              <span>{q.testament}</span>
              <span aria-hidden="true">·</span>
              <span>{q.category}</span>
            </div>
            <span className="hidden sm:inline text-[11px] text-[#8E7356] font-mono">
              Atalhos: A–D ou 1–4
            </span>
          </div>

          <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#FAF2E1] leading-snug mb-6 [text-wrap:balance]">
            {q.question}
          </h2>

          <div className="space-y-3">
            {q.options.map((opt, idx) => {
              const isMyChoice = me?.selectedIndex === idx;
              let btnClass =
                'group border-[#5E3818] bg-[#341C0C] hover:border-[#F59E0B] hover:bg-[#41230E] text-[#FAF0DC]';
              let letterClass =
                'bg-[#4C2A10] text-[#FDCB35] group-hover:bg-[#F59E0B] group-hover:text-[#241204]';
              let tag: React.ReactNode = null;
              let animateProps: { x?: number[]; scale?: number[] } = {};

              if (isResult && resolution) {
                if (idx === resolution.correctIndex) {
                  btnClass =
                    'border-[#22C55E] bg-[#102E1C] text-[#DCFCE7] font-medium shadow-xs';
                  letterClass = 'bg-[#22C55E] text-[#052E16]';
                  animateProps = { scale: [1, 1.015, 1] };
                  tag = (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#4ADE80] shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                      Resposta correta
                    </span>
                  );
                } else if (isMyChoice) {
                  btnClass = 'border-[#EF4444] bg-[#3B1316] text-[#FEE2E2]';
                  letterClass = 'bg-[#EF4444] text-white';
                  tag = (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#FCA5A5] shrink-0">
                      <XCircle className="w-4 h-4" />
                      Sua escolha
                    </span>
                  );
                } else {
                  btnClass = 'border-[#4A2B12] bg-[#241307] text-[#8E7356] opacity-70';
                  letterClass = 'bg-[#341C0C] text-[#8E7356]';
                }
              } else if (iAmLockedWrong && isMyChoice) {
                btnClass = 'border-[#EF4444] bg-[#3B1316] text-[#FEE2E2]';
                letterClass = 'bg-[#EF4444] text-white';
                animateProps = { x: [0, -7, 7, -5, 5, 0] };
                tag = (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#FCA5A5] shrink-0">
                    <XCircle className="w-4 h-4" />
                    Incorreta
                  </span>
                );
              } else if (!canClickOptions) {
                btnClass = 'border-[#4A2B12] bg-[#241307] text-[#8E7356] opacity-75';
                letterClass = 'bg-[#341C0C] text-[#8E7356]';
              }

              return (
                <motion.button
                  key={idx}
                  type="button"
                  disabled={!canClickOptions}
                  onClick={() => onSubmitAnswer(duelRoom.currentQuestionIndex, idx)}
                  animate={animateProps}
                  whileHover={canClickOptions ? { scale: 1.005 } : undefined}
                  whileTap={canClickOptions ? { scale: 0.99 } : undefined}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className={`w-full text-left border rounded-2xl px-4 py-3.5 min-h-[56px] flex items-center justify-between gap-4 transition-all ${
                    canClickOptions ? 'cursor-pointer' : 'cursor-default'
                  } ${btnClass}`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`w-8 h-8 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 transition-colors ${letterClass}`}
                    >
                      {OPTION_LETTERS[idx]}
                    </span>
                    <span className="text-sm sm:text-base leading-relaxed">{opt}</span>
                  </div>
                  {tag}
                </motion.button>
              );
            })}
          </div>

          {/* Status / Resolution Banner */}
          {iAmLockedWrong && !isResult && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-5 p-3.5 rounded-2xl bg-[#3A1417] border border-[#EF4444]/50 text-sm text-[#FCA5A5]"
            >
              Você errou esta tentativa. Aguardando {opponent?.name ?? 'o adversário'} responder ou encerrar o tempo para revelar a correta e avançar...
            </motion.div>
          )}

          {isResult && resolution && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className={`mt-5 p-4 rounded-2xl border text-sm font-medium flex items-center justify-between gap-4 ${
                resolution.winnerId === myPlayerId
                  ? 'bg-[#102E1C] border-[#22C55E]/60 text-[#86EFAC]'
                  : resolution.winnerId
                  ? 'bg-[#3A1417] border-[#EF4444]/50 text-[#FCA5A5]'
                  : 'bg-[#341C0C] border-[#6E421B] text-[#FAF0DC]'
              }`}
            >
              <span>
                {resolution.winnerId === myPlayerId
                  ? `✓ Você respondeu primeiro e ganhou o ponto!`
                  : resolution.winnerName
                  ? `${resolution.winnerName} acertou primeiro e levou o ponto!`
                  : resolution.timedOut
                  ? `Tempo esgotado! A resposta correta foi destacada acima.`
                  : `Ambos erraram — veja a resposta correta destacada acima.`}
              </span>
              <span className="text-xs font-mono shrink-0">Avançando...</span>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
