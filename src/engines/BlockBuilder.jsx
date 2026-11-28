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
import { GripVertical, Play, RotateCcw, Terminal } from 'lucide-react';
import GameShell, { useGameSound } from '../components/GameShell';

function shuffle(list) {
  return [...list].sort(() => Math.random() - 0.5);
}

function DraggableBlock({ block, isPlaced, isSelected, onSelect }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: block.id,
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
      onClick={() => !isPlaced && onSelect(block.id)}
      {...listeners}
      {...attributes}
      className={`w-full touch-none rounded-2xl border-2 p-3 text-left shadow-toy-sm transition ${
        isDragging ? 'opacity-40' : ''
      } ${
        isPlaced
          ? 'cursor-default border-slate-200 bg-slate-100 opacity-45'
          : isSelected
          ? 'border-lavender-400 bg-lavender-100 ring-4 ring-lavender-100'
          : 'cursor-grab border-white bg-white hover:bg-peach-50 active:cursor-grabbing'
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
    </button>
  );
}

function EditorSlot({ index, slot, selectedId, onDropTap, onClear }) {
  const { isOver, setNodeRef } = useDroppable({
    id: `slot-${index}`,
  });

  return (
    <div
      ref={setNodeRef}
      onClick={() => {
        if (slot) onClear(index);
        else if (selectedId) onDropTap(selectedId, index);
      }}
      className={`flex min-h-[46px] items-center gap-3 rounded-xl border-2 px-3 py-2 transition ${
        slot
          ? 'cursor-pointer border-emerald-400/50 bg-slate-800 hover:border-rose-400/60'
          : isOver
          ? 'border-lavender-400 bg-slate-800 ring-2 ring-lavender-400/40'
          : selectedId
          ? 'cursor-pointer border-dashed border-lavender-400 bg-slate-800/70'
          : 'border-dashed border-slate-700 bg-slate-800/40'
      }`}
    >
      <span className="w-4 text-xs font-bold text-slate-500">{index + 1}</span>
      {slot ? (
        <pre className="overflow-x-auto font-mono text-xs text-mint-200">
          <code>{slot.code}</code>
        </pre>
      ) : (
        <span className="text-xs font-semibold text-slate-500">
          {selectedId ? 'Tap to place block here' : 'Drop block here'}
        </span>
      )}
    </div>
  );
}

/**
 * Reusable BlockBuilder engine powered by @dnd-kit/core.
 * Driven by a config object in src/games/<id>.js.
 */
export default function BlockBuilder({ game, config }) {
  const { playClick, playCorrect, playWrong } = useGameSound();
  const blocks = config.blocks;

  const [phase, setPhase] = useState('intro');
  const [bank, setBank] = useState(() => shuffle(blocks));
  const [slots, setSlots] = useState(() => Array(blocks.length).fill(null));
  const [selectedId, setSelectedId] = useState(null);
  const [activeDragId, setActiveDragId] = useState(null);
  const [score, setScore] = useState(100);
  const [feedback, setFeedback] = useState(null);
  const [outputShown, setOutputShown] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 120, tolerance: 5 } })
  );

  const resetGame = () => {
    setBank(shuffle(blocks));
    setSlots(Array(blocks.length).fill(null));
    setSelectedId(null);
    setActiveDragId(null);
    setScore(100);
    setFeedback(null);
    setOutputShown(false);
    setPhase('intro');
  };

  const placeBlock = (blockId, slotIndex) => {
    if (!blockId || outputShown) return;
    const block = blocks.find((b) => b.id === blockId);
    if (!block) return;

    playClick();
    const nextSlots = slots.map((s) => (s?.id === blockId ? null : s));
    nextSlots[slotIndex] = block;
    setSlots(nextSlots);
    setSelectedId(null);
    setFeedback(null);
  };

  const clearSlot = (slotIndex) => {
    if (!slots[slotIndex] || outputShown) return;
    playClick();
    const next = [...slots];
    next[slotIndex] = null;
    setSlots(next);
    setFeedback(null);
  };

  const handleRun = () => {
    if (slots.some((s) => !s)) {
      playWrong();
      setFeedback({ type: 'error', message: `Fill all ${blocks.length} slots before running!` });
      return;
    }

    const firstWrong = slots.findIndex((s, i) => s.id !== blocks[i].id);
    if (firstWrong === -1) {
      playCorrect();
      setOutputShown(true);
      setFeedback({
        type: 'success',
        message: config.successMessage || 'Success! Your blocks assembled cleanly.',
      });
      setTimeout(() => setPhase('score'), 1200);
    } else {
      playWrong();
      setScore((s) => Math.max(20, s - 10));
      setFeedback({
        type: 'error',
        message: `Check line ${firstWrong + 1}! ${config.orderHint || ''} (-10 pts)`,
      });
    }
  };

  const placedIds = new Set(slots.filter(Boolean).map((s) => s.id));
  const activeDragBlock = blocks.find((b) => b.id === activeDragId);

  return (
    <GameShell
      game={game}
      instructions={config.instructions}
      phase={phase}
      score={score}
      maxScore={100}
      progress={slots.filter(Boolean).length}
      totalSteps={blocks.length}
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
            if (over && String(over.id).startsWith('slot-')) {
              const idx = Number(String(over.id).replace('slot-', ''));
              placeBlock(active.id, idx);
            }
          }}
        >
          <div className="grid gap-6 md:grid-cols-12">
            <div className="space-y-2.5 md:col-span-5">
              <h3 className="font-display text-sm font-bold uppercase tracking-wide text-slate-500">
                {config.bankTitle || 'Code Blocks'}
              </h3>
              {bank.map((block) => (
                <DraggableBlock
                  key={block.id}
                  block={block}
                  isPlaced={placedIds.has(block.id)}
                  isSelected={selectedId === block.id}
                  onSelect={(id) => {
                    playClick();
                    setSelectedId((prev) => (prev === id ? null : id));
                  }}
                />
              ))}
            </div>

            <div className="flex flex-col justify-between space-y-4 md:col-span-7">
              <div className="rounded-3xl border-2 border-white bg-slate-900 p-4 shadow-toy-sm">
                <div className="mb-3 flex items-center justify-between text-xs font-bold text-slate-400">
                  <span>{config.fileName || 'program.txt'}</span>
                  <span>Click a placed block to remove</span>
                </div>

                <div className="space-y-2">
                  {slots.map((slot, idx) => (
                    <EditorSlot
                      key={idx}
                      index={idx}
                      slot={slot}
                      selectedId={selectedId}
                      onDropTap={placeBlock}
                      onClear={clearSlot}
                    />
                  ))}
                </div>
              </div>

              {outputShown && (
                <div className="rounded-2xl border-2 border-emerald-200 bg-mint-50 p-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase text-emerald-800">
                    <Terminal className="h-4 w-4" />
                    {config.outputTitle || 'Output'}
                  </div>
                  <p className="mt-1 font-mono text-sm font-bold text-slate-800">
                    {config.outputPreview}
                  </p>
                </div>
              )}

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handleRun}
                  disabled={outputShown}
                  className="toy-btn flex-1 bg-gradient-to-r from-mint-200 to-skytoy-200 py-3 text-sm text-slate-900 hover:brightness-105 disabled:opacity-60"
                >
                  <Play className="h-4 w-4 fill-current" />
                  {config.runLabel || 'Compile & Run'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    setSlots(Array(blocks.length).fill(null));
                    setFeedback(null);
                  }}
                  disabled={outputShown}
                  className="toy-btn bg-white px-4 py-3 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                >
                  <RotateCcw className="h-4 w-4" />
                  Clear
                </button>
              </div>
            </div>
          </div>

          <DragOverlay>
            {activeDragBlock ? (
              <div className="rounded-2xl border-2 border-lavender-400 bg-white p-3 font-mono text-xs font-bold text-slate-800 shadow-toy-hover">
                {activeDragBlock.code}
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      ) : (
        <div className="rounded-2xl border-2 border-white bg-mint-50 p-4">
          <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase text-emerald-800">
            <Terminal className="h-4 w-4" />
            {config.outputTitle || 'Verified Output'}
          </div>
          <p className="mt-1 font-mono text-base font-bold text-slate-800">
            {config.outputPreview}
          </p>
        </div>
      )}
    </GameShell>
  );
}
