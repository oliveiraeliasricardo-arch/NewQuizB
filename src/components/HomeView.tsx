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
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [crestImgFailed, setCrestImgFailed] = useState(false);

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
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left: Editorial Intro & Quiz Launcher */}
        <section className="lg:col-span-7">
          <div className="flex items-center justify-between gap-4 mb-3">
            <div className="text-xs font-medium text-[#6B7280] tracking-wide">
              Gênesis ao Apocalipse · Doutrina Adventista · 20 Questões
            </div>
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? 'Ativar efeitos sonoros' : 'Silenciar efeitos sonoros'}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium text-[#4B5563] hover:text-[#14284B] hover:bg-[#ECE8DF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span>{muted ? 'Som desativado' : 'Som ativado'}</span>
            </button>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#14284B] leading-[1.08] tracking-tight [text-wrap:balance]">
            Quiz Bíblico
          </h1>
          <div className="w-14 h-0.5 bg-[#B47B2B] mt-3.5 mb-3.5 rounded-full" aria-hidden="true" />
          <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed max-w-lg">
            Teste seus conhecimentos das Escrituras em 20 perguntas com explicação e referência bíblica ao final, ou desafie outro jogador em tempo real.
          </p>

          <form
            onSubmit={handleSoloSubmit}
            className="mt-7 surface-card rounded-2xl overflow-hidden"
          >
            <div
              className="h-1 w-full bg-gradient-to-r from-[#14284B] via-[#B47B2B] to-[#14284B]"
              aria-hidden="true"
            />
            <div className="p-6 sm:p-7 space-y-5">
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
                  className="w-full px-4 py-3 text-base bg-[#FAF8F4] border border-[#D8D2C5] rounded-xl text-[#181B20] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#14284B] focus:ring-2 focus:ring-[#14284B]/12 transition-all"
                />
                {nameError && (
                  <p role="alert" className="text-xs font-medium text-[#B91C1C] mt-1.5">
                    {nameError}
                  </p>
                )}
              </div>

              <div>
                <span className="block text-sm font-semibold text-[#181B20] mb-1.5">
                  Nível de Dificuldade
                </span>
                <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#EFECE4] rounded-xl">
                  {(['facil', 'medio', 'dificil'] as const).map((lvl) => {
                    const active = difficulty === lvl;
                    return (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => {
                          playTone('click', muted);
                          onDifficultyChange(lvl);
                        }}
                        className={`py-2.5 px-3 text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-white text-[#14284B] shadow-sm ring-1 ring-[#14284B]/10'
                            : 'text-[#4B5563] hover:text-[#14284B]'
                        }`}
                      >
                        {DIFFICULTY_LABELS[lvl]}
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-[#6B7280] mt-2 leading-relaxed">
                  {DIFFICULTY_DESCRIPTIONS[difficulty]}
                </p>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <motion.button
                  type="submit"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-b from-[#1A335E] to-[#14284B] text-white font-semibold text-sm shadow-sm hover:from-[#213F73] hover:to-[#18315C] transition-all cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Jogar Solo</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    playTone('click', muted);
                    onGoDuel();
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[#D8D2C5] bg-[#FAF8F4] text-[#14284B] font-semibold text-sm hover:border-[#B47B2B] hover:bg-[#F5EFE3] transition-all cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Swords className="w-4 h-4 text-[#B47B2B]" />
                  <span>Duelar 1×1</span>
                </motion.button>
              </div>
            </div>
          </form>
        </section>

        {/* Right: Framed Scripture Banner + Live Leaderboard */}
        <aside className="lg:col-span-5 surface-card rounded-2xl overflow-hidden">
          <div className="relative h-36 bg-gradient-to-br from-[#0D1B33] to-[#1B355F] overflow-hidden">
            {!heroImgFailed && (
              <img
                src="/src/assets/images/hero_open_scripture_1795857071298.jpg"
                alt="Bíblia sagrada aberta sobre estante clássica iluminada"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="w-full h-full object-cover object-center opacity-85"
              />
            )}
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#0D1B33]/92 via-[#0D1B33]/48 to-[#0D1B33]/15"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-200">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      connected ? 'bg-[#34D399]' : 'bg-[#FBBF24]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{connected ? 'Online ao vivo' : 'Conectando...'}</span>
                </div>
                <h2 className="font-display text-xl font-bold text-white mt-0.5">
                  Placar Online
                </h2>
              </div>

              <button
                type="button"
                onClick={() => {
                  playTone('click', muted);
                  onGoLeaderboard();
                }}
                className="text-xs font-semibold text-[#FCD34D] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Ver completo →
              </button>
            </div>
          </div>

          <div className="p-5 sm:p-6">
            {topFive.length === 0 ? (
              <div className="py-10 text-center">
                <Trophy className="w-7 h-7 text-[#B47B2B] mx-auto mb-2" />
                <p className="text-sm font-medium text-[#374151]">
                  Nenhuma partida registrada ainda.
                </p>
                <p className="text-xs text-[#6B7280] mt-1">
                  Seja o primeiro a entrar no placar.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-[#F1EFEA]">
                {topFive.map((entry, idx) => {
                  const rankColor =
                    idx === 0
                      ? 'text-[#B47B2B]'
                      : idx === 1
                      ? 'text-[#14284B]'
                      : idx === 2
                      ? 'text-[#8B5E34]'
                      : 'text-[#6B7280]';
                  return (
                    <div
                      key={entry.id}
                      className="py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-3 text-sm"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className={`font-mono font-bold tabular-nums w-6 shrink-0 ${rankColor}`}>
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
                  );
                })}
              </div>
            )}

            <div className="mt-5 pt-4 border-t border-[#EAE6DD] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#0D1B33] overflow-hidden shrink-0 flex items-center justify-center border border-[#B47B2B]/30">
                  {!crestImgFailed ? (
                    <img
                      src="/src/assets/images/duel_crest_emblem_1795857071505.jpg"
                      alt="Emblema dourado do duelo bíblico"
                      referrerPolicy="no-referrer"
                      onError={() => setCrestImgFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Swords className="w-4 h-4 text-[#FBBF24]" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#14284B] truncate">
                    Arena de Duelo 1×1
                  </div>
                  <div className="text-xs text-[#6B7280] truncate">
                    Mesmas 20 questões em tempo real
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  playTone('click', muted);
                  onGoDuel();
                }}
                className="px-3.5 py-2 rounded-lg bg-[#FAF8F4] border border-[#D8D2C5] text-xs font-semibold text-[#14284B] hover:border-[#14284B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Desafiar
              </button>
            </div>
          </div>
        </aside>
      </div>
    </motion.div>
  );
};
