export type VaultCategory =
  | 'Google Flow Video'
  | 'Website Building'
  | 'Graphic Design'
  | 'Realistic Photos';

export interface VaultPromptTemplate {
  id: string;
  category: VaultCategory;
  title: string;
  tag: string;
  prompt: string;
  tip: string;
}

export interface GoogleFlowStep {
  step: string;
  title: string;
  detail: string;
}

export const GOOGLE_FLOW_STEPS: GoogleFlowStep[] = [
  {
    step: '01',
    title: 'Plan 4–6 Short Shots First',
    detail:
      'Break a 30-second ad or reel into 5–8 second shots. Keep ONE main action and ONE camera move per shot so the motion stays natural.',
  },
  {
    step: '02',
    title: 'Create a Project in Google Flow',
    detail:
      'Open Google Flow (labs.google/flow), click New Project, and select 9:16 (Reels/TikTok/Shorts) or 16:9 (YouTube/ads/websites).',
  },
  {
    step: '03',
    title: 'Choose the Best Generation Mode',
    detail:
      'Use Text-to-Video for fresh scenes, Frames-to-Video to animate a still image you generated, or Ingredients-to-Video to keep a character, outfit, or product consistent across shots.',
  },
  {
    step: '04',
    title: 'Write Structured Shot Prompts',
    detail:
      'Use: [Subject + Action] + [Setting & Wardrobe] + [Single Camera Move] + [Lighting & Lens] + [Sound/Mood Cue]. Avoid cramming multiple scenes into one prompt.',
  },
  {
    step: '05',
    title: 'Chain Clips in Scenebuilder',
    detail:
      'Arrange your strongest clips on the Scenebuilder timeline, use Extend to lengthen a winning clip smoothly, and cut dead frames so pacing stays tight.',
  },
  {
    step: '06',
    title: 'Add Captions, Audio & Export',
    detail:
      'Export your final clip, drop it into CapCut (or your favorite editor) to add crisp Nigerian/English voiceover, subtitles, logo, and beat-matched music in 1080p.',
  },
];

export const VAULT_TEMPLATES: VaultPromptTemplate[] = [
  // Google Flow Video
  {
    id: 'gf-1',
    category: 'Google Flow Video',
    title: 'Product Launch Reveal (9:16 Ad)',
    tag: 'Commercial',
    prompt:
      'Smooth slow orbital gimbal shot around a [product bottle/box] resting on pale wet limestone with warm morning sunbeams grazing the edges. Delicate mist drifts across the background. Shallow depth of field locked sharply on the product, crisp glass reflections, natural ambient chime and soft studio tone, no text overlays.',
    tip: 'Use Frames-to-Video with your clean product image for razor-sharp label accuracy.',
  },
  {
    id: 'gf-2',
    category: 'Google Flow Video',
    title: 'Nollywood-Grade Drama Opening',
    tag: 'Storytelling',
    prompt:
      '35mm anamorphic film shot at blue hour on a quiet Lagos balcony overlooking glowing city lights. A sharply dressed woman pauses holding a folded envelope, soft breeze moving her silk scarf as she turns slightly toward the camera. Slow steady push-in, rich warm skin tones balanced with cool twilight blue, distant muffled city ambience.',
    tip: 'Keep the same wardrobe words verbatim when generating Shot 2 and Shot 3.',
  },
  {
    id: 'gf-3',
    category: 'Google Flow Video',
    title: 'Streetwear Fashion Lookbook Reel',
    tag: 'Fashion',
    prompt:
      'Low-angle tracking shot following a confident model wearing [describe exact outfit] walking steadily across sunlit textured concrete courtyard. Natural late-afternoon golden rim lighting, crisp garment texture moving naturally with each stride, slight 35mm handheld realism, muted earthy color grade, soft footsteps ambience.',
    tip: 'Generate 3 matching angles (wide, medium, close-up fabric detail) and cut on the beat.',
  },
  {
    id: 'gf-4',
    category: 'Google Flow Video',
    title: 'Food & Restaurant Promo Sizzle',
    tag: 'Hospitality',
    prompt:
      'Tight macro slow-motion shot as rich glossy sauce is poured steadily over freshly plated [dish name] on warm matte ceramic tableware. Gentle curling steam rises through crisp side daylight, rich appetizing texture, subtle sizzle ambience, dark moody wooden table background, no text.',
    tip: 'Macro food shots perform brilliantly as the first 2-second hook on Instagram Reels.',
  },
  {
    id: 'gf-5',
    category: 'Google Flow Video',
    title: 'Talking-Head Studio Founder Clip',
    tag: 'Personal Brand',
    prompt:
      'Medium eye-level shot inside a calm modern studio with warm bookshelf background and soft key light. [Creator description] sits naturally at a wooden desk leaning slightly forward with calm reassuring expression and subtle hand gestures. Locked-off tripod shot on 50mm lens, authentic skin texture, crisp room tone.',
    tip: 'Pair with a clean voiceover or lip-sync audio track when assembling your reel.',
  },
  {
    id: 'gf-6',
    category: 'Google Flow Video',
    title: 'Real Estate Architectural Fly-In',
    tag: 'Real Estate',
    prompt:
      'Smooth slow drone-style glide moving forward across a minimalist contemporary duplex exterior with warm interior lights glowing against dusk twilight sky, lush palm landscaping swaying faintly, crisp architectural glass reflections, steady cinema pacing, peaceful evening breeze ambience.',
    tip: 'Use Extend in Scenebuilder to transition smoothly from exterior gate to pool deck.',
  },
  {
    id: 'gf-7',
    category: 'Google Flow Video',
    title: 'Skincare Ingredients Macro Drop',
    tag: 'Beauty',
    prompt:
      'Ultra-clean commercial macro shot of a single golden botanical oil droplet falling slowly into calm rippled water illuminated by soft diffused daylight, crisp organic refraction patterns, minimal warm ivory studio feel, ultra-steady camera, soft water drop sound cue.',
    tip: 'Great B-roll shot to cut between customer testimonial clips.',
  },
  {
    id: 'gf-8',
    category: 'Google Flow Video',
    title: 'Tech App Showcase Hero Loop',
    tag: 'SaaS / Tech',
    prompt:
      'Clean slow dolly shot gliding toward a sleek modern laptop open on a minimalist dark slate desk with warm ambient desk lamp glow and soft morning window light across the wall. Subtle depth of field shift onto the screen area, calm contemporary tech studio atmosphere, seamless loopable motion.',
    tip: 'Overlay your real screen recording onto the screen area in CapCut for crisp UI.',
  },

  // Website Building
  {
    id: 'wb-1',
    category: 'Website Building',
    title: 'High-Converting Business Landing Page',
    tag: 'Landing Page',
    prompt:
      'Build a modern, fast-loading responsive website for [business name], offering [core service/product] to [target audience]. Include: sticky navigation bar, bold hero section with one clear headline and two CTAs, 3-column benefits section, real portfolio/results showcase, transparent pricing in [₦ Naira / USD], FAQ accordion, WhatsApp contact button, and clean footer. Use high-contrast typography, generous spacing, and mobile-first layout.',
    tip: 'Swap in your exact brand colors and phone number before deploying.',
  },
  {
    id: 'wb-2',
    category: 'Website Building',
    title: 'E-Commerce Fashion & Skincare Store',
    tag: 'E-Commerce',
    prompt:
      'Create a clean editorial online store for [brand name] selling [product category]. Include: category filter bar, product grid with quick-view modal, size/variant selector, slide-over shopping cart drawer, subtotal calculator, bank transfer/WhatsApp checkout flow with receipt copy button, customer reviews, and mobile-responsive layout.',
    tip: 'Add real high-resolution product photos generated from our Realistic Photos vault.',
  },
  {
    id: 'wb-3',
    category: 'Website Building',
    title: 'Graphic Designer / Creator Portfolio',
    tag: 'Portfolio',
    prompt:
      'Design a striking minimalist portfolio website for [your name], a [graphic designer / video editor / brand strategist]. Include: strong intro headline with location & availability, filterable case-study gallery (Brand Identity, Flyers, Social Media, Web), interactive case-study modal showing Brief/Process/Result, client testimonials, and a frictionless project inquiry form linking to WhatsApp and Email.',
    tip: 'Lead with 4 killer case studies instead of 25 average designs.',
  },
  {
    id: 'wb-4',
    category: 'Website Building',
    title: 'Restaurant & Lounge Website + Menu',
    tag: 'Hospitality',
    prompt:
      'Build an appetizing responsive website for [restaurant name] located in [city]. Include: warm full-bleed hero image, interactive tabbed menu (Starters, Mains, Drinks, Combos) with prices in Naira, table reservation form, catering inquiry section, opening hours, embedded address directions card, and direct WhatsApp order button.',
    tip: 'Keep prices super readable on mobile—80%+ of restaurant visitors browse on phones.',
  },
  {
    id: 'wb-5',
    category: 'Website Building',
    title: 'Online Course / Academy Platform',
    tag: 'Education',
    prompt:
      'Create a modern online academy website featuring: dark/light mode toggle, course catalog with level filters and search, interactive course syllabus modals with lesson progress tracking, student account sign-in, bank-transfer proof submission drawer, private admin approval panel, instructor profiles, and graduate testimonials.',
    tip: 'Exact blueprint used to build AI Creator Academy itself!',
  },
  {
    id: 'wb-6',
    category: 'Website Building',
    title: 'Real Estate Property Listing Site',
    tag: 'Real Estate',
    prompt:
      'Build a trustworthy real estate listing website for [agency name]. Include: property search with filter by location, bedrooms, and price range (₦), listing cards with gallery preview modal, agent profile card, mortgage/payment plan breakdown, inspection booking form, and click-to-WhatsApp CTA on every property.',
    tip: 'Highlight verified title documents and payment milestones clearly for buyer trust.',
  },
  {
    id: 'wb-7',
    category: 'Website Building',
    title: 'Church / Event Registration Hub',
    tag: 'Events',
    prompt:
      'Create a welcoming responsive event website for [event/ministry name]. Include: countdown timer, speaker/guest lineup cards, daily schedule tabs, venue directions & livestream section, free/paid RSVP registration form, media replay gallery, and FAQ section.',
    tip: 'Add a quick "Add to Calendar" button and WhatsApp reminder link.',
  },
  {
    id: 'wb-8',
    category: 'Website Building',
    title: 'Agency & Consulting Booking Site',
    tag: 'B2B / Agency',
    prompt:
      'Design a crisp B2B consulting website for [agency name] helping [client type] achieve [specific outcome]. Include: authority hero with clear metric proof, 3 service tiers, 4-step work process timeline, anonymized client results cards, discovery call booking modal, and clean minimal footer.',
    tip: 'Use sharp monochrome + one bold accent color to look immediately premium.',
  },

  // Graphic Design
  {
    id: 'gd-1',
    category: 'Graphic Design',
    title: 'Minimalist Modern Brand Logo Concept',
    tag: 'Logo Design',
    prompt:
      'Minimalist flat vector logo mark concept for [brand name], a [industry] brand targeting [audience]. Clean geometric symbol expressing [core idea, e.g. growth / precision / creativity], balanced negative space, works cleanly in pure black and pure white, centered on solid matte off-white background, no mockup clutter, no tiny thin lines, no unreadable gradients.',
    tip: 'Trace final winning concepts cleanly as SVG vectors in Figma or Illustrator.',
  },
  {
    id: 'gd-2',
    category: 'Graphic Design',
    title: 'High-Impact Business Promo Flyer BG',
    tag: 'Flyer Design',
    prompt:
      'Modern commercial promotional flyer background graphic in 4:5 vertical ratio for a [business type] offer. Rich [color palette, e.g. deep royal navy and warm gold] abstract lighting gradients, crisp studio pedestal lighting near the bottom right for product/person cutout, clean spacious dark area on the top left for bold headline and pricing text, clean sleek editorial style, no garbled text.',
    tip: 'Always add your exact headline, date, and phone number in Canva/Photoshop so text stays razor sharp.',
  },
  {
    id: 'gd-3',
    category: 'Graphic Design',
    title: 'Church / Conference Poster Backdrop',
    tag: 'Event Poster',
    prompt:
      'Atmospheric vertical 4:5 conference poster background blending deep twilight indigo, warm radiant amber stage glow beams, subtle drifting dust light particles, dark textured lower vignette for speaker cutout and event details, crisp dignified editorial design mood, generous uncluttered center-top space for bold title typography, no text.',
    tip: 'Consistent lighting color behind speaker cutouts makes flyers look 10x cleaner.',
  },
  {
    id: 'gd-4',
    category: 'Graphic Design',
    title: 'YouTube Thumbnail Studio Visual',
    tag: 'Thumbnails',
    prompt:
      'High-contrast YouTube thumbnail background composition, 16:9 widescreen, dramatic split rim lighting in [vibrant cyan and magenta / warm amber and deep slate], clear focus space on the right for expressive creator cutout and clean bold space on the left for 3-word headline, crisp depth blur, clickable visual clarity, no text.',
    tip: 'Keep thumbnails to 3–4 huge words max so they are instantly readable on small phones.',
  },
  {
    id: 'gd-5',
    category: 'Graphic Design',
    title: 'Luxury Packaging Mockup Direction',
    tag: 'Packaging',
    prompt:
      'Studio commercial packaging mockup showing a minimalist matte [box / pouch / bottle] made from textured [kraft paper / frosted glass / soft-touch card] resting on neutral travertine stone, crisp diffused side daylight casting realistic subtle shadows, clean luxury brand identity presentation, blank unprinted label area ready for logo placement, 85mm lens, no fake words.',
    tip: 'Use Multiply/Displacement map in Photoshop or Photopea to wrap your real logo naturally.',
  },
  {
    id: 'gd-6',
    category: 'Graphic Design',
    title: 'Instagram Carousel Slide System',
    tag: 'Social Media',
    prompt:
      'Act as a senior brand designer. Plan a 7-slide educational Instagram carousel (4:5 ratio) teaching [topic] to [audience]. Give me: Slide 1 bold scroll-stopping hook, Slides 2–6 concise punchy teaching points (under 22 words each) + visual layout notes, Slide 7 strong save/follow CTA, plus exact font pairing and 3 hex color codes.',
    tip: 'Lock one grid margin and footer tag across all 7 slides for instant authority.',
  },
  {
    id: 'gd-7',
    category: 'Graphic Design',
    title: 'Complete Brand Identity Kit Brief',
    tag: 'Branding',
    prompt:
      'Create a complete brand identity direction for [brand name] serving [target audience]. Include: brand personality (4 adjectives), positioning statement, primary + secondary + accent hex color palette with usage rules, display + body + mono font pairing, visual photography style, tone of voice dos/don’ts, and 5 sample brand taglines.',
    tip: 'Deliver this brief as a crisp PDF presentation to command 3x higher design fees.',
  },
  {
    id: 'gd-8',
    category: 'Graphic Design',
    title: 'Album / Podcast Cover Art Scene',
    tag: 'Cover Art',
    prompt:
      'Square 1:1 editorial cover artwork blending moody cinematic photography and bold minimal design aesthetic. [Subject description] framed with dramatic warm spotlight against textured charcoal grain background, generous breathing room at top for clean album typography, timeless modern music/podcast feel, no random letters.',
    tip: 'Test your cover zoomed down to 60x60px—strong silhouettes always win.',
  },

  // Realistic Photos
  {
    id: 'rp-1',
    category: 'Realistic Photos',
    title: 'Studio Afrocentric Editorial Portrait',
    tag: 'Portrait',
    prompt:
      'Editorial studio portrait of a poised Black woman in her late 20s with natural braided hair and tailored cream linen blazer, warm confident neutral expression, captured on 85mm lens f/2.0, soft key light from the left with gentle natural fill, authentic skin pores and fine texture, subtle eye catchlights, muted warm taupe backdrop, natural magazine color grading, no airbrushing, no text.',
    tip: 'Specifying "authentic skin pores and fine texture" eliminates plastic AI skin.',
  },
  {
    id: 'rp-2',
    category: 'Realistic Photos',
    title: 'Executive Corporate Headshot',
    tag: 'Corporate',
    prompt:
      'Candid executive portrait of a confident Nigerian male founder in a well-fitted charcoal blazer over a crisp white shirt inside a modern sunlit glass office, softly blurred architectural background, 85mm portrait lens, soft natural daylight from floor-to-ceiling windows, realistic skin details, natural smile, approachable trustworthiness, editorial LinkedIn portrait quality.',
    tip: 'Ask for slight off-center framing and natural daylight instead of harsh white studio flash.',
  },
  {
    id: 'rp-3',
    category: 'Realistic Photos',
    title: 'Lagos Street Fashion Editorial',
    tag: 'Street Style',
    prompt:
      'Candid 35mm street editorial photograph of a stylish young creative walking past textured warm terracotta architecture during late afternoon golden hour. Oversized earthy streetwear outfit, natural sunlight grazing shoulder and rim lighting hair, realistic environmental motion blur on passing scooter far behind, Kodak Portra 400 film grain and warm natural tones.',
    tip: 'Naming classic film stocks (Portra 400, Tri-X, Cinestill 800T) gives believable real color.',
  },
  {
    id: 'rp-4',
    category: 'Realistic Photos',
    title: 'Luxury Wedding Editorial Frame',
    tag: 'Wedding',
    prompt:
      'Timeless editorial wedding photograph of a joyful couple sharing a quiet laugh in warm golden sunset light inside a lush sunlit garden courtyard, flowing ivory silk veil catching breeze gently, shot on 50mm f/1.4 lens, creamy natural bokeh, rich accurate skin tones, documentary film warmth, candid authentic emotion, no artificial glow.',
    tip: 'Focus on small authentic gestures (holding hands, quiet laughter) rather than stiff poses.',
  },
  {
    id: 'rp-5',
    category: 'Realistic Photos',
    title: 'Moody Noir Studio Fashion',
    tag: 'Fine Art',
    prompt:
      'High-fashion monochrome studio photograph, dramatic single spotlight casting sharp window-blind shadows across subject wearing minimalist matte black turtleneck, Leica M11 50mm Summilux look, crisp rich silver-gelatin contrast, visible subtle film grain, authentic skin texture, quiet timeless gallery aesthetic, no text.',
    tip: 'Monochrome shots thrive on crisp shadow geometry and textured fabrics.',
  },
  {
    id: 'rp-6',
    category: 'Realistic Photos',
    title: 'Commercial Skincare Flat-Lay',
    tag: 'Product',
    prompt:
      'Editorial commercial photograph of a dark amber glass dropper bottle resting on smooth pale travertine stone beside subtle linen cloth and soft botanical leaf shadow, diffused morning window light, 85mm macro lens, crisp glass refraction, authentic stone pores, clean minimalist composition ready for e-commerce hero banner, no labels.',
    tip: 'Pairing natural stone + window shadow always outperforms shiny fake studio glows.',
  },
  {
    id: 'rp-7',
    category: 'Realistic Photos',
    title: 'Automotive Dusk Hero Shot',
    tag: 'Automotive',
    prompt:
      'Commercial automotive photograph of a sleek matte dark gray luxury SUV parked on damp urban asphalt just after sunset, cool twilight blue sky reflecting sharply across body lines, warm amber streetlights illuminating subtle tire texture, 35mm lens low angle, authentic reflections, magazine ad realism, no logos.',
    tip: 'Wet asphalt after rain instantly doubles depth and cinematic reflections.',
  },
  {
    id: 'rp-8',
    category: 'Realistic Photos',
    title: 'Documentary Artisan Workshop',
    tag: 'Documentary',
    prompt:
      'Raw documentary photograph of a skilled leather craftsman working carefully over a worn wooden workbench bathed in warm directional side sunlight from a dusty workshop window. Tiny leather scraps, hand tools, focused expression, 35mm photojournalism lens, honest natural colors, zero staging polish, rich storytelling texture.',
    tip: 'Imperfections like dust specks, scuffs, and creased hands sell real photographic truth.',
  },
];

// Builder presets — thousands of real, clean custom prompt combinations
export const FLOW_BUILDER = {
  types: [
    'Product promo reel (9:16)',
    'Brand launch commercial (16:9)',
    'Talking-head founder video',
    'Fashion lookbook clip',
    'Food & restaurant sizzle reel',
    'Real estate showcase tour',
    'Motivational story opening',
    'Tech app showcase clip',
  ],
  cameras: [
    'Slow steady push-in',
    'Smooth 20° orbital pan around subject',
    'Locked-off 50mm tripod frame',
    'Gentle low-angle forward tracking shot',
    'Subtle natural handheld drift',
    'Slow crane rise reveal',
    'Crisp macro pull-back reveal',
  ],
  lightings: [
    'warm golden hour rim light',
    'soft diffused morning window daylight',
    'blue-hour twilight glow with warm accents',
    'moody studio key light with crisp shadows',
    'clean overcast natural daylight',
    'dramatic neon-free amber stage backlight',
  ],
  moods: [
    'calm luxury commercial pacing',
    'rich 35mm cinematic storytelling tone',
    'bright fresh modern social media energy',
    'quiet intimate documentary realism',
    'crisp sleek minimalist tech feel',
  ],
};

export const WEB_BUILDER = {
  siteTypes: [
    'Online course academy website',
    'Skincare & beauty e-commerce store',
    'Freelance designer portfolio',
    'Restaurant & lounge website with menu',
    'Real estate property listing site',
    'Church or conference event hub',
    'Consulting / agency booking site',
    'Digital product / template shop',
    'Barbershop / salon booking site',
    'Personal brand & coaching site',
  ],
  styles: [
    'dark navy & violet modern academy aesthetic',
    'warm cream minimalist editorial luxury',
    'bold crisp high-contrast monochrome + one accent',
    'clean bright trustworthy white & emerald corporate',
    'vibrant contemporary Afro-modern studio style',
    'sleek charcoal & amber architectural aesthetic',
  ],
  features: [
    'bank transfer checkout + WhatsApp receipt flow',
    'interactive pricing cards in Nigerian Naira (₦)',
    'searchable filterable catalog + preview modal',
    'student/client sign-in + private admin panel',
    'booking form + instant WhatsApp confirmation',
    'before-and-after showcase + testimonial cards',
  ],
  audiences: [
    'young Nigerian creators & freelancers',
    'busy small business owners',
    'luxury lifestyle shoppers',
    'working professionals upgrading skills',
    'international remote clients',
  ],
};

export const DESIGN_BUILDER = {
  assets: [
    'Modern brand logo mark',
    '4:5 Instagram promo flyer background',
    'Church / conference poster backdrop',
    '16:9 YouTube thumbnail scene',
    'Product packaging studio mockup',
    'Event ticket / VIP pass background',
    'Business card minimalist visual',
    'Podcast / music album cover art',
  ],
  styles: [
    'sleek flat vector minimalism',
    'bold luxury editorial',
    'clean glass & architectural geometry',
    'warm textured organic craft',
    'dramatic cinematic spotlight',
    'vibrant modern Afro-centric aesthetic',
  ],
  palettes: [
    'deep navy, crisp white, and warm gold',
    'rich charcoal, off-white, and soft amber',
    'deep purple, slate dark, and electric fuchsia',
    'warm sand, espresso brown, and ivory',
    'forest emerald, cream, and muted brass',
    'matte black, pure white, and crimson accent',
  ],
  spaces: [
    'wide uncluttered left side for headline text',
    'clean center-top margin for big title typography',
    'subtle dark bottom vignette for date & phone number',
    'centered blank label face ready for custom logo wrap',
  ],
};

export const PHOTO_BUILDER = {
  styles: [
    'Studio Editorial Portrait',
    'Candid Street Photography',
    'Executive Corporate Headshot',
    'Luxury Product Photography',
    'Architectural Daylight Shot',
    'Moody Monochrome Fine Art',
    'Golden Hour Fashion Lookbook',
    'Raw Documentary Photojournalism',
    'Minimalist Overhead Flat-Lay',
    'Cinematic Film Still',
  ],
  lenses: [
    '85mm f/1.8 portrait lens (creamy bokeh)',
    '50mm f/1.4 natural prime lens',
    '35mm anamorphic cinema lens',
    '24mm tilt-shift architectural lens',
    '90mm macro lens (crisp surface detail)',
  ],
  lightings: [
    'soft diffused daylight from a large side window',
    'warm golden hour sunlight with crisp rim glow',
    'clean overcast natural sky light',
    'dramatic single studio spotlight with deep shadows',
    'cool blue-hour twilight with warm interior glow',
    'gentle dappled leaf shadows across neutral backdrop',
  ],
  grades: [
    'Kodak Portra 400 warm natural film grain',
    'true-to-life muted magazine color grade',
    'rich silver-gelatin black and white contrast',
    'subtle cinema slate-blue and warm amber grade',
    'crisp airy commercial neutral tone',
  ],
};
