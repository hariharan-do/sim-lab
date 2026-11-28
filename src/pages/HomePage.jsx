import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Navbar from '../components/Navbar';
import RobotMascot from '../components/RobotMascot';
import GameCard from '../components/GameCard';
import { games } from '../data/games';

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [heroVisible, setHeroVisible] = useState(true);
  const heroRef = useRef(null);
  const gamesRef = useRef(null);
  const reduceMotion = useReducedMotion();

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
  const totalCount = games.length;

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setHeroVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen pb-16">
      <section
        ref={heroRef}
        className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_center,#E4E9FF_0%,#D4DCFF_55%,#A9B5F7_100%)] px-5 py-16"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-24 -top-28 h-80 w-80 rounded-full bg-[#7585E8]/25 blur-2xl sm:h-[28rem] sm:w-[28rem]" />
          <div className="absolute -bottom-40 -right-24 h-[26rem] w-[26rem] rounded-full bg-[#7585E8]/25 blur-3xl" />
          <div className="absolute -right-24 top-1/4 h-72 w-72 rounded-full bg-[#7E8DEC]/20 blur-2xl" />

          <motion.svg
            className="absolute inset-0 h-full w-full text-[#8D9CF0]/40"
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <defs>
              <pattern id="hero-dots" width="18" height="18" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.5" fill="currentColor" stroke="none" />
              </pattern>
              <pattern id="hero-grid" width="32" height="32" patternUnits="userSpaceOnUse">
                <path d="M32 0H0V32" stroke="currentColor" strokeWidth="1" opacity=".35" />
              </pattern>
            </defs>
            <path d="M595 0H845V150H595z" fill="url(#hero-grid)" stroke="none" opacity=".45" />
            <path d="M0 0h165v145H0zM1275 755h165v145h-165z" fill="url(#hero-dots)" stroke="none" />
            <g className="hidden sm:block">
              <path d="M1180 260l58-58 52 24 72-88" strokeWidth="3" />
              <path d="m1347 137 15 1-1 15" strokeWidth="3" />
              <circle cx="1180" cy="260" r="6" fill="currentColor" />
              <circle cx="1238" cy="202" r="6" fill="currentColor" />
              <circle cx="1290" cy="226" r="6" fill="currentColor" />
              <circle cx="1362" cy="138" r="6" fill="currentColor" />

              <path d="M72 465l60-48 54 28 66-88" strokeWidth="3" />
              <path d="m236 357 16 0-2 16" strokeWidth="3" />
              <circle cx="72" cy="465" r="6" fill="currentColor" />
              <circle cx="132" cy="417" r="6" fill="currentColor" />
              <circle cx="186" cy="445" r="6" fill="currentColor" />
              <circle cx="252" cy="357" r="6" fill="currentColor" />

              <path d="M96 622v80m42-111v111m42-58v58m42-91v91" strokeWidth="12" strokeLinecap="round" />
              <path d="m82 625 48-40 42 17 58-67" strokeWidth="3" />
              <path d="m214 535 16 0-2 16" strokeWidth="3" />

              <path d="m1190 650 60-36 56 34 56-55" strokeWidth="3" />
              <circle cx="1190" cy="650" r="10" fill="currentColor" />
              <circle cx="1250" cy="614" r="10" fill="currentColor" />
              <circle cx="1306" cy="648" r="10" fill="currentColor" />
              <circle cx="1362" cy="593" r="10" fill="currentColor" />

              <path d="M340 180h22m-11-11v22m770 415h22m-11-11v22" strokeWidth="3" />
              <path d="m1080 340 18 18m0-18-18 18M268 740l18 18m0-18-18 18" strokeWidth="3" />
              <circle cx="1095" cy="730" r="6" />
              <circle cx="322" cy="305" r="5" />
              <circle cx="1110" cy="188" r="4" />
              <path d="M610 812c22-28 44 28 66 0s44 28 66 0 44 28 66 0" strokeWidth="3" />
            </g>
          </motion.svg>
        </div>

        <motion.section
          className="relative z-10 flex w-full max-w-4xl flex-col items-center text-center"
        >
          <motion.span
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="rounded-full border border-[#B5C0F5] bg-[#DDE3FF] px-5 py-2 text-[12px] font-bold uppercase tracking-[0.2em] text-[#3F4BD4]"
          >
            GRADE 7 · SECRETS OF CYBER SAFETY
          </motion.span>
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="mt-7 text-5xl font-black leading-none tracking-tight text-[#1a1f8f] sm:text-6xl lg:text-7xl"
            style={{ fontFamily: 'Rubik, sans-serif' }}
          >
            Computing{' '}
            <span className="bg-gradient-to-r from-[#F2705C] to-[#8B7BE8] bg-clip-text text-transparent">
              Lab
            </span>
          </motion.h1>
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.31 }}
            className="mt-6 max-w-2xl text-lg font-bold leading-relaxed text-[#4F55D9] sm:text-xl"
            style={{ fontFamily: 'Rubik, sans-serif' }}
          >
            {playableCount} of {totalCount} Grade 7 labs are interactive now. Each lab
            is a hands-on simulation built to make computing concepts click.
          </motion.p>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.44 }}
            className="mt-9 grid w-full max-w-xl grid-cols-3 divide-x divide-[#D5DAF4] rounded-2xl border border-white/80 bg-white/90 px-2 py-5 shadow-xl shadow-[#616FC4]/15 sm:px-6"
          >
            {[
              [playableCount, 'LIVE NOW'],
              [totalCount, 'TOTAL LABS'],
              ['7', 'GRADE'],
            ].map(([value, label]) => (
              <div key={label} className="flex flex-col items-center gap-1 px-2">
                <span className="text-2xl font-extrabold text-[#3F4BD4] sm:text-3xl">{value}</span>
                <span className="text-[10px] font-bold tracking-[0.16em] text-[#4F55D9]">
                  {label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.section>

        <motion.button
          type="button"
          aria-label="Scroll to labs"
          onClick={() => gamesRef.current?.scrollIntoView({ behavior: 'smooth' })}
          animate={reduceMotion ? undefined : { y: [0, 7, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 rounded-full p-2 text-[#4F55D9] hover:bg-white/40"
        >
          <ChevronDown className="h-7 w-7" />
        </motion.button>
      </section>

      <motion.div
        className="sticky top-0 z-30"
        initial={false}
        animate={{
          opacity: heroVisible ? 0 : 1,
          y: heroVisible ? -12 : 0,
          pointerEvents: heroVisible ? 'none' : 'auto',
        }}
        transition={{ duration: reduceMotion ? 0 : 0.3 }}
      >
        <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      </motion.div>

      <main ref={gamesRef} className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-8 sm:px-6">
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
