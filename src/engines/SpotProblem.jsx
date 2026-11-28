import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, SearchCheck } from 'lucide-react';
import GameShell, { useGameSound } from '../components/GameShell';

/**
 * Reusable SpotProblem engine for inspecting scenarios, URLs, or code
 * and clicking the line/element that contains the bug or safety issue.
 */
export default function SpotProblem({ game, config }) {
  const { playCorrect, playWrong } = useGameSound();
  const cases = config.cases;
  const pts = Math.floor(100 / cases.length);

  const [phase, setPhase] = useState('intro');
  const [caseIdx, setCaseIdx] = useState(0);
  const [solvedLineId, setSolvedLineId] = useState(null);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);

  const current = cases[caseIdx];
  const maxScore = 100;

  const resetGame = () => {
    setCaseIdx(0);
    setSolvedLineId(null);
    setScore(0);
    setFeedback(null);
    setPhase('intro');
  };

  const handleSelectLine = (line) => {
    if (solvedLineId) return;

    if (line.isProblem) {
      playCorrect();
      setSolvedLineId(line.id);
      const isLast = caseIdx + 1 >= cases.length;
      const earned = isLast ? 100 - caseIdx * pts : pts;
      setScore((s) => Math.min(100, s + earned));
      setFeedback({ type: 'success', message: `Good catch! ${line.reason}` });

      setTimeout(() => {
        if (!isLast) {
          setCaseIdx((i) => i + 1);
          setSolvedLineId(null);
          setFeedback(null);
        } else {
          setPhase('score');
        }
      }, 1100);
    } else {
      playWrong();
      setScore((s) => Math.max(0, s - 5));
      setFeedback({
        type: 'error',
        message: line.safeNote || 'That part looks fine! Inspect another line. (-5 pts)',
      });
    }
  };

  return (
    <GameShell
      game={game}
      instructions={config.instructions}
      phase={phase}
      score={score}
      maxScore={maxScore}
      progress={phase === 'score' ? cases.length : caseIdx}
      totalSteps={cases.length}
      feedback={feedback}
      onStart={() => setPhase('interact')}
      onRestart={resetGame}
    >
      {phase !== 'score' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-white bg-amber-50/90 px-4 py-3 shadow-sm">
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-200 px-2.5 py-0.5 text-xs font-extrabold text-amber-950">
                <SearchCheck className="h-3.5 w-3.5" />
                Case {caseIdx + 1} of {cases.length}
              </span>
              <h3 className="mt-1 font-display text-lg font-bold text-slate-800">
                {current.title}
              </h3>
              <p className="text-xs font-semibold text-slate-600">{current.prompt}</p>
            </div>
          </div>

          <div
            className={`space-y-2 rounded-3xl border-2 border-white p-4 shadow-inner ${
              current.isCode ? 'bg-slate-900' : 'bg-slate-50'
            }`}
          >
            {current.lines.map((line, idx) => {
              const isSolved = solvedLineId === line.id;
              return (
                <motion.button
                  key={line.id}
                  type="button"
                  disabled={Boolean(solvedLineId)}
                  onClick={() => handleSelectLine(line)}
                  whileHover={!solvedLineId ? { scale: 1.01 } : undefined}
                  whileTap={!solvedLineId ? { scale: 0.99 } : undefined}
                  className={`flex w-full items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3 text-left transition ${
                    isSolved
                      ? 'border-emerald-400 bg-mint-100 text-emerald-950'
                      : current.isCode
                      ? 'border-slate-700 bg-slate-800 font-mono text-xs text-skytoy-100 hover:border-amber-300 sm:text-sm'
                      : 'border-white bg-white text-sm font-semibold text-slate-700 shadow-toy-sm hover:border-amber-300 hover:bg-amber-50'
                  }`}
                >
                  <div className="flex items-center gap-3 overflow-x-auto">
                    <span className="shrink-0 text-xs font-extrabold opacity-50">
                      {idx + 1}
                    </span>
                    <span className="whitespace-pre-wrap break-all">{line.text}</span>
                  </div>
                  {isSolved ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 shrink-0 opacity-25" />
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      )}
    </GameShell>
  );
}
