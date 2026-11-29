import { MotionConfig } from 'motion/react';
import { useEffect, useState } from 'react';
import type { Difficulty } from '../shared/types.ts';
import { DuelView } from './components/DuelView.tsx';
import { HomeView } from './components/HomeView.tsx';
import { LeaderboardView } from './components/LeaderboardView.tsx';
import { SoloQuizView } from './components/SoloQuizView.tsx';
import { type AppView, TopBar } from './components/TopBar.tsx';
import { useQuizSocket } from './hooks/useQuizSocket.ts';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('home');
  const [playerName, setPlayerName] = useState('');
  const [difficulty, setDifficulty] = useState<Difficulty>('facil');
  const [soloAutoStartSignal, setSoloAutoStartSignal] = useState(0);
  const [initialJoinCode, setInitialJoinCode] = useState('');
  const [muted, setMuted] = useState(false);

  const socket = useQuizSocket();

  // Detect ?duel=CODE invite query param on load
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const duelCode = params.get('duel');
    if (duelCode && duelCode.trim().length > 0) {
      setInitialJoinCode(duelCode.trim().toUpperCase());
      setActiveView('duel');
    }
  }, []);

  const handleStartSoloImmediate = () => {
    setActiveView('solo');
    setSoloAutoStartSignal((n) => n + 1);
  };

  const toggleMute = () => setMuted((m) => !m);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col text-[#181B20]">
        <TopBar onNavigate={setActiveView} />

        <main className="flex-1">
          {activeView === 'home' && (
            <HomeView
              playerName={playerName}
              difficulty={difficulty}
              leaderboard={socket.leaderboard}
              connected={socket.connected}
              muted={muted}
              onToggleMute={toggleMute}
              onPlayerNameChange={setPlayerName}
              onDifficultyChange={setDifficulty}
              onStartSoloImmediate={handleStartSoloImmediate}
              onGoDuel={() => setActiveView('duel')}
              onGoLeaderboard={() => setActiveView('leaderboard')}
            />
          )}

          {activeView === 'solo' && (
            <SoloQuizView
              initialPlayerName={playerName}
              initialDifficulty={difficulty}
              autoStartSignal={soloAutoStartSignal}
              muted={muted}
              onToggleMute={toggleMute}
              onPlayerNameChange={setPlayerName}
              onDifficultyChange={setDifficulty}
              onGoLeaderboard={() => setActiveView('leaderboard')}
              onGoDuel={() => setActiveView('duel')}
            />
          )}

          {activeView === 'duel' && (
            <DuelView
              initialPlayerName={playerName}
              initialDifficulty={difficulty}
              initialJoinCode={initialJoinCode}
              connected={socket.connected}
              onlinePlayers={socket.onlinePlayers}
              openRooms={socket.openRooms}
              duelRoom={socket.duelRoom}
              myPlayerId={socket.myPlayerId}
              duelError={socket.duelError}
              muted={muted}
              onToggleMute={toggleMute}
              onPlayerNameChange={setPlayerName}
              onCreateRoom={socket.createDuelRoom}
              onJoinRoom={socket.joinDuelRoom}
              onSubmitAnswer={socket.submitDuelAnswer}
              onRematch={socket.requestRematch}
              onLeaveRoom={socket.leaveDuelRoom}
              onClearError={socket.clearDuelError}
              onGoLeaderboard={() => setActiveView('leaderboard')}
              onGoHome={() => setActiveView('home')}
            />
          )}

          {activeView === 'leaderboard' && (
            <LeaderboardView
              entries={socket.leaderboard}
              connected={socket.connected}
              onlinePlayers={socket.onlinePlayers}
              onStartSolo={() => setActiveView('solo')}
              onGoDuel={() => setActiveView('duel')}
              onGoHome={() => setActiveView('home')}
            />
          )}
        </main>

        <footer className="border-t border-[#E5E0D5] bg-[#F3F0E8]/70 py-5 mt-14">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#6B7280]">
            <span className="font-medium text-[#14284B]">Quiz Bíblico</span>
            <span>Gênesis ao Apocalipse · Doutrina Adventista</span>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
