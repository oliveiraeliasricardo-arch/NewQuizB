import { Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import React, { useState } from 'react';
import type { Difficulty, LeaderboardEntry } from '../../shared/types.ts';
import {
  DIFFICULTY_LABELS,
  formatDurationMs,
  formatRelativeDate,
} from '../utils/labels.ts';

interface LeaderboardViewProps {
  entries: LeaderboardEntry[];
  connected: boolean;
  onlinePlayers: number;
  onStartSolo: () => void;
  onGoDuel: () => void;
  onGoHome: () => void;
}

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({
  entries,
  connected,
  onlinePlayers,
  onStartSolo,
  onGoDuel,
  onGoHome,
}) => {
  const [diffFilter, setDiffFilter] = useState<'all' | Difficulty>('all');
  const [modeFilter, setModeFilter] = useState<'all' | 'solo' | 'duel'>('all');

  const filtered = entries.filter((e) => {
    if (diffFilter !== 'all' && e.difficulty !== diffFilter) return false;
    if (modeFilter !== 'all' && e.mode !== modeFilter) return false;
    return true;
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-5xl mx-auto px-4 sm:px-6 py-10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E5E0D5]">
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
                ? `Atualização online em tempo real · ${onlinePlayers} ${
                    onlinePlayers === 1 ? 'jogador conectado' : 'jogadores conectados'
                  }`
                : 'Reconectando ao placar ao vivo...'}
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#14284B] [text-wrap:balance]">
            Placar Online de Classificação
          </h1>
          <p className="text-sm sm:text-base text-[#4B5563] mt-1">
            Posições atualizadas automaticamente ao término de cada partida solo ou duelo 1×1.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onGoHome}
            className="px-4 py-2.5 text-sm font-semibold rounded-xl border border-[#D8D2C5] bg-white text-[#4B5563] hover:text-[#14284B] hover:border-[#14284B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Início
          </button>
          <button
            type="button"
            onClick={onStartSolo}
            className="px-4 py-2.5 text-sm font-semibold rounded-xl bg-gradient-to-b from-[#1A335E] to-[#14284B] text-white hover:from-[#213F73] hover:to-[#18315C] transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
          >
            Jogar Quiz Solo
          </button>
          <button
            type="button"
            onClick={onGoDuel}
            className="px-4 py-2.5 text-sm font-semibold rounded-xl border border-[#14284B] bg-white text-[#14284B] hover:bg-[#F2EFE8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Ir para Duelo
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-1 p-1 bg-[#EFECE4] rounded-xl">
          {(['all', 'facil', 'medio', 'dificil'] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDiffFilter(d)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                diffFilter === d
                  ? 'bg-white text-[#14284B] shadow-xs ring-1 ring-[#14284B]/10'
                  : 'text-[#4B5563] hover:text-[#14284B]'
              }`}
            >
              {d === 'all' ? 'Todos os Níveis' : DIFFICULTY_LABELS[d]}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#EFECE4] rounded-xl">
          {(['all', 'solo', 'duel'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setModeFilter(m)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                modeFilter === m
                  ? 'bg-white text-[#14284B] shadow-xs ring-1 ring-[#14284B]/10'
                  : 'text-[#4B5563] hover:text-[#14284B]'
              }`}
            >
              {m === 'all' ? 'Todos os Modos' : m === 'solo' ? 'Solo (20q)' : 'Duelo 1×1'}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="mt-6 surface-card rounded-2xl overflow-hidden">
        {filtered.length === 0 ? (
          <div className="py-16 px-6 text-center">
            <Trophy className="w-10 h-10 text-[#B47B2B] mx-auto mb-3" />
            <h2 className="font-display text-xl font-semibold text-[#14284B]">
              Nenhuma pontuação registrada neste filtro ainda
            </h2>
            <p className="text-sm text-[#4B5563] mt-1 max-w-md mx-auto">
              Conclua uma rodada de 20 questões no modo Solo ou no Duelo 1×1 para gravar seu nome no placar online.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E5E0D5] bg-[#FAF8F4] text-xs font-semibold text-[#4B5563]">
                  <th className="py-3.5 px-4 w-20">Posição</th>
                  <th className="py-3.5 px-4">Jogador</th>
                  <th className="py-3.5 px-4">Modo</th>
                  <th className="py-3.5 px-4">Dificuldade</th>
                  <th className="py-3.5 px-4 text-right">Acertos / Pontos</th>
                  <th className="py-3.5 px-4 text-right">Pontuação</th>
                  <th className="py-3.5 px-4 text-right">Tempo</th>
                  <th className="py-3.5 px-4 text-right">Registro</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFECE4] text-sm">
                {filtered.map((entry, idx) => {
                  const pos = idx + 1;
                  return (
                    <tr
                      key={entry.id}
                      className={`transition-colors ${
                        pos === 1 ? 'bg-[#FDFBF6]' : 'hover:bg-[#FAF8F4]'
                      }`}
                    >
                      <td className="py-3.5 px-4 font-mono font-semibold tabular-nums">
                        <span
                          className={
                            pos === 1
                              ? 'text-[#B47B2B]'
                              : pos === 2
                              ? 'text-[#14284B]'
                              : pos === 3
                              ? 'text-[#8B5E34]'
                              : 'text-[#6B7280]'
                          }
                        >
                          #{String(pos).padStart(2, '0')}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-[#181B20]">
                        {entry.playerName}
                      </td>
                      <td className="py-3.5 px-4 text-[#4B5563]">
                        {entry.mode === 'duel' ? 'Duelo 1×1' : 'Solo'}
                      </td>
                      <td className="py-3.5 px-4 text-[#4B5563]">
                        {DIFFICULTY_LABELS[entry.difficulty]}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums text-[#181B20]">
                        {entry.correctCount}/{entry.totalQuestions}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-semibold tabular-nums text-[#14284B]">
                        {entry.score.toLocaleString('pt-BR')} pts
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums text-[#6B7280]">
                        {formatDurationMs(entry.durationMs)}
                      </td>
                      <td className="py-3.5 px-4 text-right text-xs text-[#6B7280] whitespace-nowrap">
                        {formatRelativeDate(entry.createdAt)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </motion.div>
  );
};
