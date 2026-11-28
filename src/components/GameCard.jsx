import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Blocks,
  BrainCircuit,
  Clock,
  Code2,
  Cog,
  Lock,
  Play,
  SearchCheck,
  ShieldAlert,
  SlidersHorizontal,
  Table2,
} from 'lucide-react';

const ICON_MAP = {
  Code2,
  BrainCircuit,
  Cog,
  Blocks,
  Table2,
  Clock,
  ShieldAlert,
  SlidersHorizontal,
  SearchCheck,
};

const THEME_BADGE = {
  peach: 'bg-peach-200 text-orange-900',
  lavender: 'bg-lavender-200 text-indigo-900',
  sky: 'bg-skytoy-200 text-sky-900',
  mint: 'bg-mint-200 text-emerald-900',
  butter: 'bg-amber-200 text-amber-900',
};

export default function GameCard({ game, index }) {
  const navigate = useNavigate();
  const Icon = ICON_MAP[game.icon] || Code2;
  const badgeStyle = THEME_BADGE[game.theme] || THEME_BADGE.lavender;
  const desc = game.description || game.desc;

  const handleClick = () => {
    if (game.playable) {
      navigate(`/game/${game.id}`);
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: Math.min(index, 11) * 0.03 }}
      whileHover={game.playable ? { y: -6, scale: 1.015 } : undefined}
      whileTap={game.playable ? { scale: 0.985 } : undefined}
      onClick={handleClick}
      role={game.playable ? 'button' : undefined}
      tabIndex={game.playable ? 0 : undefined}
      onKeyDown={(e) => {
        if (game.playable && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          handleClick();
        }
      }}
      className={`toy-card group relative flex flex-col overflow-hidden p-3.5 ${
        game.playable
          ? 'cursor-pointer hover:shadow-toy-hover focus:outline-none focus:ring-4 focus:ring-lavender-300'
          : 'cursor-default opacity-80'
      }`}
    >
      {/* Thumbnail Image */}
      <div className="relative overflow-hidden rounded-2xl bg-slate-100">
        <img
          src={game.image}
          alt={game.title}
          className={`h-40 w-full object-cover transition-transform duration-300 ${
            game.playable ? 'group-hover:scale-105' : 'grayscale-[25%]'
          }`}
        />

        {/* Icon Badge */}
        <div
          className={`absolute left-3 top-3 flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-white shadow-toy-sm ${badgeStyle}`}
        >
          <Icon className="h-5 w-5" />
        </div>

        {/* Status / Coming Soon Badge */}
        {!game.playable ? (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border-2 border-white bg-slate-800/85 px-3 py-1 text-xs font-extrabold text-white shadow-sm">
            <Lock className="h-3 w-3" />
            Coming soon
          </span>
        ) : (
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full border-2 border-white bg-white/95 px-3 py-1 text-xs font-extrabold text-slate-700 opacity-0 shadow-toy-sm transition-opacity group-hover:opacity-100">
            <Play className="h-3 w-3 fill-current text-peach-400" />
            Play
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between px-1.5 pb-1 pt-3.5">
        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-slate-500">
              {game.category}
            </span>
          </div>
          <h2 className="font-display text-lg font-bold leading-snug text-slate-800">
            {game.title}
          </h2>
          <p className="mt-1 line-clamp-2 text-sm font-medium text-slate-500">
            {desc}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
