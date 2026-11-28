import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUp, Cog, Play } from 'lucide-react';
import GameShell, { useGameSound } from '../../components/GameShell';

// Target calculation: (6 + 4) * 3 = 30
const CORRECT_CARDS = [
  {
    id: 'load',
    code: 'CARD 01: LOAD A=6, B=4',
    desc: 'Load numbers into the Store',
    holes: [1, 0, 1, 1, 0, 1],
    stateAfter: { store: 'A=6, B=4', mill: '—', output: '—' },
  },
  {
    id: 'add',
    code: 'CARD 02: ADD A + B',
    desc: 'Send A and B to the Mill to add',
    holes: [0, 1, 1, 0, 1, 1],
    stateAfter: { store: 'A=6, B=4', mill: '10', output: '—' },
  },
  {
    id: 'mul',
    code: 'CARD 03: MUL MILL × 3',
    desc: 'Multiply the Mill value by 3',
    holes: [1, 1, 0, 1, 0, 0],
    stateAfter: { store: 'A=6, B=4', mill: '30', output: '—' },
  },
  {
    id: 'print',
    code: 'CARD 04: PRINT MILL',
    desc: 'Print the final answer',
    holes: [0, 0, 1, 1, 1, 0],
    stateAfter: { store: 'A=6, B=4', mill: '30', output: '30' },
  },
];

function getInitialOrder() {
  // Start in a guaranteed non-solved order
  return [CORRECT_CARDS[2], CORRECT_CARDS[0], CORRECT_CARDS[3], CORRECT_CARDS[1]];
}

export default function AnalyticalEngineGame({ game }) {
  const { playClick, playCorrect, playWrong } = useGameSound();
  const [phase, setPhase] = useState('intro');
  const [cards, setCards] = useState(() => getInitialOrder());
  const [score, setScore] = useState(100);
  const [feedback, setFeedback] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [activeStep, setActiveStep] = useState(-1);

  const resetGame = () => {
    setCards(getInitialOrder());
    setScore(100);
    setFeedback(null);
    setIsRunning(false);
    setActiveStep(-1);
    setPhase('intro');
  };

  const moveCard = (index, direction) => {
    if (isRunning) return;
    const target = index + direction;
    if (target < 0 || target >= cards.length) return;
    playClick();
    const next = [...cards];
    [next[index], next[target]] = [next[target], next[index]];
    setCards(next);
    setFeedback(null);
  };

  // Step-by-step animation when the correct sequence runs
  useEffect(() => {
    if (!isRunning) return;
    if (activeStep < CORRECT_CARDS.length - 1) {
      const timer = setTimeout(() => {
        playClick();
        setActiveStep((s) => s + 1);
      }, 650);
      return () => clearTimeout(timer);
    }
    const doneTimer = setTimeout(() => {
      playCorrect();
      setIsRunning(false);
      setPhase('score');
    }, 800);
    return () => clearTimeout(doneTimer);
  }, [isRunning, activeStep, playClick, playCorrect]);

  const handleRunEngine = () => {
    if (isRunning) return;
    const isCorrect = cards.every((c, i) => c.id === CORRECT_CARDS[i].id);

    if (isCorrect) {
      setFeedback({
        type: 'success',
        message: 'Sequence valid! Running Babbage’s Analytical Engine...',
      });
      setActiveStep(0);
      setIsRunning(true);
    } else {
      playWrong();
      setScore((s) => Math.max(20, s - 15));
      const firstWrong = cards.findIndex((c, i) => c.id !== CORRECT_CARDS[i].id);
      setFeedback({
        type: 'error',
        message: `Card #${firstWrong + 1} is out of order! Hint: Load inputs → Add → Multiply → Print. (-15 pts)`,
      });
    }
  };

  const machineState =
    activeStep >= 0
      ? CORRECT_CARDS[activeStep].stateAfter
      : { store: 'Empty', mill: '0', output: '—' };

  return (
    <GameShell
      game={game}
      instructions="Order the 4 punched cards to compute (6 + 4) × 3 = 30, then press Run Engine."
      phase={phase}
      score={score}
      maxScore={100}
      progress={activeStep >= 0 ? activeStep + 1 : 0}
      totalSteps={CORRECT_CARDS.length}
      feedback={feedback}
      onStart={() => setPhase('interact')}
      onRestart={resetGame}
    >
      {phase !== 'score' && (
        <div className="grid gap-6 md:grid-cols-12">
          {/* Punched Card Sequencer */}
          <div className="space-y-3 md:col-span-7">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-bold uppercase tracking-wide text-slate-500">
                Punched Card Deck
              </h3>
              <span className="rounded-full bg-skytoy-100 px-3 py-0.5 text-xs font-extrabold text-sky-900">
                Goal: (6 + 4) × 3
              </span>
            </div>

            {cards.map((card, idx) => {
              const isActive = isRunning && activeStep === idx;
              return (
                <motion.div
                  key={card.id}
                  layout
                  className={`flex items-center justify-between gap-3 rounded-2xl border-2 p-3.5 shadow-toy-sm transition ${
                    isActive
                      ? 'border-sky-400 bg-skytoy-100 ring-4 ring-skytoy-100'
                      : 'border-white bg-amber-50/85'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white font-display text-sm font-bold text-slate-700 shadow-sm">
                      {idx + 1}
                    </span>
                    <div>
                      <p className="font-mono text-xs font-bold text-slate-800 sm:text-sm">
                        {card.code}
                      </p>
                      <p className="text-xs font-medium text-slate-500">{card.desc}</p>
                      {/* Punched holes visual */}
                      <div className="mt-1.5 flex gap-1.5">
                        {card.holes.map((h, i) => (
                          <span
                            key={i}
                            className={`h-2.5 w-2.5 rounded-full border ${
                              h
                                ? 'border-slate-500 bg-slate-700'
                                : 'border-amber-300 bg-white'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Reorder Buttons */}
                  <div className="flex flex-col gap-1">
                    <button
                      type="button"
                      disabled={idx === 0 || isRunning}
                      onClick={() => moveCard(idx, -1)}
                      aria-label={`Move ${card.code} up`}
                      className="rounded-lg border border-white bg-white p-1.5 text-slate-600 shadow-sm hover:bg-lavender-100 disabled:opacity-35"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === cards.length - 1 || isRunning}
                      onClick={() => moveCard(idx, 1)}
                      aria-label={`Move ${card.code} down`}
                      className="rounded-lg border border-white bg-white p-1.5 text-slate-600 shadow-sm hover:bg-lavender-100 disabled:opacity-35"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.div>
              );
            })}

            <button
              type="button"
              disabled={isRunning}
              onClick={handleRunEngine}
              className="toy-btn w-full bg-gradient-to-r from-skytoy-200 to-mint-200 py-3 text-sm text-slate-900 hover:brightness-105 disabled:opacity-60"
            >
              <Play className="h-4 w-4 fill-current" />
              {isRunning ? 'Engine Running...' : 'Run Analytical Engine'}
            </button>
          </div>

          {/* Animated Engine Readout */}
          <div className="flex flex-col justify-between rounded-3xl border-2 border-white bg-gradient-to-b from-skytoy-50 to-lavender-50 p-5 shadow-inner md:col-span-5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-slate-800">
                Babbage&apos;s Engine
              </h3>
              <div className="flex items-center gap-1">
                <motion.div
                  animate={isRunning ? { rotate: 360 } : { rotate: 0 }}
                  transition={
                    isRunning ? { repeat: Infinity, duration: 1.4, ease: 'linear' } : undefined
                  }
                >
                  <Cog className="h-7 w-7 text-sky-500" />
                </motion.div>
                <motion.div
                  animate={isRunning ? { rotate: -360 } : { rotate: 0 }}
                  transition={
                    isRunning ? { repeat: Infinity, duration: 1.4, ease: 'linear' } : undefined
                  }
                >
                  <Cog className="h-5 w-5 text-peach-400" />
                </motion.div>
              </div>
            </div>

            <div className="my-5 space-y-3">
              <div className="rounded-2xl border-2 border-white bg-white/90 p-3 shadow-sm">
                <p className="text-[11px] font-extrabold uppercase text-slate-400">
                  The Store (Memory)
                </p>
                <p className="font-mono text-base font-bold text-slate-800">
                  {machineState.store}
                </p>
              </div>
              <div className="rounded-2xl border-2 border-white bg-white/90 p-3 shadow-sm">
                <p className="text-[11px] font-extrabold uppercase text-slate-400">
                  The Mill (ALU)
                </p>
                <p className="font-mono text-xl font-bold text-indigo-700">
                  {machineState.mill}
                </p>
              </div>
              <div className="rounded-2xl border-2 border-white bg-mint-100/90 p-3 shadow-sm">
                <p className="text-[11px] font-extrabold uppercase text-emerald-700">
                  Printed Output
                </p>
                <p className="font-display text-2xl font-bold text-emerald-950">
                  {machineState.output}
                </p>
              </div>
            </div>

            <p className="text-center text-xs font-semibold text-slate-500">
              {isRunning
                ? `Executing Card ${activeStep + 1} of ${CORRECT_CARDS.length}...`
                : 'Arrange the cards and press Run!'}
            </p>
          </div>
        </div>
      )}
    </GameShell>
  );
}
