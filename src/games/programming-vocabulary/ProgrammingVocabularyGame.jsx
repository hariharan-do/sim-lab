import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, GripVertical } from 'lucide-react';
import GameShell, { useGameSound } from '../../components/GameShell';

// Terms and their matching code snippets
const PAIRS = [
  {
    id: 'variable',
    term: 'Variable',
    hint: 'Stores a value under a name.',
    code: 'let score = 42;\nconst playerName = "Pip";',
  },
  {
    id: 'loop',
    term: 'Loop',
    hint: 'Repeats an action multiple times.',
    code: 'for (let i = 0; i < 5; i++) {\n  jump();\n}',
  },
  {
    id: 'function',
    term: 'Function',
    hint: 'A reusable block of code.',
    code: 'function greet(name) {\n  return "Hi, " + name;\n}',
  },
  {
    id: 'algorithm',
    term: 'Algorithm',
    hint: 'Step-by-step recipe to solve a problem.',
    code: '// 1. Sort list\n// 2. Pick middle item\n// 3. Repeat until found',
  },
];

// Deterministic shuffle helper for variety on each restart
function shuffleList(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function VocabularyBoard({ game }) {
  const { playClick, playCorrect, playWrong } = useGameSound();
  const [phase, setPhase] = useState('intro');
  const [terms, setTerms] = useState(() => shuffleList(PAIRS));
  const [snippets, setSnippets] = useState(() => shuffleList(PAIRS));
  const [matched, setMatched] = useState({}); // { [snippetId]: termLabel }
  const [selectedTerm, setSelectedTerm] = useState(null); // tap-to-place fallback
  const [draggedId, setDraggedId] = useState(null);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);

  const matchedCount = Object.keys(matched).length;
  const maxScore = PAIRS.length * 25;

  const resetGame = () => {
    setTerms(shuffleList(PAIRS));
    setSnippets(shuffleList(PAIRS));
    setMatched({});
    setSelectedTerm(null);
    setDraggedId(null);
    setScore(0);
    setFeedback(null);
    setPhase('intro');
  };

  // Attempt to match a termId onto a target snippetId
  const handleAttemptMatch = (termId, snippetId) => {
    if (!termId || matched[snippetId]) return;

    const termObj = PAIRS.find((p) => p.id === termId);
    if (!termObj) return;

    if (termId === snippetId) {
      playCorrect();
      const nextMatched = { ...matched, [snippetId]: termObj.term };
      setMatched(nextMatched);
      setScore((s) => s + 25);
      setSelectedTerm(null);
      setFeedback({
        type: 'success',
        message: `Nice! "${termObj.term}" — ${termObj.hint}`,
      });

      if (Object.keys(nextMatched).length === PAIRS.length) {
        setTimeout(() => setPhase('score'), 800);
      }
    } else {
      playWrong();
      setScore((s) => Math.max(0, s - 5));
      setFeedback({
        type: 'error',
        message: `Not quite! "${termObj.term}" does something else. (-5 pts)`,
      });
    }
  };

  return (
    <GameShell
      game={game}
      instructions="Drag each programming term onto its matching code example (or tap a term, then tap a snippet)."
      phase={phase}
      score={score}
      maxScore={maxScore}
      progress={matchedCount}
      totalSteps={PAIRS.length}
      feedback={feedback}
      onStart={() => setPhase('interact')}
      onRestart={resetGame}
    >
      {phase !== 'score' && (
        <div className="grid gap-6 md:grid-cols-12">
          {/* Draggable Terms Bank */}
          <div className="space-y-3 md:col-span-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wide text-slate-500">
              Terms
            </h3>
            {terms.map((item) => {
              const isUsed = Boolean(matched[item.id]);
              const isSelected = selectedTerm === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  draggable={!isUsed}
                  disabled={isUsed}
                  onDragStart={() => {
                    setDraggedId(item.id);
                    setSelectedTerm(item.id);
                  }}
                  onDragEnd={() => setDraggedId(null)}
                  onClick={() => {
                    if (isUsed) return;
                    playClick();
                    setSelectedTerm((prev) => (prev === item.id ? null : item.id));
                  }}
                  whileHover={!isUsed ? { scale: 1.02 } : undefined}
                  whileTap={!isUsed ? { scale: 0.98 } : undefined}
                  className={`flex w-full items-center justify-between rounded-2xl border-2 px-4 py-3 text-left font-bold shadow-toy-sm transition ${
                    isUsed
                      ? 'cursor-default border-emerald-200 bg-mint-100 text-emerald-800 opacity-65'
                      : isSelected
                      ? 'border-lavender-400 bg-lavender-200 text-indigo-950 ring-4 ring-lavender-100'
                      : 'cursor-grab border-white bg-peach-100 text-slate-800 hover:bg-peach-200'
                  }`}
                >
                  <span>{item.term}</span>
                  {isUsed ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <GripVertical className="h-4 w-4 text-slate-400" />
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Code Snippet Drop Targets */}
          <div className="space-y-3 md:col-span-8">
            <h3 className="font-display text-sm font-bold uppercase tracking-wide text-slate-500">
              Code Snippets
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {snippets.map((snippet) => {
                const matchedLabel = matched[snippet.id];
                return (
                  <div
                    key={snippet.id}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      handleAttemptMatch(draggedId || selectedTerm, snippet.id);
                      setDraggedId(null);
                    }}
                    onClick={() => {
                      if (selectedTerm && !matchedLabel) {
                        handleAttemptMatch(selectedTerm, snippet.id);
                      }
                    }}
                    className={`flex flex-col justify-between rounded-2xl border-2 p-3.5 transition ${
                      matchedLabel
                        ? 'border-emerald-300 bg-mint-50'
                        : selectedTerm
                        ? 'cursor-pointer border-dashed border-lavender-400 bg-lavender-50/70 hover:bg-lavender-100/70'
                        : 'border-dashed border-slate-300 bg-slate-50/80'
                    }`}
                  >
                    <pre className="overflow-x-auto rounded-xl bg-slate-800 p-3 font-mono text-xs leading-relaxed text-skytoy-100">
                      <code>{snippet.code}</code>
                    </pre>

                    <div className="mt-2.5 flex items-center justify-between">
                      {matchedLabel ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-200 px-3 py-1 text-xs font-extrabold text-emerald-950">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {matchedLabel}
                        </span>
                      ) : (
                        <span className="text-xs font-bold text-slate-400">
                          {selectedTerm ? 'Tap here to place term' : 'Drop matching term here'}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </GameShell>
  );
}

export default function ProgrammingVocabularyGame({ game }) {
  return <VocabularyBoard game={game} />;
}
