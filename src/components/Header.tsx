import { FormEvent, useState } from 'react';
import {
  Brain,
  Menu,
  Moon,
  Search,
  ShieldCheck,
  ShoppingCart,
  Sun,
  User,
  X,
} from 'lucide-react';

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenSignIn: () => void;
  signedInUser: string | null;
  isAdmin: boolean;
  onOpenAdmin: () => void;
  activeView: 'academy' | 'game';
  onSelectView: (view: 'academy' | 'game') => void;
}

const NAV_LINKS = [
  { label: 'Courses', href: '#courses' },
  { label: 'Prompts', href: '#prompt-vault' },
  { label: 'Instructors', href: '#instructors' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
];

export function Header({
  isDark,
  onToggleTheme,
  searchQuery,
  onSearchChange,
  cartCount,
  onOpenCart,
  onOpenSignIn,
  signedInUser,
  isAdmin,
  onOpenAdmin,
  activeView,
  onSelectView,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const target = document.getElementById('courses');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md dark:border-slate-700/60 dark:bg-[#1A2230]/95 transition-colors">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3.5 sm:gap-4 sm:px-6 lg:gap-6 lg:px-8">
        {/* Left: Brand logo + Navigation links */}
        <div className="flex items-center gap-6 lg:gap-8 min-w-0">
          <a
            href="#top"
            className="flex items-center gap-2 sm:gap-2.5 whitespace-nowrap shrink-0 min-w-0 group"
          >
            <span className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-fuchsia-500 text-white shadow-sm">
              <Brain className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
            </span>
            <span className="font-display text-[15px] sm:text-lg font-bold tracking-tight bg-gradient-to-r from-violet-500 to-fuchsia-500 bg-clip-text text-transparent dark:from-violet-400 dark:to-fuchsia-400">
              AI Creator Academy
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-6 text-sm font-medium"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => onSelectView('academy')}
                className="whitespace-nowrap shrink-0 text-slate-600 underline-offset-8 hover:text-slate-900 hover:underline dark:text-slate-300 dark:hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => onSelectView(activeView === 'game' ? 'academy' : 'game')}
              className={`whitespace-nowrap shrink-0 underline-offset-8 transition-colors ${
                activeView === 'game'
                  ? 'font-semibold text-amber-600 underline dark:text-amber-400'
                  : 'font-semibold text-amber-600 hover:text-amber-500 hover:underline dark:text-amber-400 dark:hover:text-amber-300'
              }`}
            >
              Play Game
            </button>
          </nav>
        </div>

        {/* Center/Right: Search bar + Utility icons + Sign In */}
        <div className="flex items-center gap-1 sm:gap-2.5 shrink-0">
          <form onSubmit={handleSearchSubmit} className="hidden md:block relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search courses..."
              aria-label="Search courses"
              className="h-9 w-56 xl:w-64 rounded-lg border border-slate-300 bg-slate-100 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-500 focus:border-fuchsia-500 focus:outline-none dark:border-slate-600/70 dark:bg-[#2A3546] dark:text-white dark:placeholder:text-slate-400 transition-colors"
            />
          </form>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-700/60 dark:hover:text-white transition-colors"
          >
            {isDark ? <Sun className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px]" /> : <Moon className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px]" />}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open course cart (${cartCount} items)`}
            className="relative inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-700/60 dark:hover:text-white transition-colors"
          >
            <ShoppingCart className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px]" />
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-fuchsia-600 px-1 text-[10px] font-bold text-white tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          {isAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-lg border border-fuchsia-500/40 bg-fuchsia-500/10 px-3 text-sm font-medium text-fuchsia-700 hover:bg-fuchsia-500/20 dark:text-fuchsia-300 transition-colors whitespace-nowrap shrink-0"
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Admin</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenSignIn}
            className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-500 px-4 text-sm font-medium text-white shadow-sm hover:from-violet-500 hover:to-fuchsia-400 transition-all whitespace-nowrap shrink-0"
          >
            <User className="w-4 h-4" aria-hidden="true" />
            <span>{signedInUser ? signedInUser.split(' ')[0] : 'Sign In'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex lg:hidden h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg border border-slate-300 text-slate-700 dark:border-slate-600 dark:text-slate-200"
          >
            {mobileOpen ? <X className="w-4 h-4 sm:w-5 sm:h-5" /> : <Menu className="w-4 h-4 sm:w-5 sm:h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-6 py-4 dark:border-slate-700 dark:bg-[#1A2230]">
          <form onSubmit={handleSearchSubmit} className="relative mb-4">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search courses..."
              aria-label="Search courses"
              className="h-10 w-full rounded-lg border border-slate-300 bg-slate-100 pl-9 pr-3 text-sm text-slate-900 dark:border-slate-600 dark:bg-[#2A3546] dark:text-white"
            />
          </form>

          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  onSelectView('academy');
                  setMobileOpen(false);
                }}
                className="py-2.5 text-sm font-medium text-slate-700 border-b border-slate-100 dark:border-slate-700/60 dark:text-slate-200 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                onSelectView('game');
                setMobileOpen(false);
              }}
              className="py-2.5 text-left text-sm font-semibold text-amber-600 border-b border-slate-100 dark:border-slate-700/60 dark:text-amber-400"
            >
              Play Game — Aba Hustle
            </button>
          </nav>

          {isAdmin && (
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAdmin();
              }}
              className="mt-4 inline-flex w-full h-10 items-center justify-center gap-2 rounded-lg border border-fuchsia-500/40 bg-fuchsia-500/10 text-sm font-semibold text-fuchsia-700 dark:text-fuchsia-300"
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Admin Approval Panel</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenSignIn();
            }}
            className="mt-3 inline-flex w-full h-10 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-500 text-sm font-medium text-white"
          >
            <User className="w-4 h-4" aria-hidden="true" />
            <span>{signedInUser ? signedInUser : 'Sign In'}</span>
          </button>
        </div>
      )}
    </header>
  );
}
