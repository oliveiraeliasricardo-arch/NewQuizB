import React from 'react';

export type AppView = 'home' | 'solo' | 'duel' | 'leaderboard';

interface TopBarProps {
  onNavigate: (view: AppView) => void;
}

export const TopBar: React.FC<TopBarProps> = ({ onNavigate }) => {
  return (
    <header className="sticky top-0 z-40 bg-[#160C04]/90 backdrop-blur-md border-b border-[#4A2B12]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-center">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#FAF0DC] hover:text-[#FDCB35] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B]"
        >
          Quiz Bíblico
        </button>
      </div>
    </header>
  );
};
