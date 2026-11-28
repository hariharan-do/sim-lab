import { useState } from 'react';
import { motion } from 'framer-motion';
import { Gauge, Play } from 'lucide-react';
import GameShell, { useGameSound } from '../components/GameShell';

function getInitialValues(sliders) {
  return Object.fromEntries(sliders.map((s) => [s.id, s.defaultValue]));
}

/**
 * Reusable SliderSim engine for parameter-tuning simulations.
 * Driven by a config object in src/games/<id>.js.
 */
export default function SliderSim({ game, config }) {
  const { playClick, playCorrect, playWrong } = useGameSound();
  const challenges = config.challenges;
  const pts = Math.round(100 / challenges.length);

  const [phase, setPhase] = useState('intro');
  const [stepIdx, setStepIdx] = useState(0);
  const [values, setValues] = useState(() => getInitialValues(config.sliders));
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);

  const challenge = challenges[stepIdx];
  const metrics = config.computeMetrics(values);

  const resetGame = () => {
    setStepIdx(0);
    setValues(getInitialValues(config.sliders));
    setScore(0);
    setFeedback(null);
    setPhase('intro');
  };

  const handleSliderChange = (id, val) => {
    setValues((prev) => ({ ...prev, [id]: Number(val) }));
    setFeedback(null);
  };

  const handleTest = () => {
    const outOfRange = config.sliders.find((s) => {
      const [min, max] = challenge.targets[s.id];
      return values[s.id] < min || values[s.id] > max;
    });

    if (!outOfRange) {
      playCorrect();
      const nextScore = score + pts;
      setScore(nextScore);
      setFeedback({
        type: 'success',
        message: `Target achieved for "${challenge.title}"!`,
      });
      setTimeout(() => {
        if (stepIdx + 1 < challenges.length) {
          setStepIdx((i) => i + 1);
          setFeedback(null);
        } else {
          setPhase('score');
        }
      }, 900);
    } else {
      playWrong();
      const [min, max] = challenge.targets[outOfRange.id];
      const dir = values[outOfRange.id] < min ? 'higher' : 'lower';
      setFeedback({
        type: 'error',
        message: `Try setting ${outOfRange.label} ${dir} (target: ${min}–${max}${outOfRange.unit}).`,
      });
    }
  };

  return (
    <GameShell
      game={game}
      instructions={config.instructions}
      phase={phase}
      score={score}
      maxScore={pts * challenges.length}
      progress={phase === 'score' ? challenges.length : stepIdx}
      totalSteps={challenges.length}
      feedback={feedback}
      onStart={() => setPhase('interact')}
      onRestart={resetGame}
    >
      {phase !== 'score' && (
        <div className="grid gap-6 md:grid-cols-12">
          {/* Sliders & Challenge Goal */}
          <div className="space-y-4 md:col-span-7">
            <div className="rounded-2xl border-2 border-white bg-skytoy-50 p-4 shadow-sm">
              <span className="rounded-full bg-skytoy-200 px-2.5 py-0.5 text-xs font-extrabold text-sky-950">
                Scenario {stepIdx + 1} of {challenges.length}
              </span>
              <h3 className="mt-1.5 font-display text-lg font-bold text-slate-800">
                {challenge.title}
              </h3>
              <p className="mt-0.5 text-xs font-semibold text-slate-600">{challenge.goal}</p>
            </div>

            <div className="space-y-3">
              {config.sliders.map((slider) => (
                <div
                  key={slider.id}
                  className="rounded-2xl border-2 border-white bg-white p-3.5 shadow-toy-sm"
                >
                  <div className="mb-1.5 flex items-center justify-between">
                    <label
                      htmlFor={`slider-${slider.id}`}
                      className="text-sm font-bold text-slate-700"
                    >
                      {slider.label}
                    </label>
                    <span className="rounded-xl bg-lavender-100 px-2.5 py-0.5 font-mono text-xs font-extrabold text-indigo-950">
                      {values[slider.id]}
                      {slider.unit}
                    </span>
                  </div>
                  <input
                    id={`slider-${slider.id}`}
                    type="range"
                    min={slider.min}
                    max={slider.max}
                    step={slider.step || 1}
                    value={values[slider.id]}
                    onChange={(e) => {
                      playClick();
                      handleSliderChange(slider.id, e.target.value);
                    }}
                    className="h-2.5 w-full cursor-pointer accent-indigo-500"
                  />
                  <div className="mt-1 flex justify-between text-[11px] font-bold text-slate-400">
                    <span>
                      {slider.min}
                      {slider.unit}
                    </span>
                    <span>
                      {slider.max}
                      {slider.unit}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleTest}
              className="toy-btn w-full bg-gradient-to-r from-skytoy-200 to-mint-200 py-3 text-sm text-slate-900 hover:brightness-105"
            >
              <Play className="h-4 w-4 fill-current" />
              Test Simulation
            </button>
          </div>

          {/* Live Readout Panel */}
          <div className="flex flex-col justify-between rounded-3xl border-2 border-white bg-gradient-to-b from-skytoy-50 to-lavender-50 p-5 shadow-inner md:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-bold text-slate-800">
                  {config.readoutTitle || 'Live Simulation'}
                </h3>
                <Gauge className="h-6 w-6 text-sky-500" />
              </div>
              <p className="mt-1 text-xs font-semibold text-slate-500">{metrics.summary}</p>
            </div>

            <div className="my-5 space-y-3">
              {metrics.bars.map((bar) => {
                const pct = Math.min(100, Math.max(4, Math.round((bar.value / bar.max) * 100)));
                return (
                  <div key={bar.label} className="rounded-2xl bg-white/90 p-3 shadow-sm">
                    <div className="flex justify-between text-xs font-bold text-slate-700">
                      <span>{bar.label}</span>
                      <span className="font-mono">{bar.display}</span>
                    </div>
                    <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                      <motion.div
                        className={`h-full rounded-full ${bar.color || 'bg-skytoy-400'}`}
                        animate={{ width: `${pct}%` }}
                        transition={{ type: 'spring', stiffness: 140, damping: 20 }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-2xl bg-white/80 px-3 py-2 text-center text-xs font-extrabold text-indigo-900">
              Status: {metrics.statusLabel}
            </div>
          </div>
        </div>
      )}
    </GameShell>
  );
}
