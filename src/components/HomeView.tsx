import {
  ArrowRight,
  Award,
  Compass,
  Crown,
  Flame,
  Leaf,
  Swords,
} from 'lucide-react';
import { motion } from 'motion/react';
import React, { useEffect, useState } from 'react';
import type { Difficulty } from '../../shared/types.ts';
import {
  DIFFICULTY_DESCRIPTIONS,
  DIFFICULTY_LABELS,
  DIFFICULTY_SUBLABELS,
} from '../utils/labels.ts';
import { PLAYER_TITLES, type PlayerTitleId } from '../utils/playerTitles.ts';
import { fetchBankStats } from '../utils/quizApi.ts';
import { playTone } from '../utils/sound.ts';
import { AppBrandIcon } from './AppBrandIcon.tsx';
import { TitleEmblemIcon } from './TitleEmblemIcon.tsx';

interface HomeViewProps {
  playerName: string;
  playerTitle: PlayerTitleId;
  difficulty: Difficulty;
  muted: boolean;
  onToggleMute: () => void;
  onPlayerNameChange: (name: string) => void;
  onPlayerTitleChange: (id: PlayerTitleId) => void;
  onDifficultyChange: (diff: Difficulty) => void;
  onStartSoloImmediate: () => void;
  onGoDuel: () => void;
  onGoLeaderboard: () => void;
}

const DEFAULT_COUNTS: Record<Difficulty, number> = {
  facil: 60,
  medio: 463,
  dificil: 977,
  misto: 1500,
};

const LEVEL_STYLES: Record<
  Difficulty,
  {
    base: string;
    active: string;
    titleColor: string;
    subColor: string;
    icon: React.ReactNode;
  }
> = {
  facil: {
    base: 'bg-[#0F2418]/90 border-[#255237] hover:border-[#397E54]',
    active: 'bg-[#122D1E] border-[#34D399] ring-1 ring-[#34D399]/40',
    titleColor: 'text-[#B8F3CD]',
    subColor: 'text-[#86C99F]',
    icon: <Leaf className="w-4 h-4 sm:w-5 sm:h-5 text-[#4ADE80] shrink-0" />,
  },
  medio: {
    base: 'bg-[#111F35]/90 border-[#274672] hover:border-[#3E6CAE]',
    active: 'bg-[#152844] border-[#60A5FA] ring-1 ring-[#60A5FA]/40',
    titleColor: 'text-[#BFDBFE]',
    subColor: 'text-[#93B8E8]',
    icon: <Compass className="w-4 h-4 sm:w-5 sm:h-5 text-[#60A5FA] shrink-0" />,
  },
  dificil: {
    base: 'bg-[#2B1214]/90 border-[#68272B] hover:border-[#983A3F]',
    active: 'bg-[#361619] border-[#F87171] ring-1 ring-[#F87171]/40',
    titleColor: 'text-[#FED7D7]',
    subColor: 'text-[#E59D9D]',
    icon: <Flame className="w-4 h-4 sm:w-5 sm:h-5 text-[#FB7185] shrink-0" />,
  },
  misto: {
    base: 'bg-[#22122F]/90 border-[#572B78] hover:border-[#7E42AA]',
    active: 'bg-[#2B163B] border-[#C084FC] ring-1 ring-[#C084FC]/40',
    titleColor: 'text-[#E9D5FF]',
    subColor: 'text-[#C59CEB]',
    icon: <Crown className="w-4 h-4 sm:w-5 sm:h-5 text-[#FACC15] shrink-0" />,
  },
};

export const HomeView: React.FC<HomeViewProps> = ({
  playerName,
  playerTitle,
  difficulty,
  muted,
  onPlayerNameChange,
  onPlayerTitleChange,
  onDifficultyChange,
  onStartSoloImmediate,
  onGoDuel,
  onGoLeaderboard,
}) => {
  const [nameError, setNameError] = useState<string | null>(null);
  const [counts, setCounts] = useState<Record<Difficulty, number>>(DEFAULT_COUNTS);

  useEffect(() => {
    let active = true;
    fetchBankStats()
      .then((data) => {
        if (!active || !data?.byDifficulty) return;
        setCounts({
          facil: data.byDifficulty.facil ?? DEFAULT_COUNTS.facil,
          medio: data.byDifficulty.medio ?? DEFAULT_COUNTS.medio,
          dificil: data.byDifficulty.dificil ?? DEFAULT_COUNTS.dificil,
          misto: data.byDifficulty.misto ?? data.totalQuestions ?? DEFAULT_COUNTS.misto,
        });
      })
      .catch(() => {
        // Keep defaults if unavailable
      });
    return () => {
      active = false;
    };
  }, []);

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

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-6xl mx-auto px-3 sm:px-6 py-2.5 sm:py-4"
    >
      {/* Compact Hero Header with Custom Brand Icon */}
      <header className="flex items-center justify-between gap-3 mb-3 sm:mb-4">
        <div className="flex items-center gap-3 min-w-0">
          <AppBrandIcon className="w-11 h-11 sm:w-13 sm:h-13 rounded-2xl" />
          <div className="min-w-0">
            <h1 className="font-display text-xl sm:text-3xl font-bold text-[#FAF2E1] tracking-tight leading-tight truncate">
              Quiz da Bíblia Sagrada
            </h1>
            <p className="text-xs sm:text-sm text-[#CBB290] leading-snug truncate">
              De <strong className="font-semibold text-[#FAF2E1]">Gênesis ao Apocalipse</strong> · 20 questões por rodada com gabarito imediato
            </p>
          </div>
        </div>
        <div className="hidden md:block text-right text-xs text-[#AE8C69] shrink-0">
          <span className="font-mono font-semibold text-[#FDCB35] tabular-nums">
            {counts.misto.toLocaleString('pt-BR')}
          </span>{' '}
          questões bíblicas
        </div>
      </header>

      {/* Single-Viewport Two-Column Sanctuary Workspace */}
      <form
        onSubmit={handleSoloSubmit}
        className="surface-card rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-5 items-stretch"
      >
        {/* Left Column: Player Identity, Emblems & Primary Actions */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-3">
          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#4B290F] border border-[#7C481E] text-[#F59E0B] font-mono text-xs font-bold flex items-center justify-center shrink-0">
                    1
                  </span>
                  <label
                    htmlFor="home-player-name"
                    className="font-semibold text-sm sm:text-base text-[#FAF0DC]"
                  >
                    Nome do Jogador
                  </label>
                </div>
                <span className="text-[11px] text-[#AE8C69] truncate">
                  Para placar e duelo
                </span>
              </div>

              <input
                id="home-player-name"
                type="text"
                maxLength={28}
                value={playerName}
                onChange={(e) => {
                  onPlayerNameChange(e.target.value);
                  if (nameError) setNameError(null);
                }}
                placeholder="Ex: Pedro, Maria, Daniel..."
                className="w-full px-3.5 py-2.5 text-sm sm:text-base rounded-xl sanctuary-input transition-all"
              />

              {nameError && (
                <p role="alert" className="text-xs font-medium text-[#FCA5A5] mt-1.5">
                  {nameError}
                </p>
              )}
            </div>

            <div>
              <span className="block text-xs font-medium text-[#CBB290] mb-1.5">
                Emblema do jogador:
              </span>
              <div className="grid grid-cols-4 gap-1.5">
                {PLAYER_TITLES.map((item) => {
                  const selected = playerTitle === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        playTone('click', muted);
                        onPlayerTitleChange(item.id);
                      }}
                      className={`flex flex-col items-center justify-center gap-1 py-1.5 px-1.5 rounded-xl border transition-all cursor-pointer min-h-[46px] sm:min-h-[54px] ${
                        selected
                          ? 'bg-[#542C10] border-[#F59E0B] ring-1 ring-[#F59E0B]/40 shadow-sm'
                          : 'bg-[#331C0C] border-[#593517] hover:border-[#8D5524] hover:bg-[#3B200E]'
                      }`}
                    >
                      <TitleEmblemIcon titleId={item.id} className="w-4 h-4 sm:w-5 sm:h-5" />
                      <span
                        className={`text-[10px] sm:text-[11px] font-medium truncate max-w-full ${
                          selected ? 'text-[#FAF2E1]' : 'text-[#C8AE8C]'
                        }`}
                      >
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Action Buttons Stack (Desktop bottom-left, compact mobile) */}
          <div className="space-y-2 pt-1">
            <motion.button
              type="submit"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.99 }}
              className="w-full py-3 px-4 rounded-xl gold-cta font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-all cursor-pointer min-h-[44px]"
            >
              <span>Iniciar Quiz (20 Questões)</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </motion.button>

            <div className="grid grid-cols-2 gap-2">
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => {
                  playTone('click', muted);
                  onGoDuel();
                }}
                className="py-2.5 px-3 rounded-xl copper-cta font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all cursor-pointer min-h-[44px] whitespace-nowrap"
              >
                <Swords className="w-4 h-4 text-[#FCD34D] shrink-0" />
                <span>Duelo 1×1</span>
              </motion.button>

              <button
                type="button"
                onClick={() => {
                  playTone('click', muted);
                  onGoLeaderboard();
                }}
                className="py-2.5 px-3 rounded-xl bg-[#2E1A0C] border border-[#613B19] hover:border-[#B47B2B] hover:bg-[#37200F] text-[#F2DEC0] font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all cursor-pointer min-h-[44px] whitespace-nowrap"
              >
                <Award className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <span>Ver Placar</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: 2x2 Difficulty Grid */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#4B290F] border border-[#7C481E] text-[#F59E0B] font-mono text-xs font-bold flex items-center justify-center shrink-0">
                2
              </span>
              <span className="font-semibold text-sm sm:text-base text-[#FAF0DC]">
                Nível de Dificuldade
              </span>
            </div>
            <span className="text-[11px] sm:text-xs text-[#AE8C69] whitespace-nowrap">
              3 níveis · modo misto
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:gap-3 flex-1">
            {(['facil', 'medio', 'dificil', 'misto'] as const).map((lvl) => {
              const selected = difficulty === lvl;
              const style = LEVEL_STYLES[lvl];
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    playTone('click', muted);
                    onDifficultyChange(lvl);
                  }}
                  className={`flex flex-col justify-between text-left p-2.5 sm:p-4 rounded-xl sm:rounded-2xl border transition-all cursor-pointer ${
                    selected ? style.active : style.base
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1.5">
                      <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                        {style.icon}
                        <span className={`font-semibold text-sm sm:text-base truncate ${style.titleColor}`}>
                          {DIFFICULTY_LABELS[lvl]}
                        </span>
                      </div>
                      <span className={`hidden sm:inline text-[11px] font-medium whitespace-nowrap shrink-0 ${style.subColor}`}>
                        {DIFFICULTY_SUBLABELS[lvl]}
                      </span>
                    </div>

                    <p className="text-[11px] sm:text-xs text-[#D6C1A6] mt-1 sm:mt-2 leading-snug line-clamp-2 sm:line-clamp-3">
                      {DIFFICULTY_DESCRIPTIONS[lvl]}
                    </p>
                  </div>

                  <div className="mt-2 pt-1.5 sm:pt-2.5 border-t border-white/10 flex items-center justify-between gap-1 text-[11px] sm:text-xs">
                    <span className={`sm:hidden font-medium ${style.subColor}`}>
                      {DIFFICULTY_SUBLABELS[lvl]}
                    </span>
                    <span className="hidden sm:inline text-[#A89278]">Acervo:</span>
                    <span className="font-mono font-semibold text-[#FAF0DC] tabular-nums whitespace-nowrap">
                      {counts[lvl].toLocaleString('pt-BR')} q.
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </form>
    </motion.div>
  );
};
