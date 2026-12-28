import { FormEvent, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { PROJECT_OUTCOMES } from '../data/academyData';

const STORAGE_NEWSLETTER_KEY = 'aca_website_newsletter';

export function AboutSection() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_NEWSLETTER_KEY);
    } catch {
      return null;
    }
  });

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    setSubscribedEmail(trimmed);
    try {
      localStorage.setItem(STORAGE_NEWSLETTER_KEY, trimmed);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <section
      id="about"
      className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-[#131B28] transition-colors"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
        {/* About + AI Business skills narrative */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-fuchsia-600 dark:text-fuchsia-400">
              About &amp; Business Skills
            </p>
            <h2 className="balance-text mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Build real skills that lead to real income
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              AI Creator Academy was built to give everyday creators, freelancers, and professionals
              a structured alternative to scattered tutorials. Learn how to create stronger work,
              save hours each week, and turn AI fluency into freelance services, retainers, and
              digital products.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-6">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700/70 dark:bg-[#1B2433]">
              <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Freelance Offers
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                Package visual staging, content systems, and video reels for local and online
                brands.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700/70 dark:bg-[#1B2433]">
              <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Client Retainers
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                Build custom prompt libraries and repeatable creative workflows teams pay for
                monthly.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700/70 dark:bg-[#1B2433]">
              <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Digital Products
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                Launch niche prompt packs, visual guides, and templates sold directly to your
                audience.
              </p>
            </div>
          </div>
        </div>

        {/* Concrete project outcomes */}
        <div className="mt-14">
          <div className="mb-6">
            <p className="text-sm font-semibold text-fuchsia-600 dark:text-fuchsia-400">
              What You Will Actually Build
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              3 concrete portfolio projects inside the library
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PROJECT_OUTCOMES.map((project) => (
              <div
                key={project.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700/70 dark:bg-[#1B2433]"
              >
                <div>
                  <p className="font-mono text-xs font-medium text-purple-600 dark:text-fuchsia-400 tabular-nums">
                    {project.result}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    {project.quote}
                  </p>
                </div>
                <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-700/70">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{project.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {project.role} · {project.company}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Gradient Call-to-Action Banner */}
        <div className="hero-academy-bg mt-16 overflow-hidden rounded-2xl px-6 py-12 text-center sm:px-12 sm:py-16">
          <h3 className="balance-text font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Start learning with our free starter guide
          </h3>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
            Get weekly AI tutorials, curated tool notes, and beginner-to-pro prompt examples sent
            straight to your inbox.
          </p>

          {subscribedEmail ? (
            <div className="mx-auto mt-7 inline-flex items-center gap-2 rounded-lg border border-fuchsia-400/40 bg-white/10 px-5 py-3 text-sm font-medium text-white backdrop-blur-sm">
              <CheckCircle2 className="w-5 h-5 text-fuchsia-300" aria-hidden="true" />
              <span>Subscribed with {subscribedEmail}</span>
              <button
                type="button"
                onClick={() => {
                  setSubscribedEmail(null);
                  setEmail('');
                  try {
                    localStorage.removeItem(STORAGE_NEWSLETTER_KEY);
                  } catch {
                    // Ignore storage error
                  }
                }}
                className="ml-2 text-xs text-fuchsia-300 underline underline-offset-2 hover:text-white"
              >
                Change
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              noValidate
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address"
                className="h-12 flex-1 rounded-lg border border-white/25 bg-white/10 px-4 text-sm text-white placeholder:text-slate-300 backdrop-blur-sm focus:border-fuchsia-400 focus:outline-none"
                required
              />
              <button
                type="submit"
                className="h-12 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-500 px-6 text-sm font-semibold text-white hover:from-violet-500 hover:to-fuchsia-400 transition-all whitespace-nowrap shrink-0"
              >
                Get Free Guide
              </button>
            </form>
          )}
          {error && (
            <p role="alert" className="mt-3 text-xs font-medium text-amber-300">
              {error}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
