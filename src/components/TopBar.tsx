import React from 'react';

export type AppView = 'home' | 'solo' | 'duel' | 'leaderboard';

interface TopBarProps {
  onNavigate: (view: AppView) => void;
}

export const TopBar: React.FC<TopBarProps> = ({ onNavigate }) => {
  return (
    <header className="sticky top-0 z-40 bg-[#F7F5F0]/88 backdrop-blur-md border-b border-[#E5E0D5]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-center">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#14284B] hover:text-[#B47B2B] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14284B]"
        >
          Quiz Bíblico
        </button>
      </div>
    </header>
  );
};
