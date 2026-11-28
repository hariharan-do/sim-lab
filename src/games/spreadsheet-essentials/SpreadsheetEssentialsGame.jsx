import { useState } from 'react';
import { ArrowDownWideNarrow, CheckCircle2, Filter, HelpCircle, RotateCcw } from 'lucide-react';
import GameShell, { useGameSound } from '../../components/GameShell';

const INITIAL_ROWS = [
  { id: 'maya', name: 'Maya', score: 88 },
  { id: 'leo', name: 'Leo', score: 94 },
  { id: 'zoe', name: 'Zoe', score: 72 },
  { id: 'sam', name: 'Sam', score: 90 },
];

const normalizeFormula = (val) => val.replace(/\s+/g, '').toUpperCase();

export default function SpreadsheetEssentialsGame({ game }) {
  const { playClick, playCorrect, playWrong } = useGameSound();
  const [phase, setPhase] = useState('intro');
  const [rows, setRows] = useState(INITIAL_ROWS);
  const [sumInput, setSumInput] = useState('');
  const [avgInput, setAvgInput] = useState('');
  const [tasks, setTasks] = useState({ sum: false, avg: false, sort: false, filter: false });
  const [sortedDesc, setSortedDesc] = useState(false);
  const [filteredHonor, setFilteredHonor] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const completedCount = Object.values(tasks).filter(Boolean).length;
  const score = completedCount * 25;

  const resetGame = () => {
    setRows(INITIAL_ROWS);
    setSumInput('');
    setAvgInput('');
    setTasks({ sum: false, avg: false, sort: false, filter: false });
    setSortedDesc(false);
    setFilteredHonor(false);
    setFeedback(null);
    setPhase('intro');
  };

  const completeTask = (key, message) => {
    playCorrect();
    const next = { ...tasks, [key]: true };
    setTasks(next);
    setFeedback({ type: 'success', message });
    if (Object.values(next).every(Boolean)) {
      setTimeout(() => setPhase('score'), 950);
    }
  };

  const checkSum = () => {
    if (normalizeFormula(sumInput) === '=SUM(B2:B5)') {
      completeTask('sum', 'Correct! =SUM(B2:B5) totals 344.');
    } else {
      playWrong();
      setFeedback({
        type: 'error',
        message: 'Hint: Start with = and wrap the score range in SUM(...), e.g. =SUM(B2:B5).',
      });
    }
  };

  const checkAvg = () => {
    if (normalizeFormula(avgInput) === '=AVERAGE(B2:B5)') {
      completeTask('avg', 'Great! =AVERAGE(B2:B5) calculates 86.');
    } else {
      playWrong();
      setFeedback({
        type: 'error',
        message: 'Hint: Use =AVERAGE(B2:B5) to find the mean of cells B2 through B5.',
      });
    }
  };

  const handleSortDesc = () => {
    const nextSorted = [...rows].sort((a, b) => b.score - a.score);
    setRows(nextSorted);
    setSortedDesc(true);
    if (!tasks.sort) {
      completeTask('sort', 'Sorted! Students are now ordered highest to lowest.');
    } else {
      playClick();
    }
  };

  const handleToggleFilter = () => {
    const nextVal = !filteredHonor;
    setFilteredHonor(nextVal);
    if (nextVal && !tasks.filter) {
      completeTask('filter', 'Filtered! Showing honor-roll scores (85 and above).');
    } else {
      playClick();
    }
  };

  const visibleRows = filteredHonor ? rows.filter((r) => r.score >= 85) : rows;
  const totalValue = INITIAL_ROWS.reduce((acc, r) => acc + r.score, 0);
  const avgValue = Math.round(totalValue / INITIAL_ROWS.length);

  return (
    <GameShell
      game={game}
      instructions="Complete all 4 grade-sheet tasks: write =SUM(B2:B5), =AVERAGE(B2:B5), Sort High → Low, and Filter ≥ 85."
      phase={phase}
      score={score}
      maxScore={100}
      progress={completedCount}
      totalSteps={4}
      feedback={feedback}
      onStart={() => setPhase('interact')}
      onRestart={resetGame}
    >
      {phase !== 'score' && (
        <div className="space-y-5">
          {/* Task Checklist Pills */}
          <div className="flex flex-wrap gap-2">
            {[
              { key: 'sum', label: '1. =SUM(B2:B5)' },
              { key: 'avg', label: '2. =AVERAGE(B2:B5)' },
              { key: 'sort', label: '3. Sort High → Low' },
              { key: 'filter', label: '4. Filter ≥ 85' },
            ].map((t) => (
              <span
                key={t.key}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold ${
                  tasks[t.key]
                    ? 'bg-mint-200 text-emerald-950'
                    : 'bg-slate-100 text-slate-500'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {t.label}
              </span>
            ))}
          </div>

          {/* Toolbar: Sort & Filter */}
          <div className="flex flex-wrap items-center gap-2.5 rounded-2xl border-2 border-white bg-amber-50/80 p-3">
            <button
              type="button"
              onClick={handleSortDesc}
              className={`toy-btn px-3.5 py-2 text-xs ${
                sortedDesc ? 'bg-mint-200 text-emerald-950' : 'bg-white text-slate-700'
              }`}
            >
              <ArrowDownWideNarrow className="h-4 w-4" />
              Sort High → Low
            </button>
            <button
              type="button"
              onClick={handleToggleFilter}
              className={`toy-btn px-3.5 py-2 text-xs ${
                filteredHonor ? 'bg-skytoy-200 text-sky-950' : 'bg-white text-slate-700'
              }`}
            >
              <Filter className="h-4 w-4" />
              {filteredHonor ? 'Filter: ≥ 85 (On)' : 'Filter ≥ 85'}
            </button>
            <button
              type="button"
              onClick={() => {
                playClick();
                setFeedback({
                  type: 'info',
                  message: 'Formulas always start with =, followed by SUM(B2:B5) or AVERAGE(B2:B5).',
                });
              }}
              className="toy-btn ml-auto bg-lavender-100 px-3 py-2 text-xs text-indigo-900"
            >
              <HelpCircle className="h-4 w-4" />
              Hint
            </button>
            {filteredHonor && (
              <button
                type="button"
                onClick={handleToggleFilter}
                className="toy-btn bg-white px-3 py-2 text-xs text-slate-600"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Show All
              </button>
            )}
          </div>

          {/* Mini Spreadsheet Grid */}
          <div className="overflow-x-auto rounded-2xl border-2 border-slate-200 bg-white shadow-sm">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="bg-slate-100 text-xs font-extrabold uppercase text-slate-500">
                  <th className="w-10 border-b border-r border-slate-200 px-3 py-2 text-center">#</th>
                  <th className="border-b border-r border-slate-200 px-4 py-2">A — Student</th>
                  <th className="border-b border-slate-200 px-4 py-2">B — Grade</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-slate-50/70 text-xs font-bold text-slate-500">
                  <td className="border-b border-r border-slate-200 px-3 py-2 text-center">1</td>
                  <td className="border-b border-r border-slate-200 px-4 py-2">Name</td>
                  <td className="border-b border-slate-200 px-4 py-2">Score</td>
                </tr>

                {visibleRows.map((row, idx) => (
                  <tr key={row.id} className="hover:bg-peach-50/40">
                    <td className="border-b border-r border-slate-200 px-3 py-2 text-center text-xs font-bold text-slate-400">
                      {idx + 2}
                    </td>
                    <td className="border-b border-r border-slate-200 px-4 py-2 font-bold text-slate-800">
                      {row.name}
                    </td>
                    <td className="border-b border-slate-200 px-4 py-2 font-mono font-bold text-slate-700">
                      {row.score}
                    </td>
                  </tr>
                ))}

                {/* B6: SUM Row */}
                <tr className="bg-lavender-50/60">
                  <td className="border-b border-r border-slate-200 px-3 py-2 text-center text-xs font-bold text-slate-400">
                    6
                  </td>
                  <td className="border-b border-r border-slate-200 px-4 py-2 font-bold text-indigo-900">
                    Class Total
                  </td>
                  <td className="border-b border-slate-200 px-3 py-1.5">
                    {tasks.sum ? (
                      <span className="font-mono text-sm font-extrabold text-emerald-700">
                        {totalValue} <span className="text-xs text-slate-400">(=SUM(B2:B5))</span>
                      </span>
                    ) : (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={sumInput}
                          onChange={(e) => setSumInput(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && checkSum()}
                          placeholder="Type =SUM(B2:B5)"
                          className="w-full rounded-xl border border-lavender-300 bg-white px-2.5 py-1 font-mono text-xs font-bold text-slate-800 outline-none focus:border-lavender-500"
                        />
                        <button
                          type="button"
                          onClick={checkSum}
                          className="rounded-xl bg-lavender-200 px-3 py-1 text-xs font-extrabold text-indigo-950 hover:bg-lavender-300"
                        >
                          Check
                        </button>
                      </div>
                    )}
                  </td>
                </tr>

                {/* B7: AVERAGE Row */}
                <tr className="bg-skytoy-50/60">
                  <td className="border-r border-slate-200 px-3 py-2 text-center text-xs font-bold text-slate-400">
                    7
                  </td>
                  <td className="border-r border-slate-200 px-4 py-2 font-bold text-sky-900">
                    Class Average
                  </td>
                  <td className="px-3 py-1.5">
                    {tasks.avg ? (
                      <span className="font-mono text-sm font-extrabold text-emerald-700">
                        {avgValue} <span className="text-xs text-slate-400">(=AVERAGE(B2:B5))</span>
                      </span>
                    ) : (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={avgInput}
                          onChange={(e) => setAvgInput(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && checkAvg()}
                          placeholder="Type =AVERAGE(B2:B5)"
                          className="w-full rounded-xl border border-skytoy-300 bg-white px-2.5 py-1 font-mono text-xs font-bold text-slate-800 outline-none focus:border-skytoy-400"
                        />
                        <button
                          type="button"
                          onClick={checkAvg}
                          className="rounded-xl bg-skytoy-200 px-3 py-1 text-xs font-extrabold text-sky-950 hover:bg-skytoy-300"
                        >
                          Check
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </GameShell>
  );
}
