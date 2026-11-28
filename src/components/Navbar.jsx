import { Link } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import RobotMascot from './RobotMascot';

export default function Navbar({ searchQuery = '', onSearchChange, showSearch = true }) {
  return (
    <header className="sticky top-0 z-30 border-b-2 border-white/70 bg-white/75 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Brand Logo */}
        <Link to="/" className="group flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-peach-200 to-lavender-200 shadow-toy-sm transition-transform group-hover:scale-105">
            <RobotMascot size={38} />
          </div>
          <div>
            <span className="font-display text-2xl font-bold tracking-tight text-slate-800">
              Sim Lab
            </span>
            <p className="text-xs font-semibold text-slate-500 -mt-1">
              Playful Learning Arcade
            </p>
          </div>
        </Link>

        {/* Search Box */}
        {showSearch && (
          <div className="relative w-full sm:w-72 md:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange?.(e.target.value)}
              placeholder="Search simulations..."
              aria-label="Search simulations"
              className="w-full rounded-2xl border-2 border-lavender-200/80 bg-white/90 py-2 pl-10 pr-9 text-sm font-semibold text-slate-700 placeholder-slate-400 shadow-inner outline-none transition focus:border-lavender-400 focus:ring-4 focus:ring-lavender-100"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange?.('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
