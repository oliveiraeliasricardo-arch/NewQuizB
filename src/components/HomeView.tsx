import { ArrowRight, Swords, Trophy, Volume2, VolumeX } from 'lucide-react';
import { motion } from 'motion/react';
import React, { useState } from 'react';
import type { Difficulty, LeaderboardEntry } from '../../shared/types.ts';
import { DIFFICULTY_DESCRIPTIONS, DIFFICULTY_LABELS } from '../utils/labels.ts';
import { playTone } from '../utils/sound.ts';

interface HomeViewProps {
  playerName: string;
  difficulty: Difficulty;
  leaderboard: LeaderboardEntry[];
  connected: boolean;
  muted: boolean;
  onToggleMute: () => void;
  onPlayerNameChange: (name: string) => void;
  onDifficultyChange: (diff: Difficulty) => void;
  onStartSoloImmediate: () => void;
  onGoDuel: () => void;
  onGoLeaderboard: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  playerName,
  difficulty,
  leaderboard,
  connected,
  muted,
  onToggleMute,
  onPlayerNameChange,
  onDifficultyChange,
  onStartSoloImmediate,
  onGoDuel,
  onGoLeaderboard,
}) => {
  const [nameError, setNameError] = useState<string | null>(null);

  const handleSoloSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (playerName.trim().length < 2) {
      setNameError('Digite seu nome de jogador (mínimo 2 caracteres).');
      playTone('wrong', muted);
      return;
    }
    setNameError(null);
    playTone('click', muted);
    onStartSoloImmediate();
  };

  const topFive = leaderboard.slice(0, 5);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-16"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Minimalist Quiz Launcher */}
        <section className="lg:col-span-7">
          <div className="flex items-center justify-between gap-4 mb-3">
            <div className="text-xs font-medium text-[#6B7280]">
              Gênesis ao Apocalipse · Doutrina Adventista · 20 Questões
            </div>
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? 'Ativar efeitos sonoros' : 'Silenciar efeitos sonoros'}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4B5563] hover:text-[#14284B] cursor-pointer whitespace-nowrap"
            >
              {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span>{muted ? 'Som desativado' : 'Som ativado'}</span>
            </button>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#14284B] leading-[1.12] [text-wrap:balance]">
            Quiz Bíblico
          </h1>
          <p className="text-sm sm:text-base text-[#4B5563] mt-3 leading-relaxed max-w-lg">
            Teste seus conhecimentos em 20 perguntas bíblicas e doutrinárias ou desafie outro jogador em tempo real.
          </p>

          <form
            onSubmit={handleSoloSubmit}
            className="mt-8 bg-white border border-[#E4E2DC] rounded-xl p-6 space-y-5"
          >
            <div>
              <label
                htmlFor="home-player-name"
                className="block text-sm font-semibold text-[#181B20] mb-1.5"
              >
                Nome do Jogador
              </label>
              <input
                id="home-player-name"
                type="text"
                maxLength={28}
                value={playerName}
                onChange={(e) => {
                  onPlayerNameChange(e.target.value);
                  if (nameError) setNameError(null);
                }}
                placeholder="Seu nome para o placar online"
                className="w-full px-4 py-2.5 text-base bg-[#FAF9F6] border border-[#D6D3CB] rounded-lg text-[#181B20] focus:outline-none focus:border-[#14284B]"
              />
              {nameError && (
                <p role="alert" className="text-xs text-[#B91C1C] mt-1.5">
                  {nameError}
                </p>
              )}
            </div>

            <div>
              <span className="block text-sm font-semibold text-[#181B20] mb-1.5">
                Nível de Dificuldade
              </span>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#EFECE5] rounded-lg">
                {(['facil', 'medio', 'dificil'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => {
                      playTone('click', muted);
                      onDifficultyChange(lvl);
                    }}
                    className={`py-2 px-3 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      difficulty === lvl
                        ? 'bg-white text-[#14284B] shadow-sm'
                        : 'text-[#4B5563] hover:text-[#14284B]'
                    }`}
                  >
                    {DIFFICULTY_LABELS[lvl]}
                  </button>
                ))}
              </div>
              <p className="text-xs text-[#6B7280] mt-2">
                {DIFFICULTY_DESCRIPTIONS[difficulty]}
              </p>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <motion.button
                type="submit"
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#14284B] text-white font-semibold text-sm hover:bg-[#1E3A6E] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Jogar Solo</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  playTone('click', muted);
                  onGoDuel();
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#D6D3CB] bg-[#FAF9F6] text-[#14284B] font-semibold text-sm hover:border-[#14284B] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Swords className="w-4 h-4 text-[#B47B2B]" />
                <span>Duelar 1×1</span>
              </motion.button>
            </div>
          </form>
        </section>

        {/* Right: Minimalist Live Leaderboard */}
        <aside className="lg:col-span-5 bg-white border border-[#E4E2DC] rounded-xl p-6">
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E4E2DC]">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                <span
                  className={`w-2 h-2 rounded-full ${
                    connected ? 'bg-[#15803D]' : 'bg-[#D97706]'
                  }`}
                  aria-hidden="true"
                />
                <span>{connected ? 'Online ao vivo' : 'Conectando...'}</span>
              </div>
              <h2 className="font-display text-xl font-bold text-[#14284B] mt-0.5">
                Placar Online
              </h2>
            </div>

            <button
              type="button"
              onClick={() => {
                playTone('click', muted);
                onGoLeaderboard();
              }}
              className="text-xs font-semibold text-[#14284B] hover:underline cursor-pointer whitespace-nowrap"
            >
              Ver completo →
            </button>
          </div>

          {topFive.length === 0 ? (
            <div className="py-12 text-center">
              <Trophy className="w-7 h-7 text-[#B47B2B] mx-auto mb-2" />
              <p className="text-sm text-[#4B5563]">
                Nenhuma partida registrada ainda.
              </p>
              <p className="text-xs text-[#6B7280] mt-1">
                Seja o primeiro a entrar no placar.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#F1EFEA] mt-2">
              {topFive.map((entry, idx) => (
                <div
                  key={entry.id}
                  className="py-3 flex items-center justify-between gap-3 text-sm"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`font-mono font-bold tabular-nums w-6 shrink-0 ${
                        idx === 0 ? 'text-[#B47B2B]' : 'text-[#14284B]'
                      }`}
                    >
                      #{idx + 1}
                    </span>
                    <div className="truncate">
                      <div className="font-semibold text-[#181B20] truncate">
                        {entry.playerName}
                      </div>
                      <div className="text-xs text-[#6B7280]">
                        {entry.mode === 'duel' ? 'Duelo' : 'Solo'} ·{' '}
                        {DIFFICULTY_LABELS[entry.difficulty]}
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="font-mono font-semibold text-[#14284B] tabular-nums">
                      {entry.score.toLocaleString('pt-BR')} pts
                    </div>
                    <div className="text-xs font-mono text-[#6B7280] tabular-nums">
                      {entry.correctCount}/{entry.totalQuestions}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </aside>
      </div>
    </motion.div>
  );
};
