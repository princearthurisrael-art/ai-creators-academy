import { Brain } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 dark:bg-[#0B111A] border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <a href="#top" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-fuchsia-500 text-white">
                <Brain className="w-5 h-5" aria-hidden="true" />
              </span>
              <span className="font-display text-lg font-bold text-white">
                AI Creator Academy
              </span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              Learn AI. Create Anything. Build Your Future. Practical tutorials, tools, visual
              creation, prompt engineering, and business skills for beginners and professionals.
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-white">Explore</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <a href="#top" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#courses" className="hover:text-white transition-colors">
                  Courses
                </a>
              </li>
              <li>
                <a href="#instructors" className="hover:text-white transition-colors">
                  Instructors
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-white">Topics</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <a href="#visual-lab" className="hover:text-white transition-colors">
                  Image &amp; Video Creation
                </a>
              </li>
              <li>
                <a href="#resources" className="hover:text-white transition-colors">
                  Prompt Engineering
                </a>
              </li>
              <li>
                <a href="#resources" className="hover:text-white transition-colors">
                  AI Tools &amp; Resources
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  AI Business Skills
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 AI Creator Academy. All rights reserved.</p>
          <p>Learn AI. Create Anything. Build Your Future.</p>
        </div>
      </div>
    </footer>
  );
}
