import { ArrowRight, Award, BookOpen, Play, Star, Users } from 'lucide-react';
import { PAYMENT_INFO, STATS_STRIP } from '../data/academyData';

interface HeroProps {
  onWatchDemo: () => void;
}

const STAT_ICONS = {
  users: Users,
  book: BookOpen,
  award: Award,
  star: Star,
};

export function Hero({ onWatchDemo }: HeroProps) {
  return (
    <section id="top">
      {/* Main full-width gradient hero banner matching reference screenshot */}
      <div className="hero-academy-bg relative overflow-hidden border-b border-white/10">
        <div className="relative mx-auto flex max-w-5xl flex-col items-center justify-center px-6 py-24 text-center sm:py-28 lg:py-32">
          <p className="text-sm font-medium tracking-wide text-fuchsia-300">
            Learn AI. Create Anything. Build Your Future.
          </p>

          <h1 className="balance-text mt-4 font-display text-[clamp(2.4rem,5.5vw,4.25rem)] font-extrabold leading-[1.08] tracking-tight text-white">
            <span className="block">Welcome to</span>
            <span className="block bg-gradient-to-r from-[#D946EF] via-[#EC4899] to-[#E879F9] bg-clip-text text-transparent">
              AI Creator Academy
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            10 structured courses with 40 full step-by-step written lessons — covering prompting,
            Google Flow video, website building, graphic design, realistic photography, automation,
            and AI freelancing.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#courses"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-500 px-7 text-sm font-semibold text-white shadow-lg shadow-fuchsia-950/40 hover:from-violet-500 hover:to-fuchsia-400 transition-all whitespace-nowrap shrink-0"
            >
              Browse All 10 Courses
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onWatchDemo}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/35 bg-white/5 px-7 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/15 hover:border-white/60 transition-colors whitespace-nowrap shrink-0"
            >
              <Play className="w-4 h-4" aria-hidden="true" />
              Preview Inside
            </button>
          </div>

          <p className="mt-6 text-xs text-slate-300 sm:text-sm">
            One-time {PAYMENT_INFO.formattedAmount} unlocks every course &amp; prompt pack · Bank transfer via{' '}
            {PAYMENT_INFO.bankName}
          </p>
        </div>
      </div>

      {/* 4-column icon stats strip directly beneath the hero */}
      <div className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-[#1E2734] transition-colors">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-12 md:grid-cols-4 lg:py-14">
          {STATS_STRIP.map((stat) => {
            const Icon = STAT_ICONS[stat.icon];
            return (
              <div key={stat.id} className="flex flex-col items-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-purple-100 text-purple-600 dark:bg-purple-900/45 dark:text-fuchsia-400">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <p className="mt-4 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white tabular-nums sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
