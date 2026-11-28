import { useEffect, useState } from 'react';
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
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUp,
  Calendar,
  CheckCircle2,
  Cog,
  GripVertical,
  Play,
} from 'lucide-react';
import GameShell, { useGameSound } from '../components/GameShell';

function shuffle(list) {
  return [...list].sort(() => Math.random() - 0.5);
}

function DraggableMilestone({ item, isPlaced, isSelected, onSelect }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: item.id,
    disabled: isPlaced,
  });

  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined;

  return (
    <button
      ref={setNodeRef}
      type="button"
      style={style}
      disabled={isPlaced}
      onClick={() => !isPlaced && onSelect(item.id)}
      {...listeners}
      {...attributes}
      className={`flex w-full touch-none items-start gap-2.5 rounded-2xl border-2 p-3.5 text-left shadow-toy-sm transition ${
        isDragging ? 'opacity-40' : ''
      } ${
        isPlaced
          ? 'cursor-default border-emerald-200 bg-mint-50 opacity-55'
          : isSelected
          ? 'border-lavender-400 bg-lavender-100 ring-4 ring-lavender-100'
          : 'cursor-grab border-white bg-peach-50 hover:bg-peach-100 active:cursor-grabbing'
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

function TimelineSlot({ slot, isFilled, selectedId, onTapPlace }) {
  const { isOver, setNodeRef } = useDroppable({
    id: slot.id,
    disabled: isFilled,
  });

  return (
    <div
      ref={setNodeRef}
      onClick={() => {
        if (selectedId && !isFilled) onTapPlace(selectedId, slot.id);
      }}
      className={`relative rounded-2xl border-2 p-3.5 transition ${
        isFilled
          ? 'border-emerald-300 bg-mint-50'
          : isOver
          ? 'scale-[1.01] border-lavender-500 bg-lavender-100/80 ring-4 ring-lavender-100'
          : selectedId
          ? 'cursor-pointer border-dashed border-lavender-400 bg-lavender-50 hover:bg-lavender-100/70'
          : 'border-dashed border-slate-300 bg-white'
      }`}
    >
      <span
        className={`absolute -left-[29px] top-4 h-3.5 w-3.5 rounded-full border-2 border-white shadow-sm ${
          isFilled ? 'bg-emerald-400' : 'bg-lavender-400'
        }`}
      />
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-lavender-100 px-2.5 py-0.5 text-xs font-extrabold text-indigo-900">
          <Calendar className="h-3 w-3" />
          {slot.marker}
        </span>
        {isFilled && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
      </div>
      {isFilled ? (
        <p className="mt-1.5 font-display text-sm font-bold text-slate-800">{slot.title}</p>
      ) : (
        <p className="mt-1.5 text-xs font-bold text-slate-400">
          {selectedId ? 'Tap to place card here' : 'Drop matching milestone here'}
        </p>
      )}
    </div>
  );
}

function SlotsTimeline({ game, config }) {
  const { playClick, playCorrect, playWrong } = useGameSound();
  const items = config.items;
  const pts = config.pointsPerMatch || Math.round(100 / items.length);

  const [phase, setPhase] = useState('intro');
  const [cards, setCards] = useState(() => shuffle(items));
  const [placed, setPlaced] = useState({});
  const [selectedId, setSelectedId] = useState(null);
  const [activeDragId, setActiveDragId] = useState(null);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 120, tolerance: 5 } })
  );

  const resetGame = () => {
    setCards(shuffle(items));
    setPlaced({});
    setSelectedId(null);
    setActiveDragId(null);
    setScore(0);
    setFeedback(null);
    setPhase('intro');
  };

  const handlePlace = (cardId, slotId) => {
    if (!cardId || placed[slotId]) return;
    const card = items.find((m) => m.id === cardId);
    if (!card) return;

    if (cardId === slotId) {
      playCorrect();
      const nextPlaced = { ...placed, [slotId]: true };
      setPlaced(nextPlaced);
      setScore((s) => s + pts);
      setSelectedId(null);
      setFeedback({ type: 'success', message: `Spot on! (${card.marker}) ${card.title}` });
      if (Object.keys(nextPlaced).length === items.length) {
        setTimeout(() => setPhase('score'), 850);
      }
    } else {
      playWrong();
      setScore((s) => Math.max(0, s - 5));
      const targetMarker = items.find((m) => m.id === slotId)?.marker;
      setFeedback({
        type: 'error',
        message: `Not ${targetMarker}! Try another spot on the timeline. (-5 pts)`,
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
      maxScore={pts * items.length}
      progress={Object.keys(placed).length}
      totalSteps={items.length}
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
            if (over) handlePlace(active.id, over.id);
          }}
        >
          <div className="grid gap-6 md:grid-cols-12">
            <div className="space-y-3 md:col-span-5">
              <h3 className="font-display text-sm font-bold uppercase tracking-wide text-slate-500">
                {config.cardsTitle || 'Milestone Cards'}
              </h3>
              {cards.map((card) => (
                <DraggableMilestone
                  key={card.id}
                  item={card}
                  isPlaced={Boolean(placed[card.id])}
                  isSelected={selectedId === card.id}
                  onSelect={(id) => {
                    playClick();
                    setSelectedId((prev) => (prev === id ? null : id));
                  }}
                />
              ))}
            </div>

            <div className="space-y-3 md:col-span-7">
              <h3 className="font-display text-sm font-bold uppercase tracking-wide text-slate-500">
                {config.timelineTitle || 'Timeline'}
              </h3>
              <div className="relative space-y-3 border-l-4 border-lavender-200 pl-5">
                {items.map((slot) => (
                  <TimelineSlot
                    key={slot.id}
                    slot={slot}
                    isFilled={Boolean(placed[slot.id])}
                    selectedId={selectedId}
                    onTapPlace={handlePlace}
                  />
                ))}
              </div>
            </div>
          </div>

          <DragOverlay>
            {activeDragItem ? (
              <div className="rounded-2xl border-2 border-lavender-400 bg-peach-100 p-3 shadow-toy-hover">
                <p className="font-display text-sm font-bold text-slate-800">
                  {activeDragItem.title}
                </p>
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      ) : (
        <div className="rounded-2xl border-2 border-white bg-lavender-50/80 p-4">
          <h3 className="font-display text-sm font-bold uppercase tracking-wide text-indigo-900">
            Correct Timeline Order
          </h3>
          <ol className="mt-3 space-y-2">
            {items.map((m) => (
              <li
                key={m.id}
                className="flex items-start gap-2.5 rounded-xl bg-white/90 px-3 py-2 text-xs shadow-sm"
              >
                <span className="rounded-lg bg-lavender-200 px-2 py-0.5 font-extrabold text-indigo-950">
                  {m.marker}
                </span>
                <div>
                  <span className="font-bold text-slate-800">{m.title}:</span>{' '}
                  <span className="font-medium text-slate-600">{m.detail}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}
    </GameShell>
  );
}

function SequenceTimeline({ game, config }) {
  const { playClick, playCorrect, playWrong } = useGameSound();
  const items = config.items;
  const getInitial = () =>
    config.initialOrder ? config.initialOrder.map((idx) => items[idx]) : shuffle(items);

  const [phase, setPhase] = useState('intro');
  const [cards, setCards] = useState(getInitial);
  const [score, setScore] = useState(100);
  const [feedback, setFeedback] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [activeStep, setActiveStep] = useState(-1);

  const resetGame = () => {
    setCards(getInitial());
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

  useEffect(() => {
    if (!isRunning) return;
    if (activeStep < items.length - 1) {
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
  }, [isRunning, activeStep, items.length, playClick, playCorrect]);

  const handleRun = () => {
    if (isRunning) return;
    const isCorrect = cards.every((c, i) => c.id === items[i].id);
    if (isCorrect) {
      setFeedback({ type: 'success', message: config.runSuccessMessage || 'Sequence valid! Running...' });
      setActiveStep(0);
      setIsRunning(true);
    } else {
      playWrong();
      setScore((s) => Math.max(20, s - 15));
      const firstWrong = cards.findIndex((c, i) => c.id !== items[i].id);
      setFeedback({
        type: 'error',
        message: `Step #${firstWrong + 1} is out of order! ${config.orderHint || ''} (-15 pts)`,
      });
    }
  };

  const currentReadout =
    activeStep >= 0
      ? items[activeStep].readout
      : config.initialReadout || { label1: '—', label2: '—', label3: '—' };

  return (
    <GameShell
      game={game}
      instructions={config.instructions}
      phase={phase}
      score={score}
      maxScore={100}
      progress={activeStep >= 0 ? activeStep + 1 : 0}
      totalSteps={items.length}
      feedback={feedback}
      onStart={() => setPhase('interact')}
      onRestart={resetGame}
    >
      {phase !== 'score' && (
        <div className="grid gap-6 md:grid-cols-12">
          <div className="space-y-3 md:col-span-7">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-bold uppercase tracking-wide text-slate-500">
                {config.deckTitle || 'Sequence Steps'}
              </h3>
              {config.goalBadge && (
                <span className="rounded-full bg-skytoy-100 px-3 py-0.5 text-xs font-extrabold text-sky-900">
                  {config.goalBadge}
                </span>
              )}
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
                        {card.title}
                      </p>
                      <p className="text-xs font-medium text-slate-500">{card.detail}</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <button
                      type="button"
                      disabled={idx === 0 || isRunning}
                      onClick={() => moveCard(idx, -1)}
                      aria-label={`Move ${card.title} up`}
                      className="rounded-lg border border-white bg-white p-1.5 text-slate-600 shadow-sm hover:bg-lavender-100 disabled:opacity-35"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === cards.length - 1 || isRunning}
                      onClick={() => moveCard(idx, 1)}
                      aria-label={`Move ${card.title} down`}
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
              onClick={handleRun}
              className="toy-btn w-full bg-gradient-to-r from-skytoy-200 to-mint-200 py-3 text-sm text-slate-900 hover:brightness-105 disabled:opacity-60"
            >
              <Play className="h-4 w-4 fill-current" />
              {isRunning ? 'Running...' : config.runButtonLabel || 'Run Sequence'}
            </button>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border-2 border-white bg-gradient-to-b from-skytoy-50 to-lavender-50 p-5 shadow-inner md:col-span-5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-slate-800">
                {config.machineTitle || 'Machine State'}
              </h3>
              <motion.div
                animate={isRunning ? { rotate: 360 } : { rotate: 0 }}
                transition={
                  isRunning ? { repeat: Infinity, duration: 1.4, ease: 'linear' } : undefined
                }
              >
                <Cog className="h-7 w-7 text-sky-500" />
              </motion.div>
            </div>

            <div className="my-5 space-y-3">
              {Object.entries(currentReadout).map(([key, val]) => (
                <div
                  key={key}
                  className="rounded-2xl border-2 border-white bg-white/90 p-3 shadow-sm"
                >
                  <p className="text-[11px] font-extrabold uppercase text-slate-400">{key}</p>
                  <p className="font-mono text-base font-bold text-slate-800">{val}</p>
                </div>
              ))}
            </div>

            <p className="text-center text-xs font-semibold text-slate-500">
              {isRunning
                ? `Executing Step ${activeStep + 1} of ${items.length}...`
                : 'Arrange the cards and press Run!'}
            </p>
          </div>
        </div>
      )}
    </GameShell>
  );
}

/**
 * Reusable Timeline / Sequence engine.
 * Supports mode: 'slots' (drag cards to timeline markers) or 'sequence' (order & run).
 */
export default function Timeline({ game, config }) {
  if (config.mode === 'sequence') {
    return <SequenceTimeline game={game} config={config} />;
  }
  return <SlotsTimeline game={game} config={config} />;
}
