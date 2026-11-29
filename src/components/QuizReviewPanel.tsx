import { BookOpen, CheckCircle2, XCircle } from 'lucide-react';
import React, { useState } from 'react';
import type { ReviewItem } from '../../shared/types.ts';
import { DIFFICULTY_LABELS, OPTION_LETTERS } from '../utils/labels.ts';

interface QuizReviewPanelProps {
  items: ReviewItem[];
  isDuel?: boolean;
  opponentName?: string;
}

export const QuizReviewPanel: React.FC<QuizReviewPanelProps> = ({
  items,
  isDuel = false,
  opponentName,
}) => {
  const [filter, setFilter] = useState<'all' | 'correct' | 'wrong'>('all');

  const filteredItems = items.filter((item) => {
    if (filter === 'correct') return item.isCorrect;
    if (filter === 'wrong') return !item.isCorrect;
    return true;
  });

  const correctTotal = items.filter((i) => i.isCorrect).length;
  const wrongTotal = items.length - correctTotal;

  return (
    <section aria-labelledby="review-heading" className="mt-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#E5E0D5]">
        <div>
          <h2 id="review-heading" className="font-display text-2xl font-bold text-[#14284B]">
            Revisão Bíblica e Explicações ({items.length} Questões)
          </h2>
          <p className="text-sm text-[#4B5563] mt-1">
            Confira a resposta correta, a referência bíblica e a explicação doutrinária de cada questão.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#EFECE4] rounded-xl self-start sm:self-auto shrink-0">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              filter === 'all'
                ? 'bg-white text-[#14284B] shadow-xs ring-1 ring-[#14284B]/10'
                : 'text-[#4B5563] hover:text-[#14284B]'
            }`}
          >
            Todas ({items.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('correct')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              filter === 'correct'
                ? 'bg-white text-[#15803D] shadow-xs ring-1 ring-[#15803D]/15'
                : 'text-[#4B5563] hover:text-[#14284B]'
            }`}
          >
            {isDuel ? 'Pontos ganhos' : 'Acertos'} ({correctTotal})
          </button>
          <button
            type="button"
            onClick={() => setFilter('wrong')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              filter === 'wrong'
                ? 'bg-white text-[#B91C1C] shadow-xs ring-1 ring-[#B91C1C]/15'
                : 'text-[#4B5563] hover:text-[#14284B]'
            }`}
          >
            {isDuel ? 'Não pontuadas' : 'Erros'} ({wrongTotal})
          </button>
        </div>
      </div>

      <div className="mt-6 space-y-5">
        {filteredItems.map((item) => {
          const userPickedWrong =
            item.selectedIndex !== null && item.selectedIndex !== item.correctIndex;

          return (
            <article
              key={item.questionId}
              className="surface-card rounded-2xl overflow-hidden"
            >
              <div className="p-5 sm:p-6">
                {/* Quiet unboxed metadata line */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B7280] mb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono font-semibold text-[#14284B] tabular-nums">
                      Questão {String(item.questionNumber).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.book}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>Nível {DIFFICULTY_LABELS[item.difficulty]}</span>
                  </div>

                  <div className="flex items-center gap-1.5 font-semibold">
                    {item.isCorrect ? (
                      <span className="inline-flex items-center gap-1 text-[#15803D]">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        {isDuel ? 'Você ganhou o ponto' : 'Resposta correta'}
                      </span>
                    ) : isDuel && item.winnerName ? (
                      <span className="inline-flex items-center gap-1 text-[#B91C1C]">
                        <XCircle className="w-4 h-4 shrink-0" />
                        Ponto de {item.winnerName}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[#B91C1C]">
                        <XCircle className="w-4 h-4 shrink-0" />
                        {item.selectedIndex === null ? 'Sem resposta' : 'Resposta incorreta'}
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="font-display text-lg font-semibold text-[#181B20] leading-snug mb-4 [text-wrap:balance]">
                  {item.question}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {item.options.map((opt, idx) => {
                    const isCorrectOpt = idx === item.correctIndex;
                    const isUserOpt = idx === item.selectedIndex;
                    const isOpponentOpt = isDuel && idx === item.opponentSelectedIndex;

                    let style = 'border-[#E5E0D5] bg-[#FAF8F4] text-[#374151]';
                    let statusLabel = '';

                    if (isCorrectOpt) {
                      style = 'border-[#15803D] bg-[#ECFDF5] text-[#14532D] font-medium';
                      statusLabel = '✓ Correta';
                    } else if (isUserOpt && userPickedWrong) {
                      style = 'border-[#B91C1C] bg-[#FEF2F2] text-[#7F1D1D]';
                      statusLabel = '✕ Sua resposta';
                    }

                    return (
                      <div
                        key={idx}
                        className={`border rounded-xl px-3.5 py-2.5 text-sm flex items-start justify-between gap-3 ${style}`}
                      >
                        <div className="flex items-start gap-2.5">
                          <span className="font-mono text-xs font-semibold mt-0.5 shrink-0">
                            {OPTION_LETTERS[idx]}.
                          </span>
                          <span>{opt}</span>
                        </div>
                        <div className="text-xs font-semibold shrink-0 text-right">
                          {statusLabel && <div>{statusLabel}</div>}
                          {isUserOpt && isCorrectOpt && (
                            <div className="text-[#15803D]">Sua escolha</div>
                          )}
                          {isOpponentOpt && opponentName && (
                            <div className="text-[#6B7280] font-normal">
                              {opponentName}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Explicação & Referência Bíblica */}
              <div className="px-5 sm:px-6 py-4 bg-[#FAF8F3] border-t border-[#EAE5DA] flex flex-col gap-1.5 text-sm">
                <div className="flex items-center gap-2 font-semibold text-[#14284B]">
                  <BookOpen className="w-4 h-4 text-[#B47B2B] shrink-0" />
                  <span>Referência Bíblica: {item.reference}</span>
                </div>
                <p className="text-[#374151] leading-relaxed">
                  <span className="font-semibold text-[#181B20]">Explicação: </span>
                  {item.explanation}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
