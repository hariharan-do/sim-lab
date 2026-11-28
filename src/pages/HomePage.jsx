import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import Navbar from '../components/Navbar';
import RobotMascot from '../components/RobotMascot';
import GameCard from '../components/GameCard';
import { games } from '../data/games';

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(games.map((g) => g.category)))],
    []
  );

  const filteredGames = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return games.filter((g) => {
      const matchesCategory =
        selectedCategory === 'All' || g.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        (g.description || g.desc || '').toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, selectedCategory]);

  const playableCount = games.filter((g) => g.playable).length;

  return (
    <div className="min-h-screen pb-16">
      <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
        {/* Hero Banner */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="toy-card mb-6 flex flex-col items-center justify-between gap-6 bg-gradient-to-r from-peach-100/90 via-lavender-100/90 to-skytoy-100/90 p-6 sm:flex-row sm:px-8"
        >
          <div className="text-center sm:text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white bg-white/80 px-3 py-1 text-xs font-extrabold text-indigo-600 shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-peach-400" />
              {playableCount} Interactive Labs Ready
            </span>
            <h1 className="mt-3 font-display text-3xl font-bold text-slate-800 sm:text-4xl">
              Learn by playing with big ideas
            </h1>
            <p className="mt-1.5 max-w-xl text-sm font-semibold text-slate-600 sm:text-base">
              Pick a simulation below to drag, build, sequence, and test your skills
              with instant feedback.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3 rounded-3xl border-2 border-white bg-white/75 px-5 py-3 shadow-toy-sm">
            <RobotMascot mood="happy" size={76} />
            <div className="text-left">
              <p className="font-display text-sm font-bold text-slate-800">
                Hi! I&apos;m Pip
              </p>
              <p className="max-w-[140px] text-xs font-semibold text-slate-500">
                Ready to explore today&apos;s lab?
              </p>
            </div>
          </div>
        </motion.section>

        {/* Category Filter Chips */}
        <div
          aria-label="Filter by category"
          className="mb-6 flex flex-wrap items-center gap-2"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full border-2 px-3.5 py-1.5 text-xs font-extrabold transition ${
                  active
                    ? 'border-white bg-lavender-300 text-indigo-950 shadow-toy-sm'
                    : 'border-white/80 bg-white/80 text-slate-600 hover:bg-lavender-100'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Games Grid */}
        {filteredGames.length > 0 ? (
          <section
            aria-label="Simulations gallery"
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {filteredGames.map((game, index) => (
              <GameCard key={game.id} game={game} index={index} />
            ))}
          </section>
        ) : (
          <div className="toy-card flex flex-col items-center justify-center py-14 text-center">
            <RobotMascot mood="thinking" size={80} />
            <h2 className="mt-3 font-display text-xl font-bold text-slate-800">
              No simulations match your filter
            </h2>
            <p className="mt-1 text-sm font-medium text-slate-500">
              Try clearing your search or switching back to &ldquo;All&rdquo;.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
