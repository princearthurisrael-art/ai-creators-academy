import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Film,
  Terminal,
  Wrench,
} from 'lucide-react';
import { OFFERING_FEATURES } from '../data/academyData';

const FEATURE_ICONS = {
  book: BookOpen,
  wrench: Wrench,
  film: Film,
  terminal: Terminal,
  briefcase: Briefcase,
  award: Award,
};

export function OfferingsSection() {
  return (
    <section
      id="offerings"
      className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-[#0F1722] transition-colors"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-fuchsia-600 dark:text-fuchsia-400">
            What We Offer
          </p>
          <h2 className="balance-text mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Everything you need to learn and build with AI
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Practical lessons, curated tools, visual creation training, and real business skills
            organized inside one clear learning website.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {OFFERING_FEATURES.map((feature) => {
            const Icon = FEATURE_ICONS[feature.iconName];
            return (
              <a
                key={feature.id}
                href={feature.href}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-7 hover:border-purple-400/70 dark:border-slate-700/70 dark:bg-[#17202F] dark:hover:border-fuchsia-500/60 transition-colors"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 text-purple-600 dark:bg-purple-900/45 dark:text-fuchsia-400">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {feature.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs dark:border-slate-700/60">
                  <span className="text-slate-500 dark:text-slate-400">{feature.meta}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-purple-600 dark:text-fuchsia-400 group-hover:translate-x-0.5 transition-transform">
                    Explore
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
