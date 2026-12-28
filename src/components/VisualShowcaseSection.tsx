import { useState } from 'react';
import { Check, Copy, Film, Image as ImageIcon, X } from 'lucide-react';
import { VISUAL_SHOWCASE, VisualShowcaseItem } from '../data/academyData';
import { SafeImage } from './SafeImage';

export function VisualShowcaseSection() {
  const [selected, setSelected] = useState<VisualShowcaseItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, prompt: string) => {
    try {
      await navigator.clipboard.writeText(prompt);
    } catch {
      // Ignore clipboard failures
    }
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <section
      id="visual-lab"
      className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-[#0F1722] transition-colors"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-fuchsia-600 dark:text-fuchsia-400">
            AI Image &amp; Video Creation
          </p>
          <h2 className="balance-text mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Created with our studio lighting &amp; motion recipes
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Click any piece below to inspect the exact prompt structure and video camera cues
            taught inside the academy.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {VISUAL_SHOWCASE.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-left dark:border-slate-700/70 dark:bg-[#17202F] hover:border-purple-400 dark:hover:border-fuchsia-500/60 transition-colors"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                <SafeImage
                  src={item.image}
                  alt={item.imageAlt}
                  fallbackTitle={item.title}
                  dark
                  className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5 pt-14">
                  <div className="flex items-center gap-2 text-xs text-slate-200">
                    {item.medium === 'AI Video Frame' ? (
                      <Film className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{item.medium}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{item.aspectRatio}</span>
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                </div>
              </div>
              <div className="p-5">
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.workflowSummary}
                </p>
                <p className="mt-3 text-xs font-semibold text-purple-600 dark:text-fuchsia-400">
                  View prompt recipe →
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Prompt recipe modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="visual-modal-title"
        >
          <div
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          />
          <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-[#182232]">
            <div className="relative aspect-[16/9] w-full bg-slate-900">
              <SafeImage
                src={selected.image}
                alt={selected.imageAlt}
                dark
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close visual preview"
                className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-7">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {selected.medium} · {selected.aspectRatio}
              </p>
              <h3
                id="visual-modal-title"
                className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white"
              >
                {selected.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {selected.workflowSummary}
              </p>

              {selected.motionNotes && (
                <div className="mt-4 rounded-lg border border-purple-200 bg-purple-50 p-3.5 text-xs text-purple-900 dark:border-fuchsia-500/30 dark:bg-fuchsia-500/10 dark:text-fuchsia-200">
                  <strong>Motion cue:</strong> {selected.motionNotes}
                </div>
              )}

              <div className="mt-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                    Exact prompt recipe
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(selected.id, selected.promptRecipe)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-500 px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    {copiedId === selected.id ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy Prompt
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-2.5 rounded-lg border border-slate-200 bg-slate-100 p-4 font-mono text-xs leading-relaxed text-slate-800 dark:border-slate-700 dark:bg-[#0F1722] dark:text-slate-200">
                  {selected.promptRecipe}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
