import React from 'react';

export type AppView = 'home' | 'solo' | 'duel' | 'leaderboard';

interface TopBarProps {
  onNavigate: (view: AppView) => void;
}

export const TopBar: React.FC<TopBarProps> = ({ onNavigate }) => {
  return (
    <header className="sticky top-0 z-40 bg-[#F8F7F4]/95 backdrop-blur-sm border-b border-[#E4E2DC]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-center">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#14284B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14284B]"
        >
          Quiz Bíblico
        </button>
      </div>
    </header>
  );
};
