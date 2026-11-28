import { useState } from 'react';
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  TouchSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { ArrowDown, CheckCircle2, GripVertical, Link2, ShieldAlert } from 'lucide-react';
import GameShell, { useGameSound } from '../components/GameShell';

function shuffle(list) {
  return [...list].sort(() => Math.random() - 0.5);
}

function DraggableClue({ item, isUsed, isSelected, onSelect }) {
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
      className={`flex w-full touch-none items-start gap-2.5 rounded-2xl border-2 p-3.5 text-left shadow-toy-sm transition ${
        isDragging ? 'opacity-40' : ''
      } ${
        isUsed
          ? 'cursor-default border-emerald-200 bg-mint-50 opacity-55'
          : isSelected
          ? 'border-rose-400 bg-peach-100 ring-4 ring-peach-100'
          : 'cursor-grab border-white bg-white hover:bg-peach-50 active:cursor-grabbing'
      }`}
    >
      <GripVertical className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
      <div>
        <p className="font-display text-sm font-bold text-slate-800">{item.title}</p>
        <p className="mt-0.5 text-xs font-medium text-slate-500">{item.detail}</p>
      </div>
    </button>
  );
}

function ChainNode({ node, index, isFilled, selectedId, onTapPlace }) {
  const { isOver, setNodeRef } = useDroppable({
    id: node.id,
    disabled: isFilled,
  });

  return (
    <div
      ref={setNodeRef}
      onClick={() => {
        if (selectedId && !isFilled) onTapPlace(selectedId, node.id);
      }}
      className={`rounded-2xl border-2 p-3.5 transition ${
        isFilled
          ? 'border-emerald-300 bg-mint-50'
          : isOver
          ? 'scale-[1.01] border-rose-400 bg-peach-100/80 ring-4 ring-peach-100'
          : selectedId
          ? 'cursor-pointer border-dashed border-rose-300 bg-peach-50/70 hover:bg-peach-100/70'
          : 'border-dashed border-slate-300 bg-white'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-peach-100 px-2.5 py-0.5 text-xs font-extrabold text-orange-950">
          <Link2 className="h-3 w-3" />
          Step {index + 1}: {node.stage}
        </span>
        {isFilled && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
      </div>
      {isFilled ? (
        <p className="mt-1.5 font-display text-sm font-bold text-slate-800">{node.title}</p>
      ) : (
        <p className="mt-1.5 text-xs font-bold text-slate-400">
          {selectedId ? 'Tap to link this evidence card' : 'Drop matching cause/effect card'}
        </p>
      )}
    </div>
  );
}

/**
 * Reusable TraceChain engine for cause-and-effect incident investigations.
 * Driven by a config object in src/games/<id>.js.
 */
export default function TraceChain({ game, config }) {
  const { playClick, playCorrect, playWrong } = useGameSound();
  const steps = config.steps;
  const pts = Math.round(100 / steps.length);

  const [phase, setPhase] = useState('intro');
  const [clues, setClues] = useState(() => shuffle(steps));
  const [linked, setLinked] = useState({});
  const [selectedId, setSelectedId] = useState(null);
  const [activeDragId, setActiveDragId] = useState(null);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [quizAnswer, setQuizAnswer] = useState(null);
  const quiz = config.quiz;
  const quizPoints = quiz ? 10 : 0;
  const maxScore = pts * steps.length + quizPoints;

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 120, tolerance: 5 } })
  );

  const resetGame = () => {
    setClues(shuffle(steps));
    setLinked({});
    setSelectedId(null);
    setActiveDragId(null);
    setScore(0);
    setFeedback(null);
    setQuizAnswer(null);
    setPhase('intro');
  };

  const handleQuizAnswer = (option) => {
    if (quizAnswer) return;
    setQuizAnswer(option.id);
    if (option.correct) {
      playCorrect();
      setScore((currentScore) => currentScore + quizPoints);
    } else {
      playWrong();
    }
  };

  const handleLink = (clueId, stageId) => {
    if (!clueId || linked[stageId]) return;
    const clue = steps.find((s) => s.id === clueId);
    if (!clue) return;

    if (clueId === stageId) {
      playCorrect();
      const nextLinked = { ...linked, [stageId]: true };
      setLinked(nextLinked);
      setScore((s) => s + pts);
      setSelectedId(null);
      setFeedback({ type: 'success', message: `Linked! ${clue.stage}: ${clue.title}` });
      if (Object.keys(nextLinked).length === steps.length) {
        setTimeout(() => setPhase('score'), 850);
      }
    } else {
      playWrong();
      setScore((s) => Math.max(0, s - 5));
      setFeedback({
        type: 'error',
        message: `"${clue.title}" belongs to a different stage in the chain. (-5 pts)`,
      });
    }
  };

  const activeDragItem = steps.find((s) => s.id === activeDragId);

  return (
    <GameShell
      game={game}
      instructions={config.instructions}
      phase={phase}
      score={score}
      maxScore={maxScore}
      progress={Object.keys(linked).length + (quiz && quizAnswer ? 1 : 0)}
      totalSteps={steps.length + (quiz ? 1 : 0)}
      feedback={feedback}
      onStart={() => setPhase('interact')}
      onRestart={resetGame}
    >
      {phase !== 'score' ? (
        <DndContext
          sensors={sensors}
          onDragStart={({ active }) => {
            setActiveDragId(active.id);
            setSelectedId(active.id);
          }}
          onDragEnd={({ active, over }) => {
            setActiveDragId(null);
            if (over) handleLink(active.id, over.id);
          }}
        >
          <div className="grid gap-6 md:grid-cols-12">
            <div className="space-y-3 md:col-span-5">
              <h3 className="font-display text-sm font-bold uppercase tracking-wide text-slate-500">
                Evidence Cards
              </h3>
              {clues.map((clue) => (
                <DraggableClue
                  key={clue.id}
                  item={clue}
                  isUsed={Boolean(linked[clue.id])}
                  isSelected={selectedId === clue.id}
                  onSelect={(id) => {
                    playClick();
                    setSelectedId((prev) => (prev === id ? null : id));
                  }}
                />
              ))}
            </div>

            <div className="space-y-2 md:col-span-7">
              <h3 className="font-display text-sm font-bold uppercase tracking-wide text-slate-500">
                Causal Chain
              </h3>
              {steps.map((node, idx) => (
                <div key={node.id}>
                  <ChainNode
                    node={node}
                    index={idx}
                    isFilled={Boolean(linked[node.id])}
                    selectedId={selectedId}
                    onTapPlace={handleLink}
                  />
                  {idx < steps.length - 1 && (
                    <div className="flex justify-center py-1">
                      <ArrowDown className="h-4 w-4 text-peach-400" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <DragOverlay>
            {activeDragItem ? (
              <div className="rounded-2xl border-2 border-rose-400 bg-peach-100 p-3 shadow-toy-hover">
                <p className="font-display text-sm font-bold text-slate-800">
                  {activeDragItem.title}
                </p>
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      ) : (
        <div className="space-y-4">
          <div className="rounded-2xl border-2 border-white bg-peach-50/80 p-4">
            <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase text-orange-900">
              <ShieldAlert className="h-4 w-4" />
              Key Takeaway
            </div>
            <p className="mt-1.5 text-sm font-semibold text-slate-700">{config.lesson}</p>
          </div>
          {quiz && (
            <div className="rounded-2xl border-2 border-white bg-lavender-50/80 p-4">
              <h3 className="font-display text-sm font-bold text-indigo-900">Quick Quiz</h3>
              <p className="mt-1 text-sm font-semibold text-slate-700">{quiz.question}</p>
              <div className="mt-3 space-y-2">
                {quiz.options.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    disabled={Boolean(quizAnswer)}
                    onClick={() => handleQuizAnswer(option)}
                    className={`w-full rounded-xl border-2 px-3 py-2 text-left text-sm font-bold transition ${
                      quizAnswer === option.id
                        ? option.correct
                          ? 'border-emerald-400 bg-mint-100 text-emerald-900'
                          : 'border-rose-300 bg-rose-50 text-rose-900'
                        : 'border-white bg-white text-slate-700 hover:border-lavender-300'
                    }`}
                  >
                    {option.text}
                  </button>
                ))}
              </div>
              {quizAnswer && (
                <p className="mt-3 text-sm font-semibold text-slate-700">
                  {quiz.options.find((option) => option.id === quizAnswer)?.correct
                    ? `Correct! ${quiz.explanation}`
                    : `Not quite. ${quiz.explanation}`}
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </GameShell>
  );
}
