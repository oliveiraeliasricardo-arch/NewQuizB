import {
  ArrowRight,
  Award,
  Compass,
  Crown,
  Flame,
  Leaf,
  Swords,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { motion } from 'motion/react';
import React, { useEffect, useState } from 'react';
import type { BankStats, Difficulty } from '../../shared/types.ts';
import {
  DIFFICULTY_DESCRIPTIONS,
  DIFFICULTY_LABELS,
  DIFFICULTY_SUBLABELS,
} from '../utils/labels.ts';
import { PLAYER_TITLES, type PlayerTitleId } from '../utils/playerTitles.ts';
import { playTone } from '../utils/sound.ts';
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
  facil: 444,
  medio: 683,
  dificil: 373,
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
    active: 'bg-[#122D1E] border-[#34D399] ring-1 ring-[#34D399]/35',
    titleColor: 'text-[#B8F3CD]',
    subColor: 'text-[#86C99F]',
    icon: <Leaf className="w-5 h-5 text-[#4ADE80] shrink-0" />,
  },
  medio: {
    base: 'bg-[#111F35]/90 border-[#274672] hover:border-[#3E6CAE]',
    active: 'bg-[#152844] border-[#60A5FA] ring-1 ring-[#60A5FA]/35',
    titleColor: 'text-[#BFDBFE]',
    subColor: 'text-[#93B8E8]',
    icon: <Compass className="w-5 h-5 text-[#60A5FA] shrink-0" />,
  },
  dificil: {
    base: 'bg-[#2B1214]/90 border-[#68272B] hover:border-[#983A3F]',
    active: 'bg-[#361619] border-[#F87171] ring-1 ring-[#F87171]/35',
    titleColor: 'text-[#FED7D7]',
    subColor: 'text-[#E59D9D]',
    icon: <Flame className="w-5 h-5 text-[#FB7185] shrink-0" />,
  },
  misto: {
    base: 'bg-[#22122F]/90 border-[#572B78] hover:border-[#7E42AA]',
    active: 'bg-[#2B163B] border-[#C084FC] ring-1 ring-[#C084FC]/35',
    titleColor: 'text-[#E9D5FF]',
    subColor: 'text-[#C59CEB]',
    icon: <Crown className="w-5 h-5 text-[#FACC15] shrink-0" />,
  },
};

export const HomeView: React.FC<HomeViewProps> = ({
  playerName,
  playerTitle,
  difficulty,
  muted,
  onToggleMute,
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
    fetch('/api/stats')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: BankStats | null) => {
        if (!active || !data?.byDifficulty) return;
        setCounts({
          facil: data.byDifficulty.facil ?? DEFAULT_COUNTS.facil,
          medio: data.byDifficulty.medio ?? DEFAULT_COUNTS.medio,
          dificil: data.byDifficulty.dificil ?? DEFAULT_COUNTS.dificil,
          misto: data.byDifficulty.misto ?? data.totalQuestions ?? DEFAULT_COUNTS.misto,
        });
      })
      .catch(() => {
        // Keep defaults if offline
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
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-2xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-10"
    >
      {/* Centered Editorial Sanctuary Title */}
      <header className="text-center mb-7 sm:mb-9">
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#FAF2E1] tracking-tight leading-[1.12] [text-wrap:balance]">
          Quiz da Bíblia Sagrada
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#CBB290] leading-relaxed max-w-xl mx-auto">
          Teste seus conhecimentos sagrados do livro de{' '}
          <strong className="font-semibold text-[#FAF2E1]">Gênesis ao Apocalipse</strong>. Cada
          rodada contém <strong className="font-semibold text-[#FAF2E1]">20 questões</strong>{' '}
          sorteadas, com gabarito imediato e explicações versículo a versículo.
        </p>

        <div className="mt-3 flex justify-center">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Ativar efeitos sonoros' : 'Silenciar efeitos sonoros'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#C8A984] hover:text-[#FDCB35] hover:bg-[#2E190B] transition-colors cursor-pointer whitespace-nowrap"
          >
            {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            <span>{muted ? 'Som desativado' : 'Som ativado'}</span>
          </button>
        </div>
      </header>

      {/* Main Warm Mahogany Card */}
      <form
        onSubmit={handleSoloSubmit}
        className="surface-card rounded-3xl p-5 sm:p-8 space-y-7"
      >
        {/* Step 1: Player Name + Title Emblem */}
        <section>
          <div className="flex items-start justify-between gap-4 mb-3.5">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-[#4B290F] border border-[#7C481E] text-[#F59E0B] font-mono text-xs font-bold flex items-center justify-center shrink-0">
                1
              </span>
              <label
                htmlFor="home-player-name"
                className="font-semibold text-base text-[#FAF0DC]"
              >
                Nome do Jogador
              </label>
            </div>
            <span className="text-xs text-[#AE8C69] text-right leading-snug max-w-[170px]">
              Aparecerá no placar com posições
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
            placeholder="Ex: Pedro, Maria, Discípulo João..."
            className="w-full px-4 py-3.5 text-base rounded-2xl sanctuary-input transition-all"
          />

          {nameError && (
            <p role="alert" className="text-xs font-medium text-[#FCA5A5] mt-2">
              {nameError}
            </p>
          )}

          <div className="mt-5">
            <span className="block text-xs font-medium text-[#CBB290] mb-2.5">
              Escolha seu emblema ou título:
            </span>
            <div className="grid grid-cols-4 gap-2 sm:gap-2.5">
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
                    className={`flex flex-col items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl border transition-all cursor-pointer min-h-[68px] ${
                      selected
                        ? 'bg-[#542C10] border-[#F59E0B] ring-1 ring-[#F59E0B]/40 shadow-sm'
                        : 'bg-[#331C0C] border-[#593517] hover:border-[#8D5524] hover:bg-[#3B200E]'
                    }`}
                  >
                    <TitleEmblemIcon titleId={item.id} className="w-5 h-5" />
                    <span
                      className={`text-[11px] sm:text-xs font-medium truncate max-w-full ${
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
        </section>

        {/* Step 2: Difficulty Cards */}
        <section>
          <div className="flex items-start justify-between gap-4 mb-3.5">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-[#4B290F] border border-[#7C481E] text-[#F59E0B] font-mono text-xs font-bold flex items-center justify-center shrink-0">
                2
              </span>
              <span className="font-semibold text-base text-[#FAF0DC]">
                Nível de Dificuldade
              </span>
            </div>
            <span className="text-xs text-[#AE8C69] text-right leading-snug max-w-[165px]">
              3 níveis oficiais + modo misto
            </span>
          </div>

          <div className="space-y-3">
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
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer ${
                    selected ? style.active : style.base
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      {style.icon}
                      <span className={`font-semibold text-base sm:text-lg ${style.titleColor}`}>
                        {DIFFICULTY_LABELS[lvl]}
                      </span>
                    </div>
                    <span className={`text-xs font-medium ${style.subColor}`}>
                      {DIFFICULTY_SUBLABELS[lvl]}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#D6C1A6] mt-2 leading-relaxed">
                    {DIFFICULTY_DESCRIPTIONS[lvl]}
                  </p>

                  <div className="mt-3.5 pt-3 border-t border-white/10 flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#A89278]">Acervo disponível:</span>
                    <span className="font-mono font-semibold text-[#FAF0DC] tabular-nums">
                      {counts[lvl].toLocaleString('pt-BR')} questões
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Action Buttons Stack */}
        <div className="space-y-3 pt-1">
          <motion.button
            type="submit"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.99 }}
            className="w-full py-4 px-6 rounded-2xl gold-cta font-bold text-base flex items-center justify-center gap-2.5 transition-all cursor-pointer"
          >
            <span>Iniciar Quiz (20 Questões)</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => {
              playTone('click', muted);
              onGoDuel();
            }}
            className="w-full py-3.5 px-6 rounded-2xl copper-cta font-semibold text-sm sm:text-base flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <Swords className="w-4 h-4 text-[#FCD34D]" />
            <span>Duelo (2 Jogadores)</span>
          </motion.button>

          <button
            type="button"
            onClick={() => {
              playTone('click', muted);
              onGoLeaderboard();
            }}
            className="w-full py-3.5 px-6 rounded-2xl bg-[#2E1A0C] border border-[#613B19] hover:border-[#B47B2B] hover:bg-[#37200F] text-[#F2DEC0] font-semibold text-sm sm:text-base flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <Award className="w-4 h-4 text-[#F59E0B]" />
            <span>Ver Placar</span>
          </button>
        </div>
      </form>
    </motion.div>
  );
};
