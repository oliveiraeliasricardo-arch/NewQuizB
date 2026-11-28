import React from 'react';

export type AppView = 'home' | 'solo' | 'duel' | 'leaderboard';

interface TopBarProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
}

export const TopBar: React.FC<TopBarProps> = ({ activeView, onNavigate }) => {
  const navItems: Array<{ id: AppView; label: string }> = [
    { id: 'home', label: 'Início' },
    { id: 'duel', label: 'Duelo 1×1' },
    { id: 'leaderboard', label: 'Placar Online' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F8F7F4]/95 backdrop-blur-sm border-b border-[#E4E2DC]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#14284B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14284B]"
        >
          Sola Scriptura
        </button>

        {/* Zone 2: Clean single-line text links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4B5563]"
        >
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14284B] ${
                  isActive
                    ? 'text-[#14284B] border-[#B47B2B] font-semibold'
                    : 'border-transparent hover:text-[#14284B] hover:border-[#D1CEC7]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('solo')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14284B] ${
              activeView === 'solo'
                ? 'bg-[#B47B2B] text-white'
                : 'bg-[#14284B] text-white hover:bg-[#1E3A6E]'
            }`}
          >
            Quiz Solo
          </button>
        </div>
      </div>

      {/* Mobile compact nav */}
      <nav
        aria-label="Navegação móvel"
        className="flex md:hidden items-center justify-around border-t border-[#E4E2DC] px-2 py-1.5 text-xs font-medium text-[#4B5563]"
      >
        {navItems.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`px-2 py-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                isActive ? 'text-[#14284B] font-semibold underline decoration-[#B47B2B] underline-offset-4' : ''
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
