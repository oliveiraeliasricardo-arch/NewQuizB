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
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#4E2E14]">
        <div>
          <h2 id="review-heading" className="font-display text-2xl font-bold text-[#FAF2E1]">
            Revisão Bíblica e Explicações ({items.length} Questões)
          </h2>
          <p className="text-sm text-[#CBB290] mt-1">
            Confira a resposta correta, a referência bíblica e a explicação doutrinária de cada questão.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#2E1A0B] border border-[#593517] rounded-xl self-start sm:self-auto shrink-0">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              filter === 'all'
                ? 'bg-[#4E2C12] text-[#FDCB35] ring-1 ring-[#F59E0B]/30'
                : 'text-[#C8AE8C] hover:text-[#FAF0DC]'
            }`}
          >
            Todas ({items.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('correct')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              filter === 'correct'
                ? 'bg-[#12311F] text-[#86EFAC] ring-1 ring-[#22C55E]/35'
                : 'text-[#C8AE8C] hover:text-[#FAF0DC]'
            }`}
          >
            {isDuel ? 'Pontos ganhos' : 'Acertos'} ({correctTotal})
          </button>
          <button
            type="button"
            onClick={() => setFilter('wrong')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              filter === 'wrong'
                ? 'bg-[#3A1417] text-[#FCA5A5] ring-1 ring-[#EF4444]/35'
                : 'text-[#C8AE8C] hover:text-[#FAF0DC]'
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
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#B89872] mb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono font-semibold text-[#FDCB35] tabular-nums">
                      Questão {String(item.questionNumber).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#FAF0DC]">{item.book}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>Nível {DIFFICULTY_LABELS[item.difficulty]}</span>
                  </div>

                  <div className="flex items-center gap-1.5 font-semibold">
                    {item.isCorrect ? (
                      <span className="inline-flex items-center gap-1 text-[#4ADE80]">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        {isDuel ? 'Você ganhou o ponto' : 'Resposta correta'}
                      </span>
                    ) : isDuel && item.winnerName ? (
                      <span className="inline-flex items-center gap-1 text-[#FCA5A5]">
                        <XCircle className="w-4 h-4 shrink-0" />
                        Ponto de {item.winnerName}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[#FCA5A5]">
                        <XCircle className="w-4 h-4 shrink-0" />
                        {item.selectedIndex === null ? 'Sem resposta' : 'Resposta incorreta'}
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="font-display text-lg font-semibold text-[#FAF2E1] leading-snug mb-4 [text-wrap:balance]">
                  {item.question}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {item.options.map((opt, idx) => {
                    const isCorrectOpt = idx === item.correctIndex;
                    const isUserOpt = idx === item.selectedIndex;
                    const isOpponentOpt = isDuel && idx === item.opponentSelectedIndex;

                    let style = 'border-[#593517] bg-[#331C0C] text-[#E6D4BC]';
                    let statusLabel = '';

                    if (isCorrectOpt) {
                      style = 'border-[#22C55E]/70 bg-[#102E1C] text-[#DCFCE7] font-medium';
                      statusLabel = '✓ Correta';
                    } else if (isUserOpt && userPickedWrong) {
                      style = 'border-[#EF4444]/70 bg-[#3B1316] text-[#FEE2E2]';
                      statusLabel = '✕ Sua resposta';
                    }

                    return (
                      <div
                        key={idx}
                        className={`border rounded-xl px-3.5 py-2.5 text-sm flex items-start justify-between gap-3 ${style}`}
                      >
                        <div className="flex items-start gap-2.5">
                          <span className="font-mono text-xs font-semibold mt-0.5 shrink-0 text-[#FDCB35]">
                            {OPTION_LETTERS[idx]}.
                          </span>
                          <span>{opt}</span>
                        </div>
                        <div className="text-xs font-semibold shrink-0 text-right">
                          {statusLabel && <div>{statusLabel}</div>}
                          {isUserOpt && isCorrectOpt && (
                            <div className="text-[#4ADE80]">Sua escolha</div>
                          )}
                          {isOpponentOpt && opponentName && (
                            <div className="text-[#C8AE8C] font-normal">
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
              <div className="px-5 sm:px-6 py-4 bg-[#201106] border-t border-[#4B2D13] flex flex-col gap-1.5 text-sm">
                <div className="flex items-center gap-2 font-semibold text-[#FDCB35]">
                  <BookOpen className="w-4 h-4 text-[#F59E0B] shrink-0" />
                  <span>Referência Bíblica: {item.reference}</span>
                </div>
                <p className="text-[#DFCCB3] leading-relaxed">
                  <span className="font-semibold text-[#FAF2E1]">Explicação: </span>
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
