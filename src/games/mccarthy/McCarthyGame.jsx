import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, GripVertical } from 'lucide-react';
import GameShell, { useGameSound } from '../../components/GameShell';

// Chronological milestones of John McCarthy's AI contributions
const MILESTONES = [
  {
    id: 'dartmouth',
    year: '1956',
    title: 'Coined "Artificial Intelligence"',
    detail: 'Organized the Dartmouth Workshop that launched AI as a field.',
  },
  {
    id: 'lisp',
    year: '1958',
    title: 'Created Lisp',
    detail: 'Invented the symbolic programming language that powered early AI.',
  },
  {
    id: 'advice-taker',
    year: '1959',
    title: 'Proposed the Advice Taker',
    detail: 'Designed a knowledge-based system for common-sense reasoning.',
  },
  {
    id: 'time-sharing',
    year: '1961',
    title: 'Pioneered Time-Sharing',
    detail: 'Envisioned computing as a shared public utility.',
  },
  {
    id: 'turing-award',
    year: '1971',
    title: 'Won the Turing Award',
    detail: 'Honored by the ACM for foundational AI research.',
  },
];

function shuffle(list) {
  return [...list].sort(() => Math.random() - 0.5);
}

export default function McCarthyGame({ game }) {
  const { playClick, playCorrect, playWrong } = useGameSound();
  const [phase, setPhase] = useState('intro');
  const [cards, setCards] = useState(() => shuffle(MILESTONES));
  const [placed, setPlaced] = useState({}); // { [milestoneId]: true }
  const [selectedId, setSelectedId] = useState(null);
  const [draggedId, setDraggedId] = useState(null);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);

  const placedCount = Object.keys(placed).length;
  const maxScore = MILESTONES.length * 20;

  const resetGame = () => {
    setCards(shuffle(MILESTONES));
    setPlaced({});
    setSelectedId(null);
    setDraggedId(null);
    setScore(0);
    setFeedback(null);
    setPhase('intro');
  };

  const handlePlace = (cardId, slotId) => {
    if (!cardId || placed[slotId]) return;
    const card = MILESTONES.find((m) => m.id === cardId);
    if (!card) return;

    if (cardId === slotId) {
      playCorrect();
      const nextPlaced = { ...placed, [slotId]: true };
      setPlaced(nextPlaced);
      setScore((s) => s + 20);
      setSelectedId(null);
      setFeedback({
        type: 'success',
        message: `Spot on! (${card.year}) ${card.title}`,
      });

      if (Object.keys(nextPlaced).length === MILESTONES.length) {
        setTimeout(() => setPhase('score'), 850);
      }
    } else {
      playWrong();
      setScore((s) => Math.max(0, s - 5));
      setFeedback({
        type: 'error',
        message: `Not ${MILESTONES.find((m) => m.id === slotId)?.year}! Try another spot on the timeline. (-5 pts)`,
      });
    }
  };

  return (
    <GameShell
      game={game}
      instructions="Drag each milestone card onto its matching year on the timeline (or tap a card, then tap a year)."
      phase={phase}
      score={score}
      maxScore={maxScore}
      progress={placedCount}
      totalSteps={MILESTONES.length}
      feedback={feedback}
      onStart={() => setPhase('interact')}
      onRestart={resetGame}
    >
      {phase !== 'score' ? (
        <div className="grid gap-6 md:grid-cols-12">
          {/* Unplaced Event Cards */}
          <div className="space-y-3 md:col-span-5">
            <h3 className="font-display text-sm font-bold uppercase tracking-wide text-slate-500">
              Milestone Cards
            </h3>
            {cards.map((card) => {
              const isPlaced = Boolean(placed[card.id]);
              const isSelected = selectedId === card.id;
              return (
                <motion.button
                  key={card.id}
                  type="button"
                  draggable={!isPlaced}
                  disabled={isPlaced}
                  onDragStart={() => {
                    setDraggedId(card.id);
                    setSelectedId(card.id);
                  }}
                  onDragEnd={() => setDraggedId(null)}
                  onClick={() => {
                    if (isPlaced) return;
                    playClick();
                    setSelectedId((prev) => (prev === card.id ? null : card.id));
                  }}
                  whileHover={!isPlaced ? { scale: 1.02 } : undefined}
                  className={`flex w-full items-start gap-2.5 rounded-2xl border-2 p-3.5 text-left shadow-toy-sm transition ${
                    isPlaced
                      ? 'cursor-default border-emerald-200 bg-mint-50 opacity-55'
                      : isSelected
                      ? 'border-lavender-400 bg-lavender-100 ring-4 ring-lavender-100'
                      : 'cursor-grab border-white bg-peach-50 hover:bg-peach-100'
                  }`}
                >
                  <GripVertical className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                  <div>
                    <p className="font-display text-sm font-bold text-slate-800">{card.title}</p>
                    <p className="mt-0.5 text-xs font-medium text-slate-500">{card.detail}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Chronological Timeline Slots */}
          <div className="space-y-3 md:col-span-7">
            <h3 className="font-display text-sm font-bold uppercase tracking-wide text-slate-500">
              AI Timeline (1956 → 1971)
            </h3>
            <div className="relative space-y-3 border-l-4 border-lavender-200 pl-5">
              {MILESTONES.map((slot) => {
                const isFilled = Boolean(placed[slot.id]);
                return (
                  <div
                    key={slot.id}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      handlePlace(draggedId || selectedId, slot.id);
                      setDraggedId(null);
                    }}
                    onClick={() => {
                      if (selectedId && !isFilled) {
                        handlePlace(selectedId, slot.id);
                      }
                    }}
                    className={`relative rounded-2xl border-2 p-3.5 transition ${
                      isFilled
                        ? 'border-emerald-300 bg-mint-50'
                        : selectedId
                        ? 'cursor-pointer border-dashed border-lavender-400 bg-lavender-50 hover:bg-lavender-100/70'
                        : 'border-dashed border-slate-300 bg-white'
                    }`}
                  >
                    {/* Timeline dot */}
                    <span
                      className={`absolute -left-[29px] top-4 h-3.5 w-3.5 rounded-full border-2 border-white shadow-sm ${
                        isFilled ? 'bg-emerald-400' : 'bg-lavender-400'
                      }`}
                    />
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-lavender-100 px-2.5 py-0.5 text-xs font-extrabold text-indigo-900">
                        <Calendar className="h-3 w-3" />
                        {slot.year}
                      </span>
                      {isFilled && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                    </div>
                    {isFilled ? (
                      <p className="mt-1.5 font-display text-sm font-bold text-slate-800">
                        {slot.title}
                      </p>
                    ) : (
                      <p className="mt-1.5 text-xs font-bold text-slate-400">
                        {selectedId ? 'Tap to place card here' : 'Drop matching milestone here'}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* Show the full correct order on the score screen */
        <div className="rounded-2xl border-2 border-white bg-lavender-50/80 p-4">
          <h3 className="font-display text-sm font-bold uppercase tracking-wide text-indigo-900">
            Correct Timeline Order
          </h3>
          <ol className="mt-3 space-y-2">
            {MILESTONES.map((m) => (
              <li
                key={m.id}
                className="flex items-start gap-2.5 rounded-xl bg-white/90 px-3 py-2 text-xs shadow-sm"
              >
                <span className="rounded-lg bg-lavender-200 px-2 py-0.5 font-extrabold text-indigo-950">
                  {m.year}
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
