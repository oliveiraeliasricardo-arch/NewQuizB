import {
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Trophy,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import React, { useEffect, useRef, useState } from 'react';
import type { ClientQuestion, Difficulty, ReviewItem } from '../../shared/types.ts';
import {
  DIFFICULTY_DESCRIPTIONS,
  DIFFICULTY_LABELS,
  formatDurationMs,
  OPTION_LETTERS,
} from '../utils/labels.ts';
import { getSeenQuestionIds, markQuestionsSeen } from '../utils/seenQuestions.ts';
import { playTone } from '../utils/sound.ts';
import { CelebrationCanvas } from './CelebrationCanvas.tsx';
import { QuizReviewPanel } from './QuizReviewPanel.tsx';

interface SoloQuizViewProps {
  initialPlayerName: string;
  initialDifficulty: Difficulty;
  autoStartSignal: number;
  muted: boolean;
  onToggleMute: () => void;
  onPlayerNameChange: (name: string) => void;
  onDifficultyChange: (diff: Difficulty) => void;
  onGoLeaderboard: () => void;
  onGoDuel: () => void;
}

interface AnswerFeedback {
  selectedIndex: number;
  correctIndex: number;
  isCorrect: boolean;
  pointsEarned: number;
}

interface SoloSummary {
  playerName: string;
  difficulty: Difficulty;
  score: number;
  correctCount: number;
  totalQuestions: number;
  durationMs: number;
  rank: number;
  reviewItems: ReviewItem[];
}

export const SoloQuizView: React.FC<SoloQuizViewProps> = ({
  initialPlayerName,
  initialDifficulty,
  autoStartSignal,
  muted,
  onToggleMute,
  onPlayerNameChange,
  onDifficultyChange,
  onGoLeaderboard,
  onGoDuel,
}) => {
  const [phase, setPhase] = useState<'setup' | 'playing' | 'finished'>('setup');
  const [playerName, setPlayerName] = useState(initialPlayerName);
  const [difficulty, setDifficulty] = useState<Difficulty>(initialDifficulty);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [sessionId, setSessionId] = useState('');
  const [questions, setQuestions] = useState<ClientQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [feedback, setFeedback] = useState<AnswerFeedback | null>(null);
  const [submittingAnswer, setSubmittingAnswer] = useState(false);
  const [summary, setSummary] = useState<SoloSummary | null>(null);
  const [crestFailed, setCrestFailed] = useState(false);

  const questionStartRef = useRef<number>(Date.now());
  const handledSignalRef = useRef<number>(0);

  useEffect(() => {
    setPlayerName(initialPlayerName);
  }, [initialPlayerName]);

  useEffect(() => {
    setDifficulty(initialDifficulty);
  }, [initialDifficulty]);

  const startQuiz = async (nameArg?: string, diffArg?: Difficulty) => {
    const cleanName = (nameArg ?? playerName).trim();
    const chosenDiff = diffArg ?? difficulty;

    if (cleanName.length < 2) {
      setErrorMsg('Digite o nome do jogador (mínimo 2 caracteres) para iniciar.');
      playTone('wrong', muted);
      return;
    }

    setErrorMsg(null);
    setLoading(true);
    try {
      const excludeIds = getSeenQuestionIds(chosenDiff);
      const res = await fetch('/api/solo/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          playerName: cleanName,
          difficulty: chosenDiff,
          excludeIds,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Não foi possível iniciar o quiz.');
        return;
      }

      const drawnIds = Array.isArray(data.questions)
        ? (data.questions as ClientQuestion[]).map((q) => q.id)
        : [];
      markQuestionsSeen(chosenDiff, drawnIds, Boolean(data.cycleReset));

      onPlayerNameChange(cleanName);
      onDifficultyChange(chosenDiff);
      setSessionId(data.sessionId);
      setQuestions(data.questions);
      setCurrentIndex(0);
      setScore(0);
      setCorrectCount(0);
      setStreak(0);
      setFeedback(null);
      setSummary(null);
      questionStartRef.current = Date.now();
      setPhase('playing');
      playTone('start', muted);
    } catch {
      setErrorMsg('Falha de conexão com o servidor. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (autoStartSignal > 0 && autoStartSignal !== handledSignalRef.current) {
      handledSignalRef.current = autoStartSignal;
      startQuiz(initialPlayerName, initialDifficulty);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStartSignal]);

  const handleSelectOption = async (selectedIndex: number) => {
    if (feedback || submittingAnswer || phase !== 'playing') return;
    setSubmittingAnswer(true);
    const elapsedMs = Date.now() - questionStartRef.current;

    try {
      const res = await fetch('/api/solo/answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          questionIndex: currentIndex,
          selectedIndex,
          elapsedMs,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Erro ao registrar resposta.');
        return;
      }

      const nextStreak = data.isCorrect ? streak + 1 : 0;
      setStreak(nextStreak);
      setFeedback({
        selectedIndex,
        correctIndex: data.correctIndex,
        isCorrect: data.isCorrect,
        pointsEarned: data.pointsEarned,
      });
      setScore(data.totalScore);
      setCorrectCount(data.correctCount);

      if (data.isCorrect) {
        playTone(nextStreak >= 3 ? 'streak' : 'correct', muted);
      } else {
        playTone('wrong', muted);
      }
    } catch {
      setErrorMsg('Erro de rede ao enviar resposta.');
    } finally {
      setSubmittingAnswer(false);
    }
  };

  const handleNextOrFinish = async () => {
    if (!feedback) return;
    playTone('click', muted);
    const nextIdx = currentIndex + 1;
    if (nextIdx < questions.length) {
      setCurrentIndex(nextIdx);
      setFeedback(null);
      questionStartRef.current = Date.now();
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/solo/finish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Erro ao finalizar quiz.');
        return;
      }
      setSummary(data);
      setPhase('finished');
      playTone('win', muted);
    } catch {
      setErrorMsg('Erro ao salvar resultado no placar online.');
    } finally {
      setLoading(false);
    }
  };

  if (phase === 'setup') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-12"
      >
        <div className="surface-card rounded-2xl overflow-hidden">
          <div
            className="h-1 w-full bg-gradient-to-r from-[#14284B] via-[#B47B2B] to-[#14284B]"
            aria-hidden="true"
          />
          <div className="p-6 sm:p-10">
            <div className="flex items-center justify-between gap-4 mb-2">
              <div className="text-xs font-medium text-[#6B7280]">
                Modo Individual · 20 Questões · Gênesis ao Apocalipse
              </div>
              <button
                type="button"
                onClick={onToggleMute}
                aria-label={muted ? 'Ativar efeitos sonoros' : 'Silenciar efeitos sonoros'}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4B5563] hover:text-[#14284B] cursor-pointer whitespace-nowrap shrink-0"
              >
                {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                <span>{muted ? 'Som desativado' : 'Som ativado'}</span>
              </button>
            </div>
            <h1 className="font-display text-3xl font-bold text-[#14284B] [text-wrap:balance]">
              Configurar Partida Solo
            </h1>
            <p className="text-sm sm:text-base text-[#4B5563] mt-2 leading-relaxed">
              Escolha seu nome de exibição para o placar online e selecione o nível de dificuldade. Caso erre uma questão, a alternativa correta será revelada imediatamente; ao final das 20 questões, você receberá todas as explicações e referências bíblicas.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                startQuiz();
              }}
              className="mt-8 space-y-6"
            >
              <div>
                <label
                  htmlFor="solo-player-name"
                  className="block text-sm font-semibold text-[#181B20] mb-2"
                >
                  Nome do Jogador
                </label>
                <input
                  id="solo-player-name"
                  type="text"
                  maxLength={28}
                  value={playerName}
                  onChange={(e) => {
                    setPlayerName(e.target.value);
                    onPlayerNameChange(e.target.value);
                  }}
                  placeholder="Ex.: Lucas Almeida"
                  className="w-full px-4 py-3 text-base bg-[#FAF8F4] border border-[#D8D2C5] rounded-xl text-[#181B20] focus:outline-none focus:border-[#14284B] focus:ring-2 focus:ring-[#14284B]/12 transition-all"
                />
              </div>

              <div>
                <span className="block text-sm font-semibold text-[#181B20] mb-2">
                  Nível de Dificuldade
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {(['facil', 'medio', 'dificil'] as const).map((lvl) => {
                    const selected = difficulty === lvl;
                    return (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => {
                          playTone('click', muted);
                          setDifficulty(lvl);
                          onDifficultyChange(lvl);
                        }}
                        className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                          selected
                            ? 'border-[#14284B] bg-[#F2F5FA] ring-1 ring-[#14284B]/15 shadow-xs'
                            : 'border-[#E5E0D5] bg-[#FAF8F4] hover:border-[#B47B2B]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-sm text-[#14284B]">
                            {DIFFICULTY_LABELS[lvl]}
                          </span>
                          {selected && (
                            <CheckCircle2 className="w-4 h-4 text-[#14284B] shrink-0" />
                          )}
                        </div>
                        <p className="text-xs text-[#4B5563] mt-1.5 leading-relaxed">
                          {DIFFICULTY_DESCRIPTIONS[lvl]}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="p-3.5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#B91C1C]"
                >
                  {errorMsg}
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-3 rounded-xl bg-gradient-to-b from-[#1A335E] to-[#14284B] text-white font-semibold text-sm shadow-sm hover:from-[#213F73] hover:to-[#18315C] disabled:opacity-60 transition-all cursor-pointer whitespace-nowrap shrink-0"
                >
                  {loading ? 'Preparando 20 questões...' : 'Iniciar Quiz de 20 Questões'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playTone('click', muted);
                    onGoDuel();
                  }}
                  className="px-5 py-3 rounded-xl border border-[#D8D2C5] bg-[#FAF8F4] text-[#14284B] font-semibold text-sm hover:border-[#B47B2B] hover:bg-[#F5EFE3] transition-all cursor-pointer whitespace-nowrap shrink-0"
                >
                  Prefiro Duelar 1×1
                </button>
              </div>
            </form>
          </div>
        </div>
      </motion.div>
    );
  }

  if (phase === 'finished' && summary) {
    const accuracy = Math.round((summary.correctCount / summary.totalQuestions) * 100);
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        <CelebrationCanvas active={accuracy >= 50} />
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="surface-card rounded-2xl overflow-hidden"
        >
          <div className="sapphire-panel p-6 sm:p-8 text-white">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden border border-[#B47B2B]/40 bg-[#0D1B33] shrink-0 flex items-center justify-center shadow-md">
                  {!crestFailed ? (
                    <img
                      src="/src/assets/images/duel_crest_emblem_1795857071505.jpg"
                      alt="Emblema de conclusão do Quiz Bíblico"
                      referrerPolicy="no-referrer"
                      onError={() => setCrestFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Trophy className="w-7 h-7 text-[#FBBF24]" />
                  )}
                </div>

                <div>
                  <div className="text-xs font-medium text-slate-300 mb-1">
                    Resultado Final · {summary.playerName} · Nível {DIFFICULTY_LABELS[summary.difficulty]}
                  </div>
                  <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    Quiz Concluído!
                  </h1>
                  <p className="text-sm text-slate-200 mt-1">
                    Sua pontuação foi registrada no Placar Online na posição{' '}
                    <strong className="text-[#FCD34D] font-mono tabular-nums">
                      #{summary.rank}
                    </strong>
                    .
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => startQuiz(summary.playerName, summary.difficulty)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#B47B2B] text-white font-semibold text-sm hover:bg-[#C68B33] transition-colors cursor-pointer whitespace-nowrap shadow-sm"
                >
                  <RotateCcw className="w-4 h-4" />
                  Jogar Novamente
                </button>
                <button
                  type="button"
                  onClick={onGoLeaderboard}
                  className="px-4 py-2.5 rounded-xl border border-white/25 bg-white/10 text-white font-semibold text-sm hover:bg-white/20 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Ver Placar Online
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#ECE7DC] bg-white">
            <div className="p-5 sm:p-6">
              <div className="text-xs font-medium text-[#6B7280]">Acertos</div>
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#14284B] tabular-nums mt-1">
                {summary.correctCount}/{summary.totalQuestions}
              </div>
            </div>
            <div className="p-5 sm:p-6">
              <div className="text-xs font-medium text-[#6B7280]">Aproveitamento</div>
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#15803D] tabular-nums mt-1">
                {accuracy}%
              </div>
            </div>
            <div className="p-5 sm:p-6">
              <div className="text-xs font-medium text-[#6B7280]">Pontuação Total</div>
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#B47B2B] tabular-nums mt-1">
                {summary.score.toLocaleString('pt-BR')}
              </div>
            </div>
            <div className="p-5 sm:p-6">
              <div className="text-xs font-medium text-[#6B7280]">Tempo Total</div>
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#181B20] tabular-nums mt-1">
                {formatDurationMs(summary.durationMs)}
              </div>
            </div>
          </div>
        </motion.div>

        <QuizReviewPanel items={summary.reviewItems} />
      </div>
    );
  }

  const currentQ = questions[currentIndex];
  if (!currentQ) return null;
  const progressPct = ((currentIndex + (feedback ? 1 : 0)) / questions.length) * 100;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      {/* HUD */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div className="flex flex-wrap items-center gap-2 text-sm text-[#4B5563]">
          <span className="font-semibold text-[#14284B]">{playerName}</span>
          <span aria-hidden="true">·</span>
          <span>Nível {DIFFICULTY_LABELS[difficulty]}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono font-semibold text-[#181B20] tabular-nums">
            Questão {String(currentIndex + 1).padStart(2, '0')} / {questions.length}
          </span>
          {streak >= 2 && (
            <>
              <span aria-hidden="true">·</span>
              <motion.span
                key={streak}
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="font-mono text-xs font-semibold text-[#B47B2B]"
              >
                Sequência ×{streak}
              </motion.span>
            </>
          )}
        </div>

        <div className="flex items-center gap-3 sm:gap-4 relative">
          <div className="text-sm font-mono tabular-nums text-[#14284B]">
            <span className="text-[#6B7280]">Acertos: </span>
            <strong>{correctCount}</strong>
            <span className="mx-2 text-[#D1CEC7]">|</span>
            <span className="text-[#6B7280]">Pontos: </span>
            <strong>{score.toLocaleString('pt-BR')}</strong>
          </div>

          <AnimatePresence>
            {feedback?.isCorrect && (
              <motion.div
                key={`pts-${currentIndex}`}
                initial={{ opacity: 0, y: 6, scale: 0.9 }}
                animate={{ opacity: 1, y: -18, scale: 1 }}
                exit={{ opacity: 0, y: -28 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute -top-3 right-20 font-mono text-xs font-bold text-[#15803D]"
              >
                +{feedback.pointsEarned} pts
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Ativar sons' : 'Silenciar sons'}
            className="p-2 rounded-lg border border-[#E5E0D5] bg-white text-[#4B5563] hover:text-[#14284B] cursor-pointer transition-colors"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setPhase('setup')}
            className="text-xs font-semibold text-[#6B7280] hover:text-[#B91C1C] cursor-pointer whitespace-nowrap"
          >
            Encerrar
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 bg-[#E5E0D5] rounded-full overflow-hidden mb-6">
        <div
          className="h-full bg-gradient-to-r from-[#14284B] to-[#B47B2B] transition-all duration-300 rounded-full"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Animated Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQ.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="surface-card rounded-2xl overflow-hidden"
        >
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#6B7280] mb-3">
              <span className="text-[#14284B] font-semibold">{currentQ.book}</span>
              <span aria-hidden="true">·</span>
              <span>{currentQ.testament}</span>
              <span aria-hidden="true">·</span>
              <span>{currentQ.category}</span>
            </div>

            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#181B20] leading-snug mb-6 [text-wrap:balance]">
              {currentQ.question}
            </h2>

            <div className="space-y-3">
              {currentQ.options.map((opt, idx) => {
                let btnClass =
                  'group border-[#E5E0D5] bg-[#FAF8F4] hover:border-[#14284B] hover:bg-white hover:shadow-xs text-[#181B20]';
                let letterClass =
                  'bg-[#ECE8DF] text-[#14284B] group-hover:bg-[#14284B] group-hover:text-white';
                let statusTag: React.ReactNode = null;
                let animateProps: { x?: number[]; scale?: number[] } = {};

                if (feedback) {
                  if (idx === feedback.correctIndex) {
                    btnClass =
                      'border-[#15803D] bg-[#ECFDF5] text-[#14532D] font-medium shadow-xs';
                    letterClass = 'bg-[#15803D] text-white';
                    animateProps = { scale: [1, 1.015, 1] };
                    statusTag = (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#15803D] shrink-0">
                        <CheckCircle2 className="w-4 h-4" />
                        Resposta correta
                      </span>
                    );
                  } else if (idx === feedback.selectedIndex && !feedback.isCorrect) {
                    btnClass = 'border-[#B91C1C] bg-[#FEF2F2] text-[#7F1D1D]';
                    letterClass = 'bg-[#B91C1C] text-white';
                    animateProps = { x: [0, -7, 7, -5, 5, 0] };
                    statusTag = (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#B91C1C] shrink-0">
                        <XCircle className="w-4 h-4" />
                        Sua resposta
                      </span>
                    );
                  } else {
                    btnClass = 'border-[#EAE6DD] bg-white text-[#9CA3AF] opacity-70';
                    letterClass = 'bg-[#F3F1EC] text-[#9CA3AF]';
                  }
                }

                return (
                  <motion.button
                    key={idx}
                    type="button"
                    disabled={Boolean(feedback) || submittingAnswer}
                    onClick={() => handleSelectOption(idx)}
                    animate={animateProps}
                    whileHover={!feedback ? { scale: 1.005 } : undefined}
                    whileTap={!feedback ? { scale: 0.99 } : undefined}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className={`w-full text-left border rounded-xl px-4 py-3.5 min-h-[56px] flex items-center justify-between gap-4 transition-all ${
                      feedback ? 'cursor-default' : 'cursor-pointer'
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
                    {statusTag}
                  </motion.button>
                );
              })}
            </div>

            {/* Immediate Feedback Footer */}
            <AnimatePresence>
              {feedback && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-6 pt-5 border-t border-[#E5E0D5] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="text-sm">
                    {feedback.isCorrect ? (
                      <div className="text-[#15803D] font-semibold flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 shrink-0" />
                        <span>
                          Acertou! +{feedback.pointsEarned} pontos acumulados.
                        </span>
                      </div>
                    ) : (
                      <div className="text-[#B91C1C] font-semibold flex items-center gap-2">
                        <XCircle className="w-5 h-5 shrink-0" />
                        <span>
                          Resposta incorreta. A alternativa correta é a letra{' '}
                          {OPTION_LETTERS[feedback.correctIndex]}.
                        </span>
                      </div>
                    )}
                    <p className="text-xs text-[#6B7280] mt-1">
                      A explicação e a referência bíblica completa estarão disponíveis ao final das 20 questões.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleNextOrFinish}
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-b from-[#1A335E] to-[#14284B] text-white font-semibold text-sm hover:from-[#213F73] hover:to-[#18315C] transition-all cursor-pointer whitespace-nowrap shrink-0 shadow-xs"
                  >
                    <span>
                      {currentIndex + 1 < questions.length
                        ? 'Próxima Questão'
                        : loading
                        ? 'Gerando Revisão...'
                        : 'Concluir e Ver Explicações'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {errorMsg && (
              <div className="mt-4 p-3.5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#B91C1C]">
                {errorMsg}
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
