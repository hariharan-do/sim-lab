import { useState } from 'react';
import { motion } from 'framer-motion';
import { GripVertical, Play, RotateCcw, Terminal } from 'lucide-react';
import GameShell, { useGameSound } from '../../components/GameShell';

// Ordered Java program blocks
const JAVA_BLOCKS = [
  {
    id: 'class',
    label: 'Class',
    code: 'public class Greeting {',
    badge: 'bg-peach-200 text-orange-950',
  },
  {
    id: 'main',
    label: 'Main Method',
    code: '  public static void main(String[] args) {',
    badge: 'bg-lavender-200 text-indigo-950',
  },
  {
    id: 'var',
    label: 'Variable',
    code: '    String bot = "Pip";',
    badge: 'bg-skytoy-200 text-sky-950',
  },
  {
    id: 'print',
    label: 'Output',
    code: '    System.out.println("Hello, " + bot + "!");',
    badge: 'bg-mint-200 text-emerald-950',
  },
  {
    id: 'close',
    label: 'Closing Braces',
    code: '  }\n}',
    badge: 'bg-amber-200 text-amber-950',
  },
];

function shuffle(list) {
  return [...list].sort(() => Math.random() - 0.5);
}

export default function JavaOverviewGame({ game }) {
  const { playClick, playCorrect, playWrong } = useGameSound();
  const [phase, setPhase] = useState('intro');
  const [bank, setBank] = useState(() => shuffle(JAVA_BLOCKS));
  const [slots, setSlots] = useState(() => Array(JAVA_BLOCKS.length).fill(null));
  const [selectedId, setSelectedId] = useState(null);
  const [draggedId, setDraggedId] = useState(null);
  const [score, setScore] = useState(100);
  const [feedback, setFeedback] = useState(null);
  const [compiledOutput, setCompiledOutput] = useState(null);

  const filledCount = slots.filter(Boolean).length;

  const resetGame = () => {
    setBank(shuffle(JAVA_BLOCKS));
    setSlots(Array(JAVA_BLOCKS.length).fill(null));
    setSelectedId(null);
    setDraggedId(null);
    setScore(100);
    setFeedback(null);
    setCompiledOutput(null);
    setPhase('intro');
  };

  const placeBlockInSlot = (blockId, slotIndex) => {
    if (!blockId || compiledOutput) return;
    const block = JAVA_BLOCKS.find((b) => b.id === blockId);
    if (!block) return;

    playClick();
    // Remove from any previous slot if moved, then place in target slot
    const nextSlots = slots.map((s) => (s?.id === blockId ? null : s));
    nextSlots[slotIndex] = block;
    setSlots(nextSlots);
    setSelectedId(null);
    setFeedback(null);
  };

  const clearSlot = (slotIndex) => {
    if (!slots[slotIndex] || compiledOutput) return;
    playClick();
    const next = [...slots];
    next[slotIndex] = null;
    setSlots(next);
    setFeedback(null);
  };

  const handleCompile = () => {
    if (slots.some((s) => !s)) {
      playWrong();
      setFeedback({
        type: 'error',
        message: 'Fill all 5 program slots before compiling!',
      });
      return;
    }

    const firstWrong = slots.findIndex((s, i) => s.id !== JAVA_BLOCKS[i].id);
    if (firstWrong === -1) {
      playCorrect();
      setCompiledOutput('Hello, Pip!');
      setFeedback({
        type: 'success',
        message: 'Build succeeded! Your Java program compiled and ran cleanly.',
      });
      setTimeout(() => setPhase('score'), 1300);
    } else {
      playWrong();
      setScore((s) => Math.max(20, s - 10));
      setFeedback({
        type: 'error',
        message: `Syntax error near line ${firstWrong + 1}! Hint: Class → Main Method → Variable → Output → Closing Braces. (-10 pts)`,
      });
    }
  };

  const placedIds = new Set(slots.filter(Boolean).map((s) => s.id));

  return (
    <GameShell
      game={game}
      instructions="Drag the Java blocks into the 5 editor slots in valid order, then click Compile & Run."
      phase={phase}
      score={score}
      maxScore={100}
      progress={filledCount}
      totalSteps={JAVA_BLOCKS.length}
      feedback={feedback}
      onStart={() => setPhase('interact')}
      onRestart={resetGame}
    >
      {phase !== 'score' ? (
        <div className="grid gap-6 md:grid-cols-12">
          {/* Code Block Bank */}
          <div className="space-y-2.5 md:col-span-5">
            <h3 className="font-display text-sm font-bold uppercase tracking-wide text-slate-500">
              Java Blocks
            </h3>
            {bank.map((block) => {
              const isPlaced = placedIds.has(block.id);
              const isSelected = selectedId === block.id;
              return (
                <motion.button
                  key={block.id}
                  type="button"
                  draggable={!isPlaced}
                  disabled={isPlaced}
                  onDragStart={() => {
                    setDraggedId(block.id);
                    setSelectedId(block.id);
                  }}
                  onDragEnd={() => setDraggedId(null)}
                  onClick={() => {
                    if (isPlaced) return;
                    playClick();
                    setSelectedId((prev) => (prev === block.id ? null : block.id));
                  }}
                  whileHover={!isPlaced ? { scale: 1.015 } : undefined}
                  className={`w-full rounded-2xl border-2 p-3 text-left shadow-toy-sm transition ${
                    isPlaced
                      ? 'cursor-default border-slate-200 bg-slate-100 opacity-45'
                      : isSelected
                      ? 'border-lavender-400 bg-lavender-100 ring-4 ring-lavender-100'
                      : 'cursor-grab border-white bg-white hover:bg-peach-50'
                  }`}
                >
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${block.badge}`}>
                      {block.label}
                    </span>
                    <GripVertical className="h-4 w-4 text-slate-400" />
                  </div>
                  <pre className="overflow-x-auto font-mono text-xs font-semibold text-slate-800">
                    <code>{block.code}</code>
                  </pre>
                </motion.button>
              );
            })}
          </div>

          {/* Program Assembly Editor */}
          <div className="flex flex-col justify-between space-y-4 md:col-span-7">
            <div className="rounded-3xl border-2 border-white bg-slate-900 p-4 shadow-toy-sm">
              <div className="mb-3 flex items-center justify-between text-xs font-bold text-slate-400">
                <span>Greeting.java</span>
                <span>Click a placed block to remove</span>
              </div>

              <div className="space-y-2">
                {slots.map((slot, idx) => (
                  <div
                    key={idx}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      placeBlockInSlot(draggedId || selectedId, idx);
                      setDraggedId(null);
                    }}
                    onClick={() => {
                      if (slot) clearSlot(idx);
                      else if (selectedId) placeBlockInSlot(selectedId, idx);
                    }}
                    className={`flex min-h-[46px] items-center gap-3 rounded-xl border-2 px-3 py-2 transition ${
                      slot
                        ? 'cursor-pointer border-emerald-400/50 bg-slate-800 hover:border-rose-400/60'
                        : selectedId
                        ? 'cursor-pointer border-dashed border-lavender-400 bg-slate-800/70'
                        : 'border-dashed border-slate-700 bg-slate-800/40'
                    }`}
                  >
                    <span className="w-4 text-xs font-bold text-slate-500">{idx + 1}</span>
                    {slot ? (
                      <pre className="overflow-x-auto font-mono text-xs text-mint-200">
                        <code>{slot.code}</code>
                      </pre>
                    ) : (
                      <span className="text-xs font-semibold text-slate-500">
                        {selectedId ? 'Tap to place block here' : 'Drop Java block here'}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Console Output Box */}
            {compiledOutput && (
              <div className="rounded-2xl border-2 border-emerald-200 bg-mint-50 p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase text-emerald-800">
                  <Terminal className="h-4 w-4" />
                  Program Output
                </div>
                <p className="mt-1 font-mono text-sm font-bold text-slate-800">
                  {compiledOutput}
                </p>
              </div>
            )}

            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleCompile}
                disabled={Boolean(compiledOutput)}
                className="toy-btn flex-1 bg-gradient-to-r from-mint-200 to-skytoy-200 py-3 text-sm text-slate-900 hover:brightness-105 disabled:opacity-60"
              >
                <Play className="h-4 w-4 fill-current" />
                Compile &amp; Run
              </button>
              <button
                type="button"
                onClick={() => {
                  playClick();
                  setSlots(Array(JAVA_BLOCKS.length).fill(null));
                  setFeedback(null);
                }}
                disabled={Boolean(compiledOutput)}
                className="toy-btn bg-white px-4 py-3 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                <RotateCcw className="h-4 w-4" />
                Clear
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border-2 border-white bg-mint-50 p-4">
          <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase text-emerald-800">
            <Terminal className="h-4 w-4" />
            Verified Program Output
          </div>
          <p className="mt-1 font-mono text-base font-bold text-slate-800">Hello, Pip!</p>
        </div>
      )}
    </GameShell>
  );
}
