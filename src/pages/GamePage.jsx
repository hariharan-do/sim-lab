import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import GameShell from '../components/GameShell';
import RobotMascot from '../components/RobotMascot';
import { games } from '../data/games';
import { CUSTOM_GAMES, GAME_CONFIGS } from '../games';
import { ENGINES } from '../engines';

function ShellPreviewPlaceholder({ game }) {
  const [phase, setPhase] = useState('intro');
  const [score, setScore] = useState(0);

  return (
    <GameShell
      game={game}
      instructions={game.desc}
      phase={phase}
      score={score}
      maxScore={100}
      progress={phase === 'score' ? 1 : 0}
      totalSteps={1}
      onStart={() => setPhase('interact')}
      onRestart={() => {
        setScore(0);
        setPhase('intro');
      }}
    >
      <div className="py-8 text-center">
        <p className="text-sm font-semibold text-slate-600">
          This simulation will be added in the next step!
        </p>
        <button
          type="button"
          onClick={() => {
            setScore(100);
            setPhase('score');
          }}
          className="toy-btn mt-4 bg-mint-200 px-5 py-2.5 text-sm text-emerald-950"
        >
          Test Score Screen
        </button>
      </div>
    </GameShell>
  );
}

export default function GamePage() {
  const { id } = useParams();
  const game = games.find((g) => g.id === id);

  if (!game || !game.playable) {
    return (
      <div className="min-h-screen pb-16">
        <Navbar showSearch={false} />
        <main className="mx-auto max-w-3xl px-4 pt-10 sm:px-6">
          <div className="toy-card flex flex-col items-center p-8 text-center">
            <RobotMascot mood="thinking" size={84} />
            <h1 className="mt-3 font-display text-2xl font-bold text-slate-800">
              {game ? `${game.title} is Coming Soon` : 'Simulation Not Found'}
            </h1>
            <p className="mt-2 max-w-md text-sm font-semibold text-slate-500">
              {game
                ? 'This lab is still under construction. Try one of the playable simulations on the home page!'
                : 'We could not find a simulation with that ID.'}
            </p>
            <Link
              to="/"
              className="toy-btn mt-6 bg-lavender-200 px-5 py-2.5 text-sm text-indigo-950 hover:bg-lavender-300"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Sim Lab
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const CustomGame = CUSTOM_GAMES[game.id];
  if (CustomGame) {
    return <CustomGame game={game} />;
  }

  const Engine = ENGINES[game.engine];
  const config = GAME_CONFIGS[game.id];
  if (Engine && config) {
    return <Engine game={game} config={config} />;
  }

  return <ShellPreviewPlaceholder game={game} />;
}
