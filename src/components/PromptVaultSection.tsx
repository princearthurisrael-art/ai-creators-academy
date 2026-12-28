import { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Film,
  Globe,
  Lock,
  Palette,
  Camera,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  DESIGN_BUILDER,
  FLOW_BUILDER,
  GOOGLE_FLOW_STEPS,
  PHOTO_BUILDER,
  VAULT_TEMPLATES,
  VaultCategory,
  WEB_BUILDER,
} from '../data/promptVaultData';
import { PAYMENT_INFO } from '../data/academyData';

interface PromptVaultSectionProps {
  hasAccess: boolean;
  onOpenPayment: () => void;
}

const CATEGORIES: { key: VaultCategory; label: string; icon: typeof Film }[] = [
  { key: 'Google Flow Video', label: 'Google Flow Video', icon: Film },
  { key: 'Website Building', label: 'Website Building', icon: Globe },
  { key: 'Graphic Design', label: 'Graphic Design', icon: Palette },
  { key: 'Realistic Photos', label: 'Realistic Photos', icon: Camera },
];

export function PromptVaultSection({ hasAccess, onOpenPayment }: PromptVaultSectionProps) {
  const [activeCategory, setActiveCategory] = useState<VaultCategory>('Google Flow Video');
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Builder states
  const [customSubject, setCustomSubject] = useState('');
  const [flowType, setFlowType] = useState(FLOW_BUILDER.types[0]);
  const [flowCam, setFlowCam] = useState(FLOW_BUILDER.cameras[0]);
  const [flowLight, setFlowLight] = useState(FLOW_BUILDER.lightings[0]);
  const [flowMood, setFlowMood] = useState(FLOW_BUILDER.moods[0]);

  const [webType, setWebType] = useState(WEB_BUILDER.siteTypes[0]);
  const [webStyle, setWebStyle] = useState(WEB_BUILDER.styles[0]);
  const [webFeature, setWebFeature] = useState(WEB_BUILDER.features[0]);
  const [webAudience, setWebAudience] = useState(WEB_BUILDER.audiences[0]);

  const [designAsset, setDesignAsset] = useState(DESIGN_BUILDER.assets[0]);
  const [designStyle, setDesignStyle] = useState(DESIGN_BUILDER.styles[0]);
  const [designPalette, setDesignPalette] = useState(DESIGN_BUILDER.palettes[0]);
  const [designSpace, setDesignSpace] = useState(DESIGN_BUILDER.spaces[0]);

  const [photoStyle, setPhotoStyle] = useState(PHOTO_BUILDER.styles[0]);
  const [photoLens, setPhotoLens] = useState(PHOTO_BUILDER.lenses[0]);
  const [photoLight, setPhotoLight] = useState(PHOTO_BUILDER.lightings[0]);
  const [photoGrade, setPhotoGrade] = useState(PHOTO_BUILDER.grades[0]);

  const generatedPrompt = useMemo(() => {
    const subject = customSubject.trim() || '[describe your exact subject, brand, or product]';
    if (activeCategory === 'Google Flow Video') {
      return `${flowType} in Google Flow (Veo): ${subject}. Camera move: ${flowCam}. Lighting: ${flowLight}. Style and pacing: ${flowMood}. Keep wardrobe, face, and product details locked and natural across frames with subtle realistic ambient sound. No sudden cuts, no warping, no text overlays.`;
    }
    if (activeCategory === 'Website Building') {
      return `Build a fast, mobile-first responsive ${webType} for ${subject}, tailored to ${webAudience}. Visual direction: ${webStyle}. Must include: clear hero section with two CTAs, trust proof, clean pricing/offers, FAQ, mobile menu, and ${webFeature}. Write clear, plain-English copy with zero placeholder clutter.`;
    }
    if (activeCategory === 'Graphic Design') {
      return `${designAsset} for ${subject}. Style direction: ${designStyle}. Color palette: ${designPalette}. Composition rule: ${designSpace}. Crisp studio-grade finish, balanced negative space, strong readability on phone screens, clean edges, no garbled or fake text letters.`;
    }
    return `${photoStyle} of ${subject}. Captured on ${photoLens}. Lighting: ${photoLight}. Color mood: ${photoGrade}. Authentic natural textures and realistic shadows, honest unposed detail, zero plastic AI sheen, magazine-grade sharpness, no watermark, no text.`;
  }, [
    activeCategory,
    customSubject,
    flowType,
    flowCam,
    flowLight,
    flowMood,
    webType,
    webStyle,
    webFeature,
    webAudience,
    designAsset,
    designStyle,
    designPalette,
    designSpace,
    photoStyle,
    photoLens,
    photoLight,
    photoGrade,
  ]);

  const categoryTemplates = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return VAULT_TEMPLATES.filter((t) => {
      if (t.category !== activeCategory) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.tag.toLowerCase().includes(q) ||
        t.prompt.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchTerm]);

  const visibleTemplates = hasAccess ? categoryTemplates : categoryTemplates.slice(0, 2);
  const lockedCount = hasAccess ? 0 : Math.max(0, categoryTemplates.length - visibleTemplates.length);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Ignore clipboard failures
    }
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleDownloadPack = () => {
    if (!hasAccess) {
      onOpenPayment();
      return;
    }
    const items = VAULT_TEMPLATES.filter((t) => t.category === activeCategory);
    const lines = [
      `AI Creator Academy — ${activeCategory} Prompt Pack`,
      `================================================`,
      '',
      ...items.flatMap((t, idx) => [
        `${idx + 1}. ${t.title} [${t.tag}]`,
        t.prompt,
        `Tip: ${t.tip}`,
        '',
      ]),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aca-${activeCategory.toLowerCase().replace(/\s+/g, '-')}-prompts.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const selectClass =
    'mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-xs text-slate-900 focus:border-fuchsia-500 focus:outline-none dark:border-slate-600 dark:bg-[#0F1722] dark:text-white';

  return (
    <section
      id="prompt-vault"
      className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-[#0F1722] transition-colors"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-fuchsia-600 dark:text-fuchsia-400">
              Student Prompt Vault &amp; Google Flow Guide
            </p>
            <h2 className="balance-text mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Step-by-step templates &amp; custom prompt builder
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Copy-ready prompt packs for Google Flow video, website building, graphic design, and
              realistic photography—plus a live builder that generates thousands of tailored prompt
              combinations without slowing down your phone.
            </p>
          </div>

          <button
            type="button"
            onClick={handleDownloadPack}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-600 dark:bg-[#182232] dark:text-slate-100 dark:hover:bg-slate-700 transition-colors whitespace-nowrap"
          >
            {hasAccess ? (
              <Download className="h-4 w-4 text-fuchsia-500" aria-hidden="true" />
            ) : (
              <Lock className="h-4 w-4 text-slate-400" aria-hidden="true" />
            )}
            {hasAccess ? `Download ${activeCategory} (.txt)` : `Unlock Pack (${PAYMENT_INFO.formattedAmount})`}
          </button>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Prompt vault categories"
          className="mt-8 flex flex-wrap gap-2"
        >
          {CATEGORIES.map(({ key, label, icon: Icon }) => {
            const active = activeCategory === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveCategory(key);
                  setSearchTerm('');
                }}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#182232] dark:text-slate-300 dark:hover:bg-[#1F2C40]'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {label}
              </button>
            );
          })}
        </div>

        {/* Google Flow 6-Step Visual Walkthrough when that tab is active */}
        {activeCategory === 'Google Flow Video' && (
          <div className="mt-8 rounded-2xl border border-purple-200 bg-white p-6 dark:border-fuchsia-500/30 dark:bg-[#131B28]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                How to Generate Videos in Google Flow (Step-by-Step)
              </h3>
              <span className="font-mono text-xs text-purple-600 dark:text-fuchsia-400">
                labs.google/flow · 6 steps
              </span>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {GOOGLE_FLOW_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700/70 dark:bg-[#182232]"
                >
                  <p className="font-mono text-xs font-bold text-purple-600 dark:text-fuchsia-400">
                    Step {item.step}
                  </p>
                  <h4 className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Interactive Custom Prompt Builder */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-[#182232]">
          <div className="flex items-center gap-2 text-purple-700 dark:text-fuchsia-300">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Custom {activeCategory} Prompt Builder
            </h3>
          </div>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Mix options below and enter your own subject to generate a fresh, tailored prompt ready
            to copy in one tap.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div className="sm:col-span-2 lg:col-span-1">
              <label
                htmlFor="builder-subject"
                className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300"
              >
                Your Subject / Brand
              </label>
              <input
                id="builder-subject"
                type="text"
                value={customSubject}
                onChange={(e) => setCustomSubject(e.target.value)}
                placeholder="e.g. Lagos skincare brand"
                className={selectClass}
              />
            </div>

            {activeCategory === 'Google Flow Video' && (
              <>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    Video Type
                  </label>
                  <select value={flowType} onChange={(e) => setFlowType(e.target.value)} className={selectClass}>
                    {FLOW_BUILDER.types.map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    Camera Move
                  </label>
                  <select value={flowCam} onChange={(e) => setFlowCam(e.target.value)} className={selectClass}>
                    {FLOW_BUILDER.cameras.map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    Lighting
                  </label>
                  <select value={flowLight} onChange={(e) => setFlowLight(e.target.value)} className={selectClass}>
                    {FLOW_BUILDER.lightings.map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    Mood / Pacing
                  </label>
                  <select value={flowMood} onChange={(e) => setFlowMood(e.target.value)} className={selectClass}>
                    {FLOW_BUILDER.moods.map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                </div>
              </>
            )}

            {activeCategory === 'Website Building' && (
              <>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    Website Type
                  </label>
                  <select value={webType} onChange={(e) => setWebType(e.target.value)} className={selectClass}>
                    {WEB_BUILDER.siteTypes.map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    Visual Style
                  </label>
                  <select value={webStyle} onChange={(e) => setWebStyle(e.target.value)} className={selectClass}>
                    {WEB_BUILDER.styles.map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    Key Feature
                  </label>
                  <select value={webFeature} onChange={(e) => setWebFeature(e.target.value)} className={selectClass}>
                    {WEB_BUILDER.features.map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    Audience
                  </label>
                  <select value={webAudience} onChange={(e) => setWebAudience(e.target.value)} className={selectClass}>
                    {WEB_BUILDER.audiences.map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                </div>
              </>
            )}

            {activeCategory === 'Graphic Design' && (
              <>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    Design Asset
                  </label>
                  <select value={designAsset} onChange={(e) => setDesignAsset(e.target.value)} className={selectClass}>
                    {DESIGN_BUILDER.assets.map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    Design Style
                  </label>
                  <select value={designStyle} onChange={(e) => setDesignStyle(e.target.value)} className={selectClass}>
                    {DESIGN_BUILDER.styles.map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    Color Palette
                  </label>
                  <select value={designPalette} onChange={(e) => setDesignPalette(e.target.value)} className={selectClass}>
                    {DESIGN_BUILDER.palettes.map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    Text Space Layout
                  </label>
                  <select value={designSpace} onChange={(e) => setDesignSpace(e.target.value)} className={selectClass}>
                    {DESIGN_BUILDER.spaces.map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                </div>
              </>
            )}

            {activeCategory === 'Realistic Photos' && (
              <>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    Photo Style
                  </label>
                  <select value={photoStyle} onChange={(e) => setPhotoStyle(e.target.value)} className={selectClass}>
                    {PHOTO_BUILDER.styles.map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    Lens &amp; Framing
                  </label>
                  <select value={photoLens} onChange={(e) => setPhotoLens(e.target.value)} className={selectClass}>
                    {PHOTO_BUILDER.lenses.map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    Lighting
                  </label>
                  <select value={photoLight} onChange={(e) => setPhotoLight(e.target.value)} className={selectClass}>
                    {PHOTO_BUILDER.lightings.map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    Film / Color Grade
                  </label>
                  <select value={photoGrade} onChange={(e) => setPhotoGrade(e.target.value)} className={selectClass}>
                    {PHOTO_BUILDER.grades.map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                </div>
              </>
            )}
          </div>

          <div className="mt-5 rounded-xl border border-purple-200 bg-purple-50/60 p-4 dark:border-fuchsia-500/35 dark:bg-[#1D1836]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-purple-700 dark:text-fuchsia-300">
                Your Custom Prompt
              </span>
              <button
                type="button"
                onClick={() => void handleCopy('builder', generatedPrompt)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-500 px-3.5 py-1.5 text-xs font-semibold text-white"
              >
                {copiedId === 'builder' ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Custom Prompt
                  </>
                )}
              </button>
            </div>
            <p className="mt-2.5 font-mono text-xs leading-relaxed text-slate-800 dark:text-slate-100">
              {generatedPrompt}
            </p>
          </div>
        </div>

        {/* Search & Curated Templates Grid */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Curated {activeCategory} Templates ({categoryTemplates.length})
          </h3>
          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={`Search ${activeCategory.toLowerCase()}...`}
              aria-label="Search prompt templates"
              className="h-9 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-xs text-slate-900 focus:border-fuchsia-500 focus:outline-none dark:border-slate-600 dark:bg-[#182232] dark:text-white"
            />
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          {visibleTemplates.map((tpl) => (
            <article
              key={tpl.id}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700/70 dark:bg-[#182232]"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-[11px] font-medium text-purple-600 dark:text-fuchsia-400">
                    {tpl.tag}
                  </span>
                  <h4 className="mt-0.5 font-display text-base font-bold text-slate-900 dark:text-white">
                    {tpl.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => void handleCopy(tpl.id, tpl.prompt)}
                  className="inline-flex h-8 shrink-0 items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-200 dark:border-slate-600 dark:bg-[#0F1722] dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  {copiedId === tpl.id ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-500" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <p className="mt-3 flex-1 font-mono text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                {tpl.prompt}
              </p>
              <p className="mt-3 border-t border-slate-100 pt-2.5 text-[11px] text-slate-500 dark:border-slate-700/70 dark:text-slate-400">
                <strong className="text-slate-700 dark:text-slate-200">Pro tip:</strong> {tpl.tip}
              </p>
            </article>
          ))}
        </div>

        {/* Locked preview banner */}
        {!hasAccess && lockedCount > 0 && (
          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-purple-200 bg-purple-50/80 p-5 sm:flex-row sm:items-center dark:border-fuchsia-500/35 dark:bg-[#1D1836]">
            <div>
              <p className="inline-flex items-center gap-1.5 font-display text-base font-bold text-slate-900 dark:text-white">
                <Lock className="h-4 w-4 text-fuchsia-500" aria-hidden="true" />
                +{lockedCount} more templates &amp; full downloadable pack inside
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                Unlock the entire Prompt Vault, all 6 step-by-step courses, and downloadable .txt
                prompt packs with the one-time {PAYMENT_INFO.formattedAmount} All-Access Pass.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenPayment}
              className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-500 px-5 text-xs font-semibold text-white hover:from-violet-500 hover:to-fuchsia-400 whitespace-nowrap"
            >
              Unlock All ({PAYMENT_INFO.formattedAmount})
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
