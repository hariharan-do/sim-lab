import { createContext, useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  Play,
  RotateCcw,
  Sparkles,
  Star,
  Trophy,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import RobotMascot from './RobotMascot';
import GameArtwork from './GameArtwork';
import { sound } from '../utils/sound';
import { getBestScore, getSoundPref, saveBestScore, setSoundPref } from '../utils/storage';

const GameSoundContext = createContext({
  soundEnabled: true,
  playClick: () => {},
  playCorrect: () => {},
  playWrong: () => {},
  playWin: () => {},
});

export function useGameSound() {
  return useContext(GameSoundContext);
}

/**
 * Reusable wrapper for all Sim Lab games.
 * Enforces the flow: intro -> interact -> feedback -> score -> replay.
 */
export default function GameShell({
  game,
  instructions,
  phase = 'intro', // 'intro' | 'interact' | 'feedback' | 'score'
  score = 0,
  maxScore = 100,
  progress = 0, // current completed steps
  totalSteps = 1,
  feedback = null, // { type: 'success' | 'error' | 'info', message: string }
  onStart,
  onRestart,
  children,
}) {
  const [soundEnabled, setSoundEnabled] = useState(() => getSoundPref());
  const [bestScore, setBestScore] = useState(() => getBestScore(game.id));
  const [isNewBest, setIsNewBest] = useState(false);

  // Save best score whenever the game enters the 'score' phase
  useEffect(() => {
    if (phase === 'score') {
      const result = saveBestScore(game.id, score);
      setBestScore(result.bestScore);
      setIsNewBest(result.isNewBest);
      sound.win(soundEnabled);
    } else if (phase === 'intro') {
      setIsNewBest(false);
      setBestScore(getBestScore(game.id));
    }
  }, [phase, game.id, score, soundEnabled]);

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    setSoundPref(next);
    if (next) sound.click(true);
  };

  const pct = totalSteps > 0 ? Math.min(100, Math.round((progress / totalSteps) * 100)) : 0;

  const soundApi = {
    soundEnabled,
    playClick: () => sound.click(soundEnabled),
    playCorrect: () => sound.correct(soundEnabled),
    playWrong: () => sound.wrong(soundEnabled),
    playWin: () => sound.win(soundEnabled),
  };

  return (
    <GameSoundContext.Provider value={soundApi}>
      <div className="min-h-screen pb-14">
        {/* Top Control Bar */}
        <header className="sticky top-0 z-30 border-b-2 border-white/70 bg-white/80 backdrop-blur-md">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <Link
                to="/"
                onClick={() => sound.click(soundEnabled)}
                className="toy-btn bg-white px-3 py-2 text-xs text-slate-700 hover:bg-peach-50"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </Link>
              <div>
                <h1 className="font-display text-lg font-bold leading-tight text-slate-800 sm:text-xl">
                  {game.title}
                </h1>
                <p className="text-xs font-semibold text-slate-500">{game.category}</p>
              </div>
            </div>

            {/* HUD Pills: Score, Best, Sound, Restart */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="rounded-2xl border-2 border-white bg-lavender-100 px-3 py-1.5 text-xs font-extrabold text-indigo-900 shadow-sm">
                Score: {score}
              </div>
              <div className="inline-flex items-center gap-1 rounded-2xl border-2 border-white bg-amber-100 px-3 py-1.5 text-xs font-extrabold text-amber-900 shadow-sm">
                <Trophy className="h-3.5 w-3.5 text-amber-600" />
                Best: {bestScore}
              </div>

              <button
                type="button"
                onClick={toggleSound}
                aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}
                className="toy-btn bg-white p-2 text-slate-700 hover:bg-skytoy-50"
              >
                {soundEnabled ? (
                  <Volume2 className="h-4 w-4 text-sky-600" />
                ) : (
                  <VolumeX className="h-4 w-4 text-slate-400" />
                )}
              </button>

              {phase !== 'intro' && (
                <button
                  type="button"
                  onClick={() => {
                    sound.click(soundEnabled);
                    onRestart?.();
                  }}
                  className="toy-btn bg-peach-200 px-3 py-2 text-xs text-orange-950 hover:bg-peach-300"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Restart
                </button>
              )}
            </div>
          </div>

          {/* Progress Bar */}
          {phase !== 'intro' && (
            <div className="mx-auto max-w-5xl px-4 pb-2.5 sm:px-6">
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
                <span>Progress</span>
                <span>
                  {Math.min(progress, totalSteps)} / {totalSteps}
                </span>
              </div>
              <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-slate-200/80">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-peach-400 via-lavender-400 to-skytoy-400"
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                />
              </div>
            </div>
          )}
        </header>

        {/* Main Stage */}
        <main className="mx-auto max-w-5xl px-4 pt-6 sm:px-6">
          <GameArtwork
            game={game}
            className="mb-6 aspect-[16/5] w-full rounded-3xl"
          />
          <AnimatePresence mode="wait">
            {phase === 'intro' && (
              <motion.section
                key="intro"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="toy-card mx-auto max-w-2xl bg-gradient-to-b from-white to-lavender-50/70 p-6 text-center sm:p-10"
              >
                <RobotMascot mood="happy" size={88} />
                <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-peach-100 px-3 py-1 text-xs font-extrabold text-orange-800">
                  <Sparkles className="h-3.5 w-3.5" />
                  {game.category}
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold text-slate-800">
                  {game.title}
                </h2>
                <p className="mt-2 text-sm font-semibold text-slate-600 sm:text-base">
                  {instructions || game.description || game.desc}
                </p>

                {bestScore > 0 && (
                  <p className="mt-4 inline-flex items-center gap-1.5 rounded-2xl bg-amber-100 px-4 py-1.5 text-xs font-extrabold text-amber-900">
                    <Trophy className="h-4 w-4 text-amber-600" />
                    Your Best Score: {bestScore} / {maxScore}
                  </p>
                )}

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => {
                      sound.click(soundEnabled);
                      onStart?.();
                    }}
                    className="toy-btn bg-gradient-to-r from-peach-300 to-lavender-300 px-8 py-3.5 text-base text-slate-900 hover:brightness-105"
                  >
                    <Play className="h-5 w-5 fill-current" />
                    Start Simulation
                  </button>
                </div>
              </motion.section>
            )}

            {(phase === 'interact' || phase === 'feedback') && (
              <motion.section
                key="interact"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                {/* Compact instruction strip */}
                {instructions && (
                  <div className="rounded-2xl border-2 border-white bg-white/80 px-4 py-2.5 text-xs font-bold text-slate-600 shadow-sm sm:text-sm">
                    {instructions}
                  </div>
                )}

                {/* Feedback Toast */}
                <AnimatePresence>
                  {feedback && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      className={`flex items-center gap-2.5 rounded-2xl border-2 border-white px-4 py-3 text-sm font-bold shadow-toy-sm ${
                        feedback.type === 'success'
                          ? 'bg-mint-100 text-emerald-900'
                          : feedback.type === 'error'
                          ? 'bg-peach-100 text-rose-900'
                          : 'bg-skytoy-100 text-sky-900'
                      }`}
                    >
                      {feedback.type === 'success' ? (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                      ) : (
                        <XCircle className="h-5 w-5 shrink-0 text-rose-600" />
                      )}
                      <span>{feedback.message}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="toy-card p-4 sm:p-6">{children}</div>
              </motion.section>
            )}

            {phase === 'score' && (
              <motion.section
                key="score"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="toy-card mx-auto max-w-xl bg-gradient-to-b from-white to-mint-50/70 p-6 text-center sm:p-10"
              >
                <RobotMascot mood="happy" size={92} />
                {isNewBest && (
                  <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-amber-200 px-3.5 py-1 text-xs font-extrabold text-amber-950 shadow-sm">
                    <Trophy className="h-3.5 w-3.5" />
                    New Best Score!
                  </div>
                )}
                <h2 className="mt-3 font-display text-3xl font-bold text-slate-800">
                  Simulation Complete!
                </h2>
                <p className="mt-1 text-sm font-semibold text-slate-500">
                  Great work exploring {game.title}
                </p>

                {/* 1-3 Star Rating */}
                {(() => {
                  const ratio = maxScore > 0 ? score / maxScore : 0;
                  const stars = ratio >= 0.85 ? 3 : ratio >= 0.55 ? 2 : 1;
                  return (
                    <div className="mt-4 flex items-center justify-center gap-1.5" aria-label={`${stars} out of 3 stars`}>
                      {[1, 2, 3].map((n) => (
                        <Star
                          key={n}
                          className={`h-7 w-7 ${
                            n <= stars
                              ? 'fill-amber-400 text-amber-500 drop-shadow-sm'
                              : 'fill-slate-200 text-slate-300'
                          }`}
                        />
                      ))}
                    </div>
                  );
                })()}

                <div className="mx-auto mt-6 grid max-w-xs grid-cols-2 gap-3">
                  <div className="rounded-2xl border-2 border-white bg-lavender-100 p-3 shadow-sm">
                    <p className="text-xs font-bold text-indigo-700">Your Score</p>
                    <p className="font-display text-2xl font-bold text-indigo-950">
                      {score}
                      <span className="text-sm font-semibold text-indigo-600">/{maxScore}</span>
                    </p>
                  </div>
                  <div className="rounded-2xl border-2 border-white bg-amber-100 p-3 shadow-sm">
                    <p className="text-xs font-bold text-amber-800">Best Score</p>
                    <p className="font-display text-2xl font-bold text-amber-950">
                      {bestScore}
                    </p>
                  </div>
                </div>

                {/* Optional extra summary content from the game */}
                {children && <div className="mt-6 text-left">{children}</div>}

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      sound.click(soundEnabled);
                      onRestart?.();
                    }}
                    className="toy-btn bg-peach-200 px-6 py-3 text-sm text-orange-950 hover:bg-peach-300"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Play Again
                  </button>
                  <Link
                    to="/"
                    onClick={() => sound.click(soundEnabled)}
                    className="toy-btn bg-lavender-200 px-6 py-3 text-sm text-indigo-950 hover:bg-lavender-300"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    All Simulations
                  </Link>
                </div>
              </motion.section>
            )}
          </AnimatePresence>
        </main>
      </div>
    </GameSoundContext.Provider>
  );
}
