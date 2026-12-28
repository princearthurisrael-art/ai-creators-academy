import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { PROMPT_EXAMPLES, TOOL_RESOURCES } from '../data/academyData';

export function ResourcesSection() {
  const [selectedPromptId, setSelectedPromptId] = useState(PROMPT_EXAMPLES[0].id);
  const [copied, setCopied] = useState(false);

  const activeExample =
    PROMPT_EXAMPLES.find((ex) => ex.id === selectedPromptId) || PROMPT_EXAMPLES[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeExample.strongPrompt);
    } catch {
      // Ignore clipboard failures
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="resources"
      className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-[#131B28] transition-colors"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Prompt Engineering Training preview */}
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-fuchsia-600 dark:text-fuchsia-400">
              Prompt Engineering Training
            </p>
            <h2 className="balance-text mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              See the difference structured prompts make
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Compare a vague beginner prompt against the structured academy method across four
              real use cases.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {PROMPT_EXAMPLES.map((ex) => {
                const active = ex.id === activeExample.id;
                return (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => {
                      setSelectedPromptId(ex.id);
                      setCopied(false);
                    }}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white'
                        : 'border border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200 dark:border-slate-700 dark:bg-[#1E2736] dark:text-slate-300'
                    }`}
                  >
                    {ex.category}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 space-y-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700/70 dark:bg-[#1A2433]">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Before — Vague Prompt
                </p>
                <p className="mt-2 font-mono text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  &ldquo;{activeExample.weakPrompt}&rdquo;
                </p>
              </div>

              <div className="rounded-xl border border-purple-300 bg-purple-50/50 p-5 dark:border-fuchsia-500/40 dark:bg-[#1D1836]">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold text-purple-700 dark:text-fuchsia-300">
                    After — Structured Academy Prompt ({activeExample.title})
                  </p>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 rounded-md bg-gradient-to-r from-violet-600 to-fuchsia-500 px-3 py-1.5 text-xs font-semibold text-white whitespace-nowrap shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-3 font-mono text-xs leading-relaxed text-slate-800 dark:text-slate-100">
                  {activeExample.strongPrompt}
                </p>
                <p className="mt-4 border-t border-purple-200/80 pt-3 text-xs text-slate-600 dark:border-fuchsia-500/20 dark:text-slate-300">
                  <strong className="text-slate-900 dark:text-white">Why it works:</strong>{' '}
                  {activeExample.whyItWorks}
                </p>
              </div>
            </div>
          </div>

          {/* Right: AI Tools & Resources list */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-fuchsia-600 dark:text-fuchsia-400">
              AI Tools &amp; Resources
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Recommended toolkit
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Start with four dependable tools we cover step by step across every track.
            </p>

            <div className="mt-6 space-y-4">
              {TOOL_RESOURCES.map((tool) => (
                <div
                  key={tool.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700/70 dark:bg-[#1B2433]"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      {tool.name}
                    </h3>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0 tabular-nums">
                      {tool.pricing}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-purple-600 dark:text-fuchsia-400">
                    {tool.category} · {tool.recommendedFor}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {tool.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
