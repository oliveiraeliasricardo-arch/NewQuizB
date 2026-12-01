import { MotionConfig } from 'motion/react';
import { useEffect, useState } from 'react';
import type { Difficulty } from '../shared/types.ts';
import { DuelView } from './components/DuelView.tsx';
import { HomeView } from './components/HomeView.tsx';
import { LeaderboardView } from './components/LeaderboardView.tsx';
import { SoloQuizView } from './components/SoloQuizView.tsx';
import { type AppView, TopBar } from './components/TopBar.tsx';
import { useQuizSocket } from './hooks/useQuizSocket.ts';
import {
  getSavedPlayerTitle,
  type PlayerTitleId,
  savePlayerTitle,
} from './utils/playerTitles.ts';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('home');
  const [playerName, setPlayerName] = useState('');
  const [playerTitle, setPlayerTitle] = useState<PlayerTitleId>(() => getSavedPlayerTitle());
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

  const handlePlayerTitleChange = (id: PlayerTitleId) => {
    setPlayerTitle(id);
    savePlayerTitle(id);
  };

  const handleStartSoloImmediate = () => {
    setActiveView('solo');
    setSoloAutoStartSignal((n) => n + 1);
  };

  const toggleMute = () => setMuted((m) => !m);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh flex flex-col text-[#FAF0DC]">
        <TopBar
          activeView={activeView}
          muted={muted}
          onToggleMute={toggleMute}
          onNavigate={setActiveView}
        />

        <main className="flex-1 flex flex-col justify-center">
          {activeView === 'home' && (
            <HomeView
              playerName={playerName}
              playerTitle={playerTitle}
              difficulty={difficulty}
              muted={muted}
              onToggleMute={toggleMute}
              onPlayerNameChange={setPlayerName}
              onPlayerTitleChange={handlePlayerTitleChange}
              onDifficultyChange={setDifficulty}
              onStartSoloImmediate={handleStartSoloImmediate}
              onGoDuel={() => setActiveView('duel')}
              onGoLeaderboard={() => setActiveView('leaderboard')}
            />
          )}

          {activeView === 'solo' && (
            <SoloQuizView
              initialPlayerName={playerName}
              playerTitle={playerTitle}
              initialDifficulty={difficulty}
              autoStartSignal={soloAutoStartSignal}
              muted={muted}
              onToggleMute={toggleMute}
              onPlayerNameChange={setPlayerName}
              onDifficultyChange={setDifficulty}
              onScoreSaved={socket.refreshLocalLeaderboard}
              onGoLeaderboard={() => setActiveView('leaderboard')}
              onGoDuel={() => setActiveView('duel')}
            />
          )}

          {activeView === 'duel' && (
            <DuelView
              initialPlayerName={playerName}
              playerTitle={playerTitle}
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
              muted={muted}
              onLeaderboardCleared={socket.clearLocalLeaderboard}
              onStartSolo={() => setActiveView('solo')}
              onGoDuel={() => setActiveView('duel')}
              onGoHome={() => setActiveView('home')}
            />
          )}
        </main>

        <footer className="hidden sm:block border-t border-[#422711]/70 bg-[#140B04]/90 py-2">
          <div className="max-w-6xl mx-auto px-6 flex items-center justify-between gap-2 text-[11px] text-[#A88663]">
            <span className="font-medium text-[#F2DEC0]">Quiz Bíblico</span>
            <span>Bíblia Sagrada · Gênesis ao Apocalipse sob a ótica adventista</span>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
