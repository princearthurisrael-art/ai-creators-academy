import { useState } from 'react';
import { Brain, Check, Copy, MessageCircle } from 'lucide-react';
import { PAYMENT_INFO } from '../data/academyData';

export function Footer() {
  const [copiedLink, setCopiedLink] = useState(false);

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(PAYMENT_INFO.siteUrl);
    } catch {
      // Ignore clipboard failures
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 1800);
  };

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
              10 structured courses, 40 full step-by-step written lessons, Google Flow video guide,
              and 32 curated prompts with custom builders — designed for phone and desktop learning.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyShareLink}
                className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/80 px-3.5 text-xs font-medium text-slate-200 hover:border-slate-500 hover:text-white transition-colors whitespace-nowrap"
              >
                {copiedLink ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    Copied link
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    tinyurl.com/ai-creator-academy
                  </>
                )}
              </button>
              <a
                href={`https://wa.me/${PAYMENT_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-700 px-3.5 text-xs font-medium text-slate-200 hover:border-emerald-500/60 hover:text-white transition-colors whitespace-nowrap"
              >
                <MessageCircle className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                WhatsApp Support
              </a>
            </div>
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
                  All 10 Courses
                </a>
              </li>
              <li>
                <a href="#prompt-vault" className="hover:text-white transition-colors">
                  Prompt Vault
                </a>
              </li>
              <li>
                <a href="#instructors" className="hover:text-white transition-colors">
                  Instructors
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-white">Learning Tracks</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <a href="#courses" className="hover:text-white transition-colors">
                  AI Websites &amp; Graphic Design
                </a>
              </li>
              <li>
                <a href="#courses" className="hover:text-white transition-colors">
                  Realistic Photo &amp; Portraits
                </a>
              </li>
              <li>
                <a href="#prompt-vault" className="hover:text-white transition-colors">
                  Google Flow Video Guide
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  Business &amp; Automation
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
