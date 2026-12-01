import { Volume2, VolumeX } from 'lucide-react';
import React from 'react';
import { AppBrandIcon } from './AppBrandIcon.tsx';

export type AppView = 'home' | 'solo' | 'duel' | 'leaderboard';

interface TopBarProps {
  activeView: AppView;
  muted: boolean;
  onToggleMute: () => void;
  onNavigate: (view: AppView) => void;
}

const NAV_ITEMS: Array<{ id: AppView; label: string }> = [
  { id: 'home', label: 'Início' },
  { id: 'solo', label: 'Quiz Solo' },
  { id: 'duel', label: 'Duelo 1×1' },
  { id: 'leaderboard', label: 'Placar' },
];

export const TopBar: React.FC<TopBarProps> = ({
  activeView,
  muted,
  onToggleMute,
  onNavigate,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#160C04]/95 backdrop-blur-md border-b border-[#4A2B12]">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-12 flex items-center justify-between gap-4 sm:gap-8">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2.5 text-left cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B] group"
        >
          <AppBrandIcon className="w-7 h-7 rounded-lg" />
          <span className="font-display text-base sm:text-lg font-bold tracking-tight text-[#FAF0DC] group-hover:text-[#FDCB35] transition-colors whitespace-nowrap">
            Quiz Bíblico
          </span>
        </button>

        <nav
          aria-label="Navegação principal"
          className="flex items-center gap-3 sm:gap-6 text-xs sm:text-sm font-medium overflow-x-auto no-scrollbar"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  isActive
                    ? 'text-[#FDCB35] font-semibold'
                    : 'text-[#CBB290] hover:text-[#FAF0DC]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[9px] h-0.5 bg-[#F59E0B] rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? 'Ativar efeitos sonoros' : 'Silenciar efeitos sonoros'}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#4A2B12] bg-[#241307] text-xs font-medium text-[#C8AE8C] hover:text-[#FDCB35] hover:border-[#8D5524] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          <span className="hidden sm:inline">{muted ? 'Mudo' : 'Som'}</span>
        </button>
      </div>
    </header>
  );
};
