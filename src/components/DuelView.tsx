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
import { playTone } from '../utils/sound.ts';
import { QuizReviewPanel } from './QuizReviewPanel.tsx';

interface DuelViewProps {
  initialPlayerName: string;
  initialDifficulty: Difficulty;
  initialJoinCode?: string;
  connected: boolean;
  onlinePlayers: number;
  openRooms: OpenDuelRoomItem[];
  duelRoom: DuelRoomSnapshot | null;
  myPlayerId: string | null;
  duelError: string | null;
  onPlayerNameChange: (name: string) => void;
  onCreateRoom: (playerName: string, difficulty: Difficulty) => void;
  onJoinRoom: (roomCode: string, playerName: string) => void;
  onSubmitAnswer: (questionIndex: number, selectedIndex: number) => void;
  onRematch: () => void;
  onLeaveRoom: () => void;
  onClearError: () => void;
  onGoLeaderboard: () => void;
  onGoHome: () => void;
}

export const DuelView: React.FC<DuelViewProps> = ({
  initialPlayerName,
  initialDifficulty,
  initialJoinCode = '',
  connected,
  onlinePlayers,
  openRooms,
  duelRoom,
  myPlayerId,
  duelError,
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
  const [muted, setMuted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(25);
  const prevResolutionIdxRef = useRef<number | null>(null);

  useEffect(() => {
    setPlayerName(initialPlayerName);
  }, [initialPlayerName]);

  useEffect(() => {
    if (initialJoinCode) {
      setJoinCode(initialJoinCode.toUpperCase());
    }
  }, [initialJoinCode]);

  // Countdown bar for active question
  useEffect(() => {
    if (!duelRoom || duelRoom.status !== 'PLAYING' || !duelRoom.questionDeadlineAt) {
      return;
    }
    const updateTimer = () => {
      const remaining = Math.max(
        0,
        Math.ceil((duelRoom.questionDeadlineAt! - Date.now()) / 1000)
      );
      setSecondsLeft(remaining);
    };
    updateTimer();
    const id = window.setInterval(updateTimer, 250);
    return () => window.clearInterval(id);
  }, [duelRoom?.status, duelRoom?.questionDeadlineAt, duelRoom?.currentQuestionIndex]);

  // Audio feedback when a duel question resolves
  useEffect(() => {
    if (!duelRoom) {
      prevResolutionIdxRef.current = null;
      return;
    }
    if (
      duelRoom.status === 'QUESTION_RESULT' &&
      duelRoom.lastResolution &&
      prevResolutionIdxRef.current !== duelRoom.lastResolution.questionIndex
    ) {
      prevResolutionIdxRef.current = duelRoom.lastResolution.questionIndex;
      if (duelRoom.lastResolution.winnerId === myPlayerId) {
        playTone('correct', muted);
      } else {
        playTone('wrong', muted);
      }
    } else if (duelRoom.status === 'FINISHED' && prevResolutionIdxRef.current !== 999) {
      prevResolutionIdxRef.current = 999;
      playTone('win', muted);
    }
  }, [duelRoom, myPlayerId, muted]);

  const handleCopyInviteLink = async (roomCode: string) => {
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
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="pb-6 border-b border-[#E4E2DC] flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#4B5563] mb-2">
              <span
                className={`w-2 h-2 rounded-full ${
                  connected ? 'bg-[#15803D]' : 'bg-[#D97706]'
                }`}
                aria-hidden="true"
              />
              <span>
                {connected
                  ? `Servidor de Duelo Online · ${onlinePlayers} ${
                      onlinePlayers === 1 ? 'jogador conectado' : 'jogadores conectados'
                    }`
                  : 'Conectando ao servidor em tempo real...'}
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#14284B]">
              Duelo Bíblico 1×1 em Tempo Real
            </h1>
            <p className="text-sm sm:text-base text-[#4B5563] mt-1 max-w-2xl">
              Dois jogadores respondem simultaneamente às mesmas 20 questões. Quem acertar primeiro garante o ponto e avança imediatamente para a próxima pergunta.
            </p>
          </div>
          <button
            type="button"
            onClick={onGoHome}
            className="px-4 py-2 text-sm font-semibold rounded-lg border border-[#D6D3CB] text-[#4B5563] hover:text-[#14284B] hover:border-[#14284B] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
          >
            ← Voltar ao Início
          </button>
        </div>

        {/* Player Name Input shared for Create or Join */}
        <div className="mt-8 bg-white border border-[#E4E2DC] rounded-xl p-6">
          <label
            htmlFor="duel-player-name"
            className="block text-sm font-semibold text-[#181B20] mb-2"
          >
            Seu Nome de Jogador no Duelo
          </label>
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
            className="w-full max-w-md px-4 py-2.5 text-base bg-[#FAF9F6] border border-[#D6D3CB] rounded-lg text-[#181B20] focus:outline-none focus:border-[#14284B]"
          />

          {duelError && (
            <div
              role="alert"
              className="mt-4 p-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#B91C1C]"
            >
              {duelError}
            </div>
          )}
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* Create Duel Room */}
          <div className="bg-white border border-[#E4E2DC] rounded-xl p-6">
            <div className="flex items-center gap-2.5 mb-2">
              <Swords className="w-5 h-5 text-[#B47B2B]" />
              <h2 className="font-display text-xl font-bold text-[#14284B]">
                Criar Nova Sala de Duelo
              </h2>
            </div>
            <p className="text-sm text-[#4B5563] mb-5">
              Escolha o nível das 20 questões e envie o código ou link para seu adversário.
            </p>

            <div className="space-y-2.5 mb-6">
              {(['facil', 'medio', 'dificil'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setDifficulty(lvl)}
                  className={`w-full text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                    difficulty === lvl
                      ? 'border-[#14284B] bg-[#F0F4FA]'
                      : 'border-[#E4E2DC] bg-[#FAF9F6] hover:border-[#B47B2B]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-sm text-[#14284B]">
                      Nível {DIFFICULTY_LABELS[lvl]}
                    </span>
                    {difficulty === lvl && (
                      <span className="text-xs font-semibold text-[#14284B]">
                        Selecionado
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#4B5563] mt-0.5">
                    {DIFFICULTY_DESCRIPTIONS[lvl]}
                  </p>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onCreateRoom(playerName, difficulty)}
              className="w-full py-3 px-5 rounded-lg bg-[#14284B] text-white font-semibold text-sm hover:bg-[#1E3A6E] transition-colors cursor-pointer"
            >
              Criar Sala e Aguardar Oponente
            </button>
          </div>

          {/* Join by Code or Open Lobby */}
          <div className="bg-white border border-[#E4E2DC] rounded-xl p-6 space-y-6">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <Users className="w-5 h-5 text-[#14284B]" />
                <h2 className="font-display text-xl font-bold text-[#14284B]">
                  Entrar em uma Sala
                </h2>
              </div>
              <p className="text-sm text-[#4B5563] mb-4">
                Digite o código de 6 dígitos compartilhado ou escolha uma sala aberta abaixo.
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  onJoinRoom(joinCode, playerName);
                }}
                className="flex items-center gap-3"
              >
                <input
                  type="text"
                  maxLength={6}
                  value={joinCode}
                  onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                  placeholder="CÓDIGO (ex: A7K92M)"
                  className="flex-1 px-4 py-2.5 font-mono uppercase tracking-widest text-base bg-[#FAF9F6] border border-[#D6D3CB] rounded-lg text-[#181B20] focus:outline-none focus:border-[#14284B]"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-[#B47B2B] text-white font-semibold text-sm hover:bg-[#9C6822] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Entrar
                </button>
              </form>
            </div>

            <div className="pt-5 border-t border-[#E4E2DC]">
              <h3 className="text-sm font-semibold text-[#14284B] mb-3">
                Salas Abertas Aguardando Adversário ({openRooms.length})
              </h3>

              {openRooms.length === 0 ? (
                <div className="py-6 px-4 rounded-lg bg-[#FAF9F6] border border-dashed border-[#D6D3CB] text-center text-sm text-[#6B7280]">
                  Nenhuma sala aberta no momento. Crie uma sala ao lado ou abra uma segunda aba para duelar!
                </div>
              ) : (
                <div className="space-y-2.5">
                  {openRooms.map((rm) => (
                    <div
                      key={rm.roomCode}
                      className="flex items-center justify-between gap-4 p-3.5 rounded-lg border border-[#E4E2DC] bg-[#FAF9F6]"
                    >
                      <div>
                        <div className="font-semibold text-sm text-[#181B20]">
                          {rm.hostName}
                        </div>
                        <div className="text-xs text-[#6B7280] mt-0.5">
                          Código <span className="font-mono font-semibold text-[#14284B]">{rm.roomCode}</span>
                          <span aria-hidden="true"> · </span>
                          Nível {DIFFICULTY_LABELS[rm.difficulty]}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onJoinRoom(rm.roomCode, playerName)}
                        className="px-4 py-2 rounded-lg bg-[#14284B] text-white text-xs font-semibold hover:bg-[#1E3A6E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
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
    );
  }

  const me = duelRoom.players.find((p) => p.id === myPlayerId) ?? duelRoom.players[0];
  const opponent = duelRoom.players.find((p) => p.id !== myPlayerId);

  // 2. WAITING FOR OPPONENT
  if (duelRoom.status === 'WAITING') {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-white border border-[#E4E2DC] rounded-xl p-8 text-center">
          <div className="text-xs font-medium text-[#6B7280] mb-2">
            Sala de Duelo Criada · Nível {DIFFICULTY_LABELS[duelRoom.difficulty]} · 20 Questões
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#14284B]">
            Aguardando o Segundo Jogador
          </h1>
          <p className="text-sm text-[#4B5563] mt-2 max-w-md mx-auto">
            Compartilhe o código abaixo ou copie o link direto para que seu adversário entre na mesma partida.
          </p>

          <div className="my-7 py-5 px-6 rounded-xl bg-[#FAF9F6] border border-[#E4E2DC] inline-block">
            <div className="text-xs text-[#6B7280] mb-1">Código da Sala</div>
            <div className="font-mono text-4xl font-bold tracking-[0.2em] text-[#14284B]">
              {duelRoom.roomCode}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => handleCopyInviteLink(duelRoom.roomCode)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#14284B] text-white text-sm font-semibold hover:bg-[#1E3A6E] transition-colors cursor-pointer"
            >
              {copiedLink ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copiedLink ? 'Link de Convite Copiado!' : 'Copiar Link do Duelo'}
            </button>
            <button
              type="button"
              onClick={onLeaveRoom}
              className="px-4 py-2.5 rounded-lg border border-[#D6D3CB] text-sm font-semibold text-[#4B5563] hover:text-[#B91C1C] cursor-pointer"
            >
              Cancelar Sala
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 3. COUNTDOWN
  if (duelRoom.status === 'COUNTDOWN') {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-white border border-[#E4E2DC] rounded-xl p-8 text-center">
          <div className="text-xs font-medium text-[#6B7280] mb-2">
            Sala {duelRoom.roomCode} · Nível {DIFFICULTY_LABELS[duelRoom.difficulty]}
          </div>
          <h2 className="font-display text-2xl font-bold text-[#14284B]">
            {me?.name} <span className="text-[#B47B2B]">×</span> {opponent?.name}
          </h2>
          <p className="text-sm text-[#4B5563] mt-2">
            As mesmas 20 questões vão começar. Quem acertar primeiro ganha o ponto e avança!
          </p>
          <div className="mt-8 font-mono text-6xl font-bold text-[#14284B] tabular-nums">
            {duelRoom.countdownSeconds}
          </div>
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
        <div className="bg-white border border-[#E4E2DC] rounded-xl p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#E4E2DC]">
            <div>
              <div className="text-xs font-medium text-[#6B7280] mb-1">
                Duelo Encerrado · Sala {duelRoom.roomCode} · Nível {DIFFICULTY_LABELS[duelRoom.difficulty]}
              </div>
              <h1 className="font-display text-3xl font-bold text-[#14284B] flex items-center gap-2.5">
                <Trophy className="w-7 h-7 text-[#B47B2B]" />
                {isDraw
                  ? 'Empate Técnico no Duelo!'
                  : iWon
                  ? `Vitória de ${me?.name}!`
                  : `Vitória de ${opponent?.name}!`}
              </h1>
              <p className="text-sm text-[#4B5563] mt-1">
                As duas pontuações foram salvas automaticamente no Placar Online.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onRematch}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#14284B] text-white text-sm font-semibold hover:bg-[#1E3A6E] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Revanche (20 Questões)
              </button>
              <button
                type="button"
                onClick={onGoLeaderboard}
                className="px-4 py-2.5 rounded-lg border border-[#14284B] text-[#14284B] text-sm font-semibold hover:bg-[#EFECE5] cursor-pointer"
              >
                Placar Online
              </button>
              <button
                type="button"
                onClick={onLeaveRoom}
                className="px-4 py-2.5 rounded-lg border border-[#D6D3CB] text-[#4B5563] text-sm font-semibold hover:text-[#181B20] cursor-pointer"
              >
                Sair
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
            {duelRoom.players.map((p) => {
              const isMe = p.id === myPlayerId;
              return (
                <div
                  key={p.id}
                  className={`p-5 rounded-xl border ${
                    isMe ? 'border-[#14284B] bg-[#F5F7FA]' : 'border-[#E4E2DC] bg-[#FAF9F6]'
                  }`}
                >
                  <div className="text-xs text-[#6B7280]">
                    {isMe ? 'Você' : 'Adversário'}
                  </div>
                  <div className="font-display text-xl font-bold text-[#14284B] mt-0.5">
                    {p.name}
                  </div>
                  <div className="mt-4 flex items-baseline gap-6">
                    <div>
                      <div className="text-xs text-[#6B7280]">Pontos (Questões ganhas)</div>
                      <div className="font-mono text-3xl font-bold text-[#B47B2B] tabular-nums">
                        {p.points}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-[#6B7280]">Pontuação Ranking</div>
                      <div className="font-mono text-2xl font-semibold text-[#14284B] tabular-nums">
                        {p.score.toLocaleString('pt-BR')}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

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

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      {/* Dual Scoreboard Header */}
      <div className="bg-[#0F1E36] text-white rounded-xl p-4 sm:p-5 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-3 border-b border-white/15 text-xs text-slate-300">
          <span>
            Sala <strong className="font-mono text-white">{duelRoom.roomCode}</strong>
            <span aria-hidden="true"> · </span>
            Nível {DIFFICULTY_LABELS[duelRoom.difficulty]}
          </span>

          <div className="flex items-center gap-4">
            <span className="font-mono font-semibold text-white tabular-nums">
              Questão {duelRoom.currentQuestionIndex + 1} / {duelRoom.totalQuestions}
            </span>
            <span className="font-mono tabular-nums text-[#FBBF24]">
              {isResult ? 'Próxima...' : `${secondsLeft}s`}
            </span>
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? 'Ativar sons' : 'Silenciar sons'}
              className="text-slate-300 hover:text-white cursor-pointer"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 items-center">
          <div>
            <div className="text-xs text-slate-300">
              {me?.name ?? 'Você'} (Você)
            </div>
            <div className="font-mono text-2xl sm:text-3xl font-bold tabular-nums text-white mt-0.5">
              {me?.points ?? 0}{' '}
              <span className="text-xs font-normal text-slate-300">pts</span>
            </div>
            {me?.lockedWrong && !isResult && (
              <div className="text-xs text-[#FCA5A5] mt-0.5">
                Errou — bloqueado nesta questão
              </div>
            )}
          </div>

          <div className="text-right">
            <div className="text-xs text-slate-300">
              {opponent?.name ?? 'Oponente'}
              {opponent && !opponent.connected ? ' (desconectado)' : ''}
            </div>
            <div className="font-mono text-2xl sm:text-3xl font-bold tabular-nums text-[#FBBF24] mt-0.5">
              {opponent?.points ?? 0}{' '}
              <span className="text-xs font-normal text-slate-300">pts</span>
            </div>
            {opponent?.lockedWrong && !isResult && (
              <div className="text-xs text-[#FCA5A5] mt-0.5">
                Errou — sua chance!
              </div>
            )}
          </div>
        </div>

        {/* Question Timer Progress */}
        <div className="w-full h-1 bg-white/15 rounded-full overflow-hidden mt-3">
          <div
            className="h-full bg-[#C68B33] transition-all duration-300"
            style={{ width: `${isResult ? 100 : (secondsLeft / 25) * 100}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white border border-[#E4E2DC] rounded-xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B7280] mb-3">
          <span>{q.book}</span>
          <span aria-hidden="true">·</span>
          <span>{q.testament}</span>
          <span aria-hidden="true">·</span>
          <span>{q.category}</span>
        </div>

        <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#181B20] leading-snug mb-6">
          {q.question}
        </h2>

        <div className="space-y-3">
          {q.options.map((opt, idx) => {
            const isMyChoice = me?.selectedIndex === idx;
            let btnClass =
              'border-[#E4E2DC] bg-[#FAF9F6] hover:border-[#14284B] hover:bg-[#F3F5F9] text-[#181B20]';
            let tag: React.ReactNode = null;

            if (isResult && resolution) {
              if (idx === resolution.correctIndex) {
                btnClass = 'border-[#15803D] bg-[#ECFDF5] text-[#14532D] font-medium';
                tag = (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#15803D] shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                    Resposta correta
                  </span>
                );
              } else if (isMyChoice) {
                btnClass = 'border-[#B91C1C] bg-[#FEF2F2] text-[#7F1D1D]';
                tag = (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#B91C1C] shrink-0">
                    <XCircle className="w-4 h-4" />
                    Sua escolha
                  </span>
                );
              } else {
                btnClass = 'border-[#E4E2DC] bg-white text-[#9CA3AF] opacity-75';
              }
            } else if (iAmLockedWrong && isMyChoice) {
              btnClass = 'border-[#B91C1C] bg-[#FEF2F2] text-[#7F1D1D]';
              tag = (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#B91C1C] shrink-0">
                  <XCircle className="w-4 h-4" />
                  Incorreta
                </span>
              );
            } else if (!canClickOptions) {
              btnClass = 'border-[#E4E2DC] bg-[#FAF9F6] text-[#9CA3AF] opacity-80';
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={!canClickOptions}
                onClick={() => onSubmitAnswer(duelRoom.currentQuestionIndex, idx)}
                className={`w-full text-left border rounded-xl px-4 py-3.5 min-h-[52px] flex items-center justify-between gap-4 transition-colors ${
                  canClickOptions ? 'cursor-pointer' : 'cursor-default'
                } ${btnClass}`}
              >
                <div className="flex items-start gap-3">
                  <span className="font-mono text-sm font-semibold text-[#14284B] mt-0.5 shrink-0">
                    {OPTION_LETTERS[idx]}.
                  </span>
                  <span className="text-sm sm:text-base leading-relaxed">{opt}</span>
                </div>
                {tag}
              </button>
            );
          })}
        </div>

        {/* Status / Resolution Banner */}
        {iAmLockedWrong && !isResult && (
          <div className="mt-5 p-3.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#B91C1C]">
            Você errou esta tentativa. Aguardando {opponent?.name ?? 'o adversário'} responder ou encerrar o tempo para revelar a correta e avançar...
          </div>
        )}

        {isResult && resolution && (
          <div
            className={`mt-5 p-4 rounded-lg border text-sm font-medium flex items-center justify-between gap-4 ${
              resolution.winnerId === myPlayerId
                ? 'bg-[#ECFDF5] border-[#BBF7D0] text-[#15803D]'
                : resolution.winnerId
                ? 'bg-[#FEF2F2] border-[#FECACA] text-[#B91C1C]'
                : 'bg-[#F8F7F4] border-[#E4E2DC] text-[#14284B]'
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
          </div>
        )}
      </div>
    </div>
  );
};
