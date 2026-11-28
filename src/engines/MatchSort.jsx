import { useState } from 'react';
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { CheckCircle2, GripVertical, HelpCircle } from 'lucide-react';
import GameShell, { useGameSound } from '../components/GameShell';

function shuffleList(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function DraggableTerm({ item, isUsed, isSelected, onSelect }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: item.id,
    disabled: isUsed,
  });

  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined;

  return (
    <button
      ref={setNodeRef}
      type="button"
      style={style}
      disabled={isUsed}
      onClick={() => !isUsed && onSelect(item.id)}
      {...listeners}
      {...attributes}
      className={`flex w-full touch-none items-center justify-between rounded-2xl border-2 px-4 py-3 text-left font-bold shadow-toy-sm transition ${
        isDragging ? 'opacity-40' : ''
      } ${
        isUsed
          ? 'cursor-default border-emerald-200 bg-mint-100 text-emerald-800 opacity-65'
          : isSelected
          ? 'border-lavender-400 bg-lavender-200 text-indigo-950 ring-4 ring-lavender-100'
          : 'cursor-grab border-white bg-peach-100 text-slate-800 hover:bg-peach-200 active:cursor-grabbing'
      }`}
    >
      <span>{item.label}</span>
      {isUsed ? (
        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
      ) : (
        <GripVertical className="h-4 w-4 shrink-0 text-slate-400" />
      )}
    </button>
  );
}

function DroppableTarget({ item, matchedLabel, selectedTerm, onTapPlace }) {
  const { isOver, setNodeRef } = useDroppable({
    id: item.id,
    disabled: Boolean(matchedLabel),
  });

  return (
    <div
      ref={setNodeRef}
      role={!matchedLabel && selectedTerm ? 'button' : undefined}
      tabIndex={!matchedLabel && selectedTerm ? 0 : undefined}
      onClick={() => {
        if (selectedTerm && !matchedLabel) onTapPlace(selectedTerm, item.id);
      }}
      onKeyDown={(e) => {
        if (selectedTerm && !matchedLabel && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onTapPlace(selectedTerm, item.id);
        }
      }}
      className={`flex flex-col justify-between rounded-2xl border-2 p-3.5 transition ${
        matchedLabel
          ? 'border-emerald-300 bg-mint-50'
          : isOver
          ? 'scale-[1.01] border-lavender-500 bg-lavender-100/80 ring-4 ring-lavender-100'
          : selectedTerm
          ? 'cursor-pointer border-dashed border-lavender-400 bg-lavender-50/70 hover:bg-lavender-100/70'
          : 'border-dashed border-slate-300 bg-slate-50/80'
      }`}
    >
      {item.isCode ? (
        <pre className="overflow-x-auto rounded-xl bg-slate-800 p-3 font-mono text-xs leading-relaxed text-skytoy-100">
          <code>{item.targetBody}</code>
        </pre>
      ) : (
        <div className="rounded-xl bg-white/90 p-3 shadow-sm">
          {item.targetTitle && (
            <p className="mb-1 text-xs font-extrabold uppercase tracking-wide text-indigo-600">
              {item.targetTitle}
            </p>
          )}
          <p className="text-sm font-semibold leading-snug text-slate-700">
            {item.targetBody}
          </p>
        </div>
      )}

      <div className="mt-2.5 flex items-center justify-between">
        {matchedLabel ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-200 px-3 py-1 text-xs font-extrabold text-emerald-950">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {matchedLabel}
          </span>
        ) : (
          <span className="text-xs font-bold text-slate-400">
            {selectedTerm ? 'Tap here to place term' : 'Drop matching card here'}
          </span>
        )}
      </div>
    </div>
  );
}

/**
 * Reusable MatchSort engine powered by @dnd-kit/core.
 * Driven by a config object in src/games/<id>.js.
 */
export default function MatchSort({ game, config }) {
  const { playClick, playCorrect, playWrong } = useGameSound();
  const items = config.items;
  const pts = config.pointsPerMatch || Math.round(100 / items.length);
  const maxScore = pts * items.length;

  const [phase, setPhase] = useState('intro');
  const [terms, setTerms] = useState(() => shuffleList(items));
  const [targets, setTargets] = useState(() => shuffleList(items));
  const [matched, setMatched] = useState({});
  const [selectedTerm, setSelectedTerm] = useState(null);
  const [activeDragId, setActiveDragId] = useState(null);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 120, tolerance: 5 } }),
    useSensor(KeyboardSensor)
  );

  const handleHint = () => {
    playClick();
    const candidate =
      (selectedTerm && !matched[selectedTerm]
        ? items.find((i) => i.id === selectedTerm)
        : null) || items.find((i) => !matched[i.id]);
    if (candidate) {
      setFeedback({
        type: 'info',
        message: `Hint for "${candidate.label}": ${candidate.hint}`,
      });
    }
  };

  const resetGame = () => {
    setTerms(shuffleList(items));
    setTargets(shuffleList(items));
    setMatched({});
    setSelectedTerm(null);
    setActiveDragId(null);
    setScore(0);
    setFeedback(null);
    setPhase('intro');
  };

  const handleAttemptMatch = (termId, targetId) => {
    if (!termId || matched[targetId]) return;
    const termObj = items.find((p) => p.id === termId);
    if (!termObj) return;

    if (termId === targetId) {
      playCorrect();
      const nextMatched = { ...matched, [targetId]: termObj.label };
      setMatched(nextMatched);
      setScore((s) => s + pts);
      setSelectedTerm(null);
      setFeedback({
        type: 'success',
        message: `Nice! "${termObj.label}" — ${termObj.hint}`,
      });

      if (Object.keys(nextMatched).length === items.length) {
        setTimeout(() => setPhase('score'), 800);
      }
    } else {
      playWrong();
      setScore((s) => Math.max(0, s - 5));
      setFeedback({
        type: 'error',
        message: `Not quite! "${termObj.label}" belongs elsewhere. (-5 pts)`,
      });
    }
  };

  const activeDragItem = items.find((i) => i.id === activeDragId);

  return (
    <GameShell
      game={game}
      instructions={config.instructions}
      phase={phase}
      score={score}
      maxScore={maxScore}
      progress={Object.keys(matched).length}
      totalSteps={items.length}
      feedback={feedback}
      onStart={() => setPhase('interact')}
      onRestart={resetGame}
    >
      {phase !== 'score' && (
        <DndContext
          sensors={sensors}
          onDragStart={({ active }) => {
            setActiveDragId(active.id);
            setSelectedTerm(active.id);
          }}
          onDragEnd={({ active, over }) => {
            setActiveDragId(null);
            if (over) handleAttemptMatch(active.id, over.id);
          }}
        >
          <div className="grid gap-6 md:grid-cols-12">
            <div className="space-y-3 md:col-span-4">
              <h3 className="font-display text-sm font-bold uppercase tracking-wide text-slate-500">
                {config.leftTitle || 'Terms'}
              </h3>
              {terms.map((item) => (
                <DraggableTerm
                  key={item.id}
                  item={item}
                  isUsed={Boolean(matched[item.id])}
                  isSelected={selectedTerm === item.id}
                  onSelect={(id) => {
                    playClick();
                    setSelectedTerm((prev) => (prev === id ? null : id));
                  }}
                />
              ))}
            </div>

            <div className="space-y-3 md:col-span-8">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-sm font-bold uppercase tracking-wide text-slate-500">
                  {config.rightTitle || 'Matches'}
                </h3>
                <button
                  type="button"
                  onClick={handleHint}
                  className="toy-btn bg-lavender-100 px-3 py-1.5 text-xs text-indigo-900 hover:bg-lavender-200"
                >
                  <HelpCircle className="h-3.5 w-3.5" />
                  Hint
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {targets.map((target) => (
                  <DroppableTarget
                    key={target.id}
                    item={target}
                    matchedLabel={matched[target.id]}
                    selectedTerm={selectedTerm}
                    onTapPlace={handleAttemptMatch}
                  />
                ))}
              </div>
            </div>
          </div>

          <DragOverlay>
            {activeDragItem ? (
              <div className="rounded-2xl border-2 border-lavender-400 bg-peach-200 px-4 py-3 font-bold text-slate-900 shadow-toy-hover">
                {activeDragItem.label}
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      )}
    </GameShell>
  );
}
