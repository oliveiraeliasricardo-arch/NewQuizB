import { AlertTriangle, Trash2, Trophy } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import React, { useState } from 'react';
import type { Difficulty, LeaderboardEntry } from '../../shared/types.ts';
import {
  DIFFICULTY_LABELS,
  formatDurationMs,
  formatRelativeDate,
} from '../utils/labels.ts';
import { clearLeaderboardRequest, shouldUseStandaloneOffline } from '../utils/quizApi.ts';
import { playTone } from '../utils/sound.ts';

interface LeaderboardViewProps {
  entries: LeaderboardEntry[];
  connected: boolean;
  onlinePlayers: number;
  muted: boolean;
  onLeaderboardCleared: () => void;
  onStartSolo: () => void;
  onGoDuel: () => void;
  onGoHome: () => void;
}

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({
  entries,
  connected,
  onlinePlayers,
  muted,
  onLeaderboardCleared,
  onStartSolo,
  onGoDuel,
  onGoHome,
}) => {
  const [diffFilter, setDiffFilter] = useState<'all' | Difficulty>('all');
  const [modeFilter, setModeFilter] = useState<'all' | 'solo' | 'duel'>('all');
  const [confirmingClear, setConfirmingClear] = useState(false);
  const [clearing, setClearing] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null
  );

  const filtered = entries.filter((e) => {
    if (diffFilter !== 'all' && e.difficulty !== diffFilter) return false;
    if (modeFilter !== 'all' && e.mode !== modeFilter) return false;
    return true;
  });

  const isStandalone = shouldUseStandaloneOffline();

  const handleConfirmClear = async () => {
    setClearing(true);
    setStatusMessage(null);
    try {
      await clearLeaderboardRequest();
      onLeaderboardCleared();
      setConfirmingClear(false);
      setStatusMessage({
        type: 'ok',
        text: isStandalone ? 'Placar local zerado com sucesso.' : 'Placar online zerado com sucesso.',
      });
      playTone('click', muted);
    } catch {
      setStatusMessage({ type: 'err', text: 'Erro de conexão ao tentar zerar o placar.' });
      playTone('wrong', muted);
    } finally {
      setClearing(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-5xl mx-auto px-4 sm:px-6 py-10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#4E2E14]">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-[#CBB290] mb-2">
            <span
              className={`w-2 h-2 rounded-full ${
                connected ? 'bg-[#34D399]' : 'bg-[#FBBF24]'
              }`}
              aria-hidden="true"
            />
            <span>
              {connected
                ? `Atualização online em tempo real · ${onlinePlayers} ${
                    onlinePlayers === 1 ? 'jogador conectado' : 'jogadores conectados'
                  }`
                : isStandalone
                  ? 'Placar salvo localmente no aplicativo (modo offline)'
                  : 'Reconectando ao placar ao vivo...'}
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#FAF2E1] [text-wrap:balance]">
            Placar Online de Classificação
          </h1>
          <p className="text-sm sm:text-base text-[#CBB290] mt-1">
            Posições atualizadas automaticamente ao término de cada partida solo ou duelo 1×1.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onGoHome}
            className="px-4 py-2.5 text-sm font-semibold rounded-xl border border-[#5F3A1A] bg-[#2D190B] text-[#F2DEC0] hover:border-[#B47B2B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Início
          </button>
          <button
            type="button"
            onClick={onStartSolo}
            className="px-4 py-2.5 text-sm font-bold rounded-xl gold-cta transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            Jogar Quiz Solo
          </button>
          <button
            type="button"
            onClick={onGoDuel}
            className="px-4 py-2.5 text-sm font-semibold rounded-xl copper-cta transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            Ir para Duelo
          </button>
          {entries.length > 0 && (
            <button
              type="button"
              onClick={() => {
                playTone('click', muted);
                setStatusMessage(null);
                setConfirmingClear((prev) => !prev);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm font-semibold rounded-xl border border-[#7C2D2D] bg-[#331315] text-[#FCA5A5] hover:bg-[#45191C] hover:border-[#EF4444] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              Zerar Placar
            </button>
          )}
        </div>
      </div>

      {/* Inline Safe Confirmation Banner */}
      <AnimatePresence>
        {confirmingClear && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="mt-5 p-4 sm:p-5 rounded-2xl border border-[#EF4444]/55 bg-[#2E1113] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-[#F87171] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-[#FEE2E2]">
                  Confirmar limpeza de todos os registros do placar online?
                </p>
                <p className="text-xs text-[#FCA5A5]/85 mt-0.5">
                  Todas as pontuações salvas serão removidas para todos os jogadores conectados. Esta ação não pode ser desfeita.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                disabled={clearing}
                onClick={() => setConfirmingClear(false)}
                className="px-3.5 py-2 text-xs font-semibold rounded-xl border border-[#5F3A1A] bg-[#2D190B] text-[#F2DEC0] hover:border-[#B47B2B] transition-colors cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                disabled={clearing}
                onClick={handleConfirmClear}
                className="px-4 py-2 text-xs font-bold rounded-xl bg-[#DC2626] hover:bg-[#EF4444] text-white transition-colors disabled:opacity-60 cursor-pointer"
              >
                {clearing ? 'Zerando...' : 'Confirmar Limpeza'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {statusMessage && (
        <div
          role="status"
          className={`mt-4 px-4 py-3 rounded-xl border text-xs font-medium ${
            statusMessage.type === 'ok'
              ? 'bg-[#102E1C] border-[#22C55E]/50 text-[#86EFAC]'
              : 'bg-[#3A1417] border-[#EF4444]/50 text-[#FCA5A5]'
          }`}
        >
          {statusMessage.text}
        </div>
      )}

      {/* Filters */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#2D190B] border border-[#593517] rounded-xl">
          {(['all', 'facil', 'medio', 'dificil', 'misto'] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDiffFilter(d)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                diffFilter === d
                  ? 'bg-[#542C10] text-[#FDCB35] ring-1 ring-[#F59E0B]/35'
                  : 'text-[#C8AE8C] hover:text-[#FAF0DC]'
              }`}
            >
              {d === 'all' ? 'Todos os Níveis' : DIFFICULTY_LABELS[d]}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#2D190B] border border-[#593517] rounded-xl">
          {(['all', 'solo', 'duel'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setModeFilter(m)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                modeFilter === m
                  ? 'bg-[#542C10] text-[#FDCB35] ring-1 ring-[#F59E0B]/35'
                  : 'text-[#C8AE8C] hover:text-[#FAF0DC]'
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
            <Trophy className="w-10 h-10 text-[#F59E0B] mx-auto mb-3" />
            <h2 className="font-display text-xl font-semibold text-[#FAF2E1]">
              Nenhuma pontuação registrada neste filtro ainda
            </h2>
            <p className="text-sm text-[#CBB290] mt-1 max-w-md mx-auto">
              Conclua uma rodada de 20 questões no modo Solo ou no Duelo 1×1 para gravar seu nome no placar online.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#4E2E14] bg-[#201106] text-xs font-semibold text-[#C8AE8C]">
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
              <tbody className="divide-y divide-[#422610] text-sm">
                {filtered.map((entry, idx) => {
                  const pos = idx + 1;
                  return (
                    <tr
                      key={entry.id}
                      className={`transition-colors ${
                        pos === 1 ? 'bg-[#351D0C]/70' : 'hover:bg-[#311A0B]'
                      }`}
                    >
                      <td className="py-3.5 px-4 font-mono font-semibold tabular-nums">
                        <span
                          className={
                            pos === 1
                              ? 'text-[#FDCB35]'
                              : pos === 2
                              ? 'text-[#E5E7EB]'
                              : pos === 3
                              ? 'text-[#F59E0B]'
                              : 'text-[#A88967]'
                          }
                        >
                          #{String(pos).padStart(2, '0')}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-[#FAF2E1]">
                        {entry.playerName}
                      </td>
                      <td className="py-3.5 px-4 text-[#D6C1A6]">
                        {entry.mode === 'duel' ? 'Duelo 1×1' : 'Solo'}
                      </td>
                      <td className="py-3.5 px-4 text-[#D6C1A6]">
                        {DIFFICULTY_LABELS[entry.difficulty]}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums text-[#FAF0DC]">
                        {entry.correctCount}/{entry.totalQuestions}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-semibold tabular-nums text-[#FDCB35]">
                        {entry.score.toLocaleString('pt-BR')} pts
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums text-[#B89872]">
                        {formatDurationMs(entry.durationMs)}
                      </td>
                      <td className="py-3.5 px-4 text-right text-xs text-[#A88967] whitespace-nowrap">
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
