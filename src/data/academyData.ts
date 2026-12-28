import heroCreatorStudioImg from '../assets/images/hero_creator_studio_1798437807027.jpg';
import coursePromptImg from '../assets/images/course_prompt_engineering_1798437808461.jpg';
import showcaseArchImg from '../assets/images/showcase_image_architecture_1798437807379.jpg';
import courseBusinessImg from '../assets/images/course_business_studio_1798437808927.jpg';
import showcaseProductImg from '../assets/images/showcase_product_botanical_1798437807404.jpg';
import showcaseVideoImg from '../assets/images/showcase_video_cinematic_1798437807052.jpg';
import courseWebsiteImg from '../assets/images/course_website_builder_1798468233706.jpg';
import courseGraphicImg from '../assets/images/course_graphic_design_1798468234456.jpg';
import coursePortraitImg from '../assets/images/course_realistic_portraits_1798468234836.jpg';
import courseAutomationImg from '../assets/images/course_social_automation_1798468235439.jpg';

export type SkillLevel = 'Beginner' | 'Intermediate' | 'Professional';

export interface LessonItem {
  id: string;
  title: string;
  duration: string;
  summary: string;
}

export interface CourseModule {
  title: string;
  lessons: LessonItem[];
}

export interface Course {
  id: string;
  title: string;
  level: SkillLevel;
  category:
    | 'AI Tutorials'
    | 'Image & Video'
    | 'Prompt Engineering'
    | 'Web & Design'
    | 'Tools & Resources'
    | 'AI Business';
  duration: string;
  lessonCount: number;
  instructor: string;
  price: number;
  rating: string;
  students: string;
  summary: string;
  outcome: string;
  image: string;
  imageAlt: string;
  modules: CourseModule[];
}

export interface OfferingFeature {
  id: string;
  title: string;
  description: string;
  meta: string;
  href: string;
  iconName: 'book' | 'wrench' | 'film' | 'terminal' | 'briefcase' | 'award';
}

export interface Instructor {
  id: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
  coursesCount: number;
  trackLabel: string;
  initials: string;
}

export interface VisualShowcaseItem {
  id: string;
  medium: 'AI Image' | 'AI Video Frame' | 'Commercial Visual';
  title: string;
  aspectRatio: string;
  image: string;
  imageAlt: string;
  workflowSummary: string;
  promptRecipe: string;
  motionNotes?: string;
}

export interface PromptExample {
  id: string;
  category: 'Writing' | 'Image' | 'Video' | 'Marketing';
  title: string;
  weakPrompt: string;
  strongPrompt: string;
  whyItWorks: string;
}

export interface ToolResource {
  id: string;
  name: string;
  category: string;
  pricing: string;
  summary: string;
  recommendedFor: string;
}

export interface GraduateTestimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  result: string;
}

export const PAYMENT_INFO = {
  amount: 2000,
  formattedAmount: '₦2,000',
  planName: 'All-Access Pass',
  description: 'One-time payment to unlock and learn every course on AI Creator Academy.',
  bankName: 'OPay',
  accountNumber: '7076823346',
  accountName: 'Arthur Prince Israel',
  // Update this to your preferred WhatsApp number (international format, no + or spaces)
  whatsappNumber: '2347076823346',
  // Update this to your preferred receipt email
  supportEmail: 'princearthurisrael@gmail.com',
  // Short public share link for students
  siteUrl: 'https://tinyurl.com/ai-creator-academy',
};

export const STATS_STRIP = [
  { id: 'courses', value: '10', label: 'Structured Courses', icon: 'book' as const },
  { id: 'lessons', value: '40', label: 'Full Written Lessons', icon: 'award' as const },
  { id: 'prompts', value: '32+', label: 'Curated Prompts & Builder', icon: 'star' as const },
  { id: 'price', value: '₦2,000', label: 'One-Time All-Access', icon: 'users' as const },
];

export const OFFERING_FEATURES: OfferingFeature[] = [
  {
    id: 'tutorials',
    title: 'AI Tutorials & Lessons',
    description:
      '40 step-by-step written lessons with hands-on exercises, pro tips, and copy-ready prompts built around real projects.',
    meta: '40 Full Lessons',
    href: '#courses',
    iconName: 'book',
  },
  {
    id: 'tools',
    title: 'AI Tools & Resources',
    description:
      'Practical setup notes covering Google Flow, Gemini, Imagen visual studio, and simple automation workflows.',
    meta: '4 Core Tools',
    href: '#resources',
    iconName: 'wrench',
  },
  {
    id: 'visual',
    title: 'AI Image & Video Creation',
    description:
      'Step-by-step Google Flow video workflow, lighting direction, product staging, and realistic photography prompts.',
    meta: 'Includes Google Flow Guide',
    href: '#prompt-vault',
    iconName: 'film',
  },
  {
    id: 'prompts',
    title: 'Prompt Engineering & Vault',
    description:
      'Learn the 5-part prompt formula and use our searchable Prompt Vault + Custom Builder with downloadable .txt packs.',
    meta: '32 Packs + Live Builder',
    href: '#prompt-vault',
    iconName: 'terminal',
  },
  {
    id: 'business',
    title: 'AI Business & Money-Making Skills',
    description:
      'Practical guidance for packaging freelance offers, finding clients on WhatsApp, pricing in Naira, and setting clear terms.',
    meta: 'Client Pitch Templates',
    href: '#about',
    iconName: 'briefcase',
  },
  {
    id: 'levels',
    title: 'Courses for Beginners & Professionals',
    description:
      'Start with plain-English foundations, then move directly into websites, brand design, realistic photography, Google Flow, and automation.',
    meta: '10 Learning Tracks',
    href: '#courses',
    iconName: 'award',
  },
];

export const COURSES: Course[] = [
  {
    id: 'ai-foundations',
    title: 'AI Foundations for Beginners',
    level: 'Beginner',
    category: 'AI Tutorials',
    duration: 'Self-paced',
    lessonCount: 4,
    instructor: 'Maya Chen',
    price: 2000,
    rating: 'Written Guide',
    students: '4 full lessons + prompts',
    summary:
      'A clear, practical starting point covering modern AI tools, daily productivity workflows, and completing your first three creative projects.',
    outcome: 'Build a personal AI toolkit, research brief, and repeatable weekly content workflow.',
    image: heroCreatorStudioImg,
    imageAlt: 'Creative director working at a minimalist desk with AI visual tools',
    modules: [
      {
        title: 'Understanding AI Models Plainly',
        lessons: [
          {
            id: 'f-1',
            title: 'Text, image, video, and audio tools explained',
            duration: '10 min read',
            summary: 'Match every creative or business task to the right AI tool immediately.',
          },
          {
            id: 'f-2',
            title: 'Building a lean creator workspace on a budget',
            duration: '10 min read',
            summary: 'Pick three dependable tools instead of juggling twenty subscriptions.',
          },
        ],
      },
      {
        title: 'Hands-On First Projects',
        lessons: [
          {
            id: 'f-3',
            title: 'Drafting clear articles, emails, and outlines',
            duration: '12 min read',
            summary: 'Keep your authentic voice using outline-first editing habits.',
          },
          {
            id: 'f-4',
            title: 'Fact-checking and quality review checklist',
            duration: '10 min read',
            summary: 'Verify every output before sharing it with clients or audiences.',
          },
        ],
      },
    ],
  },
  {
    id: 'prompt-mastery',
    title: 'Prompt Engineering Masterclass',
    level: 'Intermediate',
    category: 'Prompt Engineering',
    duration: 'Self-paced',
    lessonCount: 4,
    instructor: 'David Okafor',
    price: 2000,
    rating: 'Written Guide',
    students: '4 full lessons + prompts',
    summary:
      'Master structured prompt architecture, role framing, few-shot examples, and reusable prompt banks for writing, design, and planning.',
    outcome: 'Build a reusable library of tested prompt templates tailored to your work.',
    image: coursePromptImg,
    imageAlt: 'Organized creative desk with notebook, index cards, and laptop',
    modules: [
      {
        title: 'Five-Part Prompt Architecture',
        lessons: [
          {
            id: 'p-1',
            title: 'Role, goal, audience, format, and guardrails',
            duration: '12 min read',
            summary: 'Eliminate vague answers with clean separation of instructions and data.',
          },
          {
            id: 'p-2',
            title: 'Using strong examples to lock style and tone',
            duration: '12 min read',
            summary: 'Guide outputs precisely with two real samples instead of long adjectives.',
          },
        ],
      },
      {
        title: 'Testing & Prompt Libraries',
        lessons: [
          {
            id: 'p-3',
            title: 'Iterative critique and tightening edge cases',
            duration: '10 min read',
            summary: 'Turn mediocre drafts into client-ready work in two short revisions.',
          },
          {
            id: 'p-4',
            title: 'Building a reusable prompt bank for daily work',
            duration: '10 min read',
            summary: 'Organize and tag your proven prompts so they are ready in seconds.',
          },
        ],
      },
    ],
  },
  {
    id: 'visual-creation',
    title: 'AI Image & Video Creation Studio',
    level: 'Intermediate',
    category: 'Image & Video',
    duration: 'Self-paced',
    lessonCount: 4,
    instructor: 'Elena Rostova',
    price: 2000,
    rating: 'Written Guide',
    students: '4 full lessons + prompts',
    summary:
      'Direct studio-grade imagery and smooth short videos using camera language, natural lighting recipes, and color-consistency habits.',
    outcome: 'Produce realistic stills and cohesive short commercial clips with clean consistency.',
    image: showcaseArchImg,
    imageAlt: 'Minimalist concrete architectural pavilion over alpine water at blue hour',
    modules: [
      {
        title: 'Directing Still Imagery',
        lessons: [
          {
            id: 'v-1',
            title: 'Camera lenses, depth of field, and natural light',
            duration: '15 min read',
            summary: 'Replace vague buzzwords with real cinematographer descriptions.',
          },
          {
            id: 'v-2',
            title: 'Staging commercial product scenes realistically',
            duration: '12 min read',
            summary: 'Pair believable surface materials with directional studio shadows.',
          },
        ],
      },
      {
        title: 'Video Generation & Consistency',
        lessons: [
          {
            id: 'v-3',
            title: 'Animating keyframes with steady camera movement',
            duration: '12 min read',
            summary: 'Plan pans, push-ins, and atmospheric motion cleanly in Google Flow.',
          },
          {
            id: 'v-4',
            title: 'Color grading, consistency & removing AI flaws',
            duration: '12 min read',
            summary: 'Lock matching tone across shots and catch subtle visual defects.',
          },
        ],
      },
    ],
  },
  {
    id: 'ai-business',
    title: 'AI Business & Freelancing Blueprint',
    level: 'Professional',
    category: 'AI Business',
    duration: 'Self-paced',
    lessonCount: 4,
    instructor: 'Maya Chen',
    price: 2000,
    rating: 'Written Guide',
    students: '4 full lessons + prompts',
    summary:
      'Package client services in Naira, land your first clients on WhatsApp & Instagram, price retainers fairly, and deliver cleanly.',
    outcome: 'Launch a clear service offer, outreach pitch, rate card, and delivery workflow.',
    image: courseBusinessImg,
    imageAlt: 'Two entrepreneurs reviewing storyboard prints and a laptop in a bright studio',
    modules: [
      {
        title: 'Packaging Profitable Offers',
        lessons: [
          {
            id: 'b-1',
            title: 'Selling business outcomes instead of tool lists',
            duration: '12 min read',
            summary: 'Position speed, quality, and reliability so clients pay fairly.',
          },
          {
            id: 'b-2',
            title: 'Freelance sprints, retainers, and template stores',
            duration: '12 min read',
            summary: 'Choose the revenue model matching your schedule and goals.',
          },
        ],
      },
      {
        title: 'Winning & Managing Clients',
        lessons: [
          {
            id: 'b-3',
            title: 'Finding your first 5 clients on WhatsApp & Instagram',
            duration: '14 min read',
            summary: 'Lead with clean sample visuals and polite, direct outreach messages.',
          },
          {
            id: 'b-4',
            title: 'Deposits, revision limits & clean client delivery',
            duration: '10 min read',
            summary: 'Protect your time with crisp pricing terms and full-resolution delivery.',
          },
        ],
      },
    ],
  },
  {
    id: 'product-visuals',
    title: 'Commercial Product Visuals with AI',
    level: 'Beginner',
    category: 'Image & Video',
    duration: 'Self-paced',
    lessonCount: 4,
    instructor: 'Elena Rostova',
    price: 2000,
    rating: 'Written Guide',
    students: '4 full lessons + prompts',
    summary:
      'Create clean e-commerce product shots, multi-format ads, and sharp logo/price graphics without renting a photography studio.',
    outcome: 'Build a cohesive brand lookbook and social ad pack ready for online stores.',
    image: showcaseProductImg,
    imageAlt: 'Smoked glass skincare bottle on pale limestone with soft window shadows',
    modules: [
      {
        title: 'Studio Product Staging',
        lessons: [
          {
            id: 'pv-1',
            title: 'Building a 10-shot lookbook without a studio',
            duration: '12 min read',
            summary: 'Keep focus on the product with uncluttered editorial compositions.',
          },
          {
            id: 'pv-2',
            title: 'Backgrounds, props & shadow recipes that look real',
            duration: '12 min read',
            summary: 'Ground every bottle and box cleanly with realistic contact shadows.',
          },
        ],
      },
      {
        title: 'Ready-to-Post Ad Formats',
        lessons: [
          {
            id: 'pv-3',
            title: 'Turning one product photo into 5 ad formats',
            duration: '10 min read',
            summary: 'Repurpose hero visuals cleanly for 1:1, 4:5, 9:16, and 16:9.',
          },
          {
            id: 'pv-4',
            title: 'Adding sharp text & brand logos in Canva or Figma',
            duration: '10 min read',
            summary: 'Finish ads cleanly with crisp spelling, readable pricing, and CTAs.',
          },
        ],
      },
    ],
  },
  {
    id: 'video-storytelling',
    title: 'Google Flow & Cinematic AI Video',
    level: 'Professional',
    category: 'Tools & Resources',
    duration: 'Self-paced',
    lessonCount: 4,
    instructor: 'David Okafor',
    price: 2000,
    rating: 'Written Guide',
    students: '4 full lessons + prompts',
    summary:
      'Master Google Flow (Veo) step by step: storyboard shots, lock consistent characters with Ingredients, chain clips in Scenebuilder, and edit 1080p reels.',
    outcome: 'Plan, generate, stitch, and caption a cohesive multi-shot promo video.',
    image: showcaseVideoImg,
    imageAlt: 'Hiker standing on a basalt ridge overlooking misty highlands at sunrise',
    modules: [
      {
        title: 'Google Flow Step-by-Step',
        lessons: [
          {
            id: 'vs-1',
            title: 'Full Google Flow workflow from script to export',
            duration: '15 min read',
            summary: 'Step-by-step guide covering Text, Frames, Ingredients, and Scenebuilder.',
          },
          {
            id: 'vs-2',
            title: 'Consistent characters with Ingredients-to-Video',
            duration: '12 min read',
            summary: 'Keep faces, outfits, and products locked cleanly across multiple clips.',
          },
        ],
      },
      {
        title: 'Editing & Sound Finishing',
        lessons: [
          {
            id: 'vs-3',
            title: 'Camera moves, sound cues & Scenebuilder pacing',
            duration: '12 min read',
            summary: 'Chain smooth clips with grounded ambient audio cues and clean cuts.',
          },
          {
            id: 'vs-4',
            title: 'Final editing, captions & crisp 1080p export',
            duration: '12 min read',
            summary: 'Finish reels cleanly in CapCut with voiceover, subtitles, and end-cards.',
          },
        ],
      },
    ],
  },
  {
    id: 'ai-websites',
    title: 'AI Website Building (No-Code & Prompts)',
    level: 'Beginner',
    category: 'Web & Design',
    duration: 'Self-paced',
    lessonCount: 4,
    instructor: 'David Okafor',
    price: 2000,
    rating: 'Written Guide',
    students: '4 full lessons + prompts',
    summary:
      'Plan, write, prompt, and launch clean mobile-first business and portfolio websites without memorizing complex code.',
    outcome: 'Ship a fast, trustworthy website with WhatsApp preview tags and working CTAs.',
    image: courseWebsiteImg,
    imageAlt: 'Laptop displaying a minimalist website wireframe beside a grid sketchbook on a walnut desk',
    modules: [
      {
        title: 'Planning & Conversion Copy',
        lessons: [
          {
            id: 'web-1',
            title: 'Planning a 5-section mobile-first website',
            duration: '12 min read',
            summary: 'Structure every section around one clear visitor action before building.',
          },
          {
            id: 'web-2',
            title: 'Writing clear headlines, offers & FAQ copy',
            duration: '12 min read',
            summary: 'Build instant trust on phone screens with short, honest words.',
          },
        ],
      },
      {
        title: 'Building & Launching Live',
        lessons: [
          {
            id: 'web-3',
            title: 'Building responsive layouts with AI prompts',
            duration: '15 min read',
            summary: 'Turn your outline into a polished, mobile-checked website cleanly.',
          },
          {
            id: 'web-4',
            title: 'Publishing, custom links & WhatsApp previews',
            duration: '10 min read',
            summary: 'Run a 12-point QA check and share a sharp preview link everywhere.',
          },
        ],
      },
    ],
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design & Brand Kits with AI',
    level: 'Beginner',
    category: 'Web & Design',
    duration: 'Self-paced',
    lessonCount: 4,
    instructor: 'Elena Rostova',
    price: 2000,
    rating: 'Written Guide',
    students: '4 full lessons + prompts',
    summary:
      'Design cohesive color kits, clean flyer backdrops, Instagram carousels, and editable client Canva packs that look studio-made.',
    outcome: 'Build a reusable brand identity kit and polished social media flyer system.',
    image: courseGraphicImg,
    imageAlt: 'Minimalist graphic design swatch cards in violet, slate, and alabaster on dark stone desk',
    modules: [
      {
        title: 'Brand Identity & Visual Assets',
        lessons: [
          {
            id: 'gd-1',
            title: 'Creating a 60-30-10 brand kit & font pairing',
            duration: '12 min read',
            summary: 'Lock consistent colors and readable typography across every post.',
          },
          {
            id: 'gd-2',
            title: 'Generating flyer backgrounds with clean text space',
            duration: '12 min read',
            summary: 'Prompt balanced negative space with zero garbled AI letters.',
          },
        ],
      },
      {
        title: 'Social Graphics & Client Packs',
        lessons: [
          {
            id: 'gd-3',
            title: 'High-converting carousels & WhatsApp flyers',
            duration: '12 min read',
            summary: 'Apply size hierarchy and safe zones for crisp mobile reading.',
          },
          {
            id: 'gd-4',
            title: 'Logo concepts, print PDFs & client handoff',
            duration: '10 min read',
            summary: 'Deliver vector-clean files and editable Canva templates smoothly.',
          },
        ],
      },
    ],
  },
  {
    id: 'realistic-photos',
    title: 'Realistic AI Photography & Portraits',
    level: 'Intermediate',
    category: 'Image & Video',
    duration: 'Self-paced',
    lessonCount: 4,
    instructor: 'Elena Rostova',
    price: 2000,
    rating: 'Written Guide',
    students: '4 full lessons + prompts',
    summary:
      'Eliminate plastic CGI skin and master natural window lighting, real camera lenses, cultural portraits, and clean retouching.',
    outcome: 'Produce lifelike editorial, corporate, and lifestyle portraits across styles.',
    image: coursePortraitImg,
    imageAlt: 'Minimalist photography studio with mirrorless 85mm camera and diffused softbox light',
    modules: [
      {
        title: 'Realism & Lighting Direction',
        lessons: [
          {
            id: 'rp-1',
            title: 'Replacing buzzwords with real camera optics',
            duration: '12 min read',
            summary: 'Prompt authentic skin texture, pores, catchlights, and natural light.',
          },
          {
            id: 'rp-2',
            title: 'Studio, corporate, street & B&W portrait recipes',
            duration: '14 min read',
            summary: 'Switch lighting and color mood reliably across client styles.',
          },
        ],
      },
      {
        title: 'Authentic Styling & Retouching',
        lessons: [
          {
            id: 'rp-3',
            title: 'Authentic African & global lifestyle photography',
            duration: '12 min read',
            summary: 'Direct accurate fabrics, undertones, sunlight, and real locations.',
          },
          {
            id: 'rp-4',
            title: 'Spot-fixing flaws & mobile Lightroom grading',
            duration: '10 min read',
            summary: 'Audit hands and eyes at 100% zoom and add cohesive film grain.',
          },
        ],
      },
    ],
  },
  {
    id: 'content-automation',
    title: 'Content Systems, Reels & AI Automation',
    level: 'Professional',
    category: 'AI Business',
    duration: 'Self-paced',
    lessonCount: 4,
    instructor: 'Maya Chen',
    price: 2000,
    rating: 'Written Guide',
    students: '4 full lessons + prompts',
    summary:
      'Batch a month of content in one hour, repurpose 1 idea into 7 posts, automate drafts in Make.com, and track sales metrics.',
    outcome: 'Run a calm weekly publishing and inquiry-drafting workflow without burnout.',
    image: courseAutomationImg,
    imageAlt: 'Creator desk with smartphone tripod, microphone, laptop, and content calendar in daylight',
    modules: [
      {
        title: 'Batching & Repurposing Systems',
        lessons: [
          {
            id: 'auto-1',
            title: 'Planning 30 days of Teach, Show & Offer posts',
            duration: '12 min read',
            summary: 'Turn real buyer questions into a balanced monthly calendar.',
          },
          {
            id: 'auto-2',
            title: 'Turning 1 core idea into 7 platform formats',
            duration: '12 min read',
            summary: 'Create Reels, carousels, Status teasers, and captions in one sitting.',
          },
        ],
      },
      {
        title: 'Automation & Growth Tracking',
        lessons: [
          {
            id: 'auto-3',
            title: 'No-code intake & draft workflows in Make.com',
            duration: '15 min read',
            summary: 'Save inquiries and draft replies automatically with human approval.',
          },
          {
            id: 'auto-4',
            title: 'Tracking the 4 metrics that drive real orders',
            duration: '10 min read',
            summary: 'Review clicks, inquiries, and top hooks every 30 days.',
          },
        ],
      },
    ],
  },
];

export const VISUAL_SHOWCASE: VisualShowcaseItem[] = [
  {
    id: 'alpine-pavilion',
    medium: 'AI Image',
    title: 'Architectural Concept Study',
    aspectRatio: '4:3',
    image: showcaseArchImg,
    imageAlt: 'Minimalist brushed concrete pavilion beside still alpine water during blue hour',
    workflowSummary:
      'Concrete material cues, blue-hour lighting, and calm water reflections create an architectural photograph fit for client pitch decks.',
    promptRecipe:
      'Minimalist brushed concrete pavilion beside still mirror-like alpine water during blue hour twilight, soft low mist drifting across pine shoreline, warm interior glow balancing cool slate sky, architectural photography, 24mm lens, crisp geometric reflections, no text.',
  },
  {
    id: 'volcanic-ridge',
    medium: 'AI Video Frame',
    title: 'Highland Sunrise Motion Study',
    aspectRatio: '16:9',
    image: showcaseVideoImg,
    imageAlt: 'Lone hiker on basalt ridge overlooking misty volcanic highlands at sunrise',
    workflowSummary:
      'Designed as a clean keyframe still, then animated with a slow forward dolly camera move and gentle valley mist drift.',
    promptRecipe:
      '35mm anamorphic film still of a lone hiker standing on a dark basalt ridge overlooking misty northern volcanic highlands at golden sunrise, soft volumetric fog drifting across the valley, golden rim light on clouds, muted slate blue and amber grade.',
    motionNotes:
      'Slow 4% camera push-in over 6 seconds while valley fog drifts left to right; hold final frame 1.5s for clean cut.',
  },
  {
    id: 'botanical-serum',
    medium: 'Commercial Visual',
    title: 'Minimalist Product Staging',
    aspectRatio: '4:3',
    image: showcaseProductImg,
    imageAlt: 'Dark smoked-glass skincare dropper bottle on pale gray limestone with window shadows',
    workflowSummary:
      'Shows how natural limestone surface texture and crisp window shadows elevate AI product visuals for e-commerce brands.',
    promptRecipe:
      'Commercial studio product photograph of a minimalist dark smoked-glass dropper bottle resting on smooth pale gray limestone slab, diffused side daylight casting window mullion shadows on alabaster backdrop, 85mm lens, shallow depth of field, no labels.',
  },
];

export const PROMPT_EXAMPLES: PromptExample[] = [
  {
    id: 'pe-writing',
    category: 'Writing',
    title: 'Editorial Article Outline',
    weakPrompt: 'Write an article outline about using AI for small businesses.',
    strongPrompt:
      'Act as an experienced business editor. Create a 5-section article outline for solo designers adopting AI tools to save time. Include one practical takeaway per section and note where I should insert a real client example. Avoid buzzwords and introductory fluff.',
    whyItWorks:
      'Names the exact reader, sets the structure length, bans clichés, and leaves room for authentic personal stories.',
  },
  {
    id: 'pe-image',
    category: 'Image',
    title: 'Studio Product Photography',
    weakPrompt: 'Make a cool photorealistic skincare bottle photo.',
    strongPrompt:
      'Commercial studio photograph of a smoked-glass dropper bottle resting on pale gray limestone, crisp side daylight casting window shadows across an off-white wall, 85mm lens, shallow depth of field, clean natural glass refraction, no text.',
    whyItWorks:
      'Describes real surface materials, light direction, and camera optics instead of vague words like "cool" or "ultra HD".',
  },
  {
    id: 'pe-video',
    category: 'Video',
    title: 'Short Cinematic Shot',
    weakPrompt: 'Drone video of a hiker on a mountain at sunrise.',
    strongPrompt:
      'Starting from the attached keyframe, perform a slow steady forward push-in over 6 seconds. Keep the hiker grounded on the basalt ridge while low mist drifts smoothly left to right across the valley. Preserve golden rim lighting and 35mm film grain.',
    whyItWorks:
      'Limits the clip to one camera move and one environmental motion so the final video stays stable and natural.',
  },
  {
    id: 'pe-marketing',
    category: 'Marketing',
    title: 'Clear Website Headline',
    weakPrompt: 'Write catchy headlines for my AI academy website.',
    strongPrompt:
      'Write 3 landing page headlines under 8 words for beginners who want practical AI skills for work and freelancing. Follow with one plain two-sentence subheadline explaining the outcome. Ban words like unlock, empower, revolutionary, and supercharge.',
    whyItWorks:
      'Tight length constraints and banned clichés produce crisp, trustworthy copy immediately.',
  },
];

export const TOOL_RESOURCES: ToolResource[] = [
  {
    id: 't-1',
    name: 'Gemini Studio & Workspace',
    category: 'Writing & Research',
    pricing: 'Free tier · Pro ₦30,000/mo',
    summary: 'Draft articles, summarize long PDFs, compare briefs, and iterate on structured prompts.',
    recommendedFor: 'Beginners & Daily Workflows',
  },
  {
    id: 't-2',
    name: 'Imagen Visual Studio',
    category: 'Image Creation',
    pricing: 'Usage-based / Included',
    summary: 'Produce natural product photography, architectural studies, and brand moodboards.',
    recommendedFor: 'Designers & Marketers',
  },
  {
    id: 't-3',
    name: 'Google Flow (Veo) Video',
    category: 'Video Creation',
    pricing: 'Included w/ AI Plan',
    summary: 'Turn scripts, frames, and reference ingredients into multi-shot cinema clips in Scenebuilder (labs.google/flow).',
    recommendedFor: 'Creators & Filmmakers',
  },
  {
    id: 't-4',
    name: 'Make & Automation Flows',
    category: 'Automation',
    pricing: 'Free starter · From ₦14,000/mo',
    summary: 'Connect intake forms, content drafts, and publishing steps with human review pauses.',
    recommendedFor: 'Freelancers & Teams',
  },
];

export const INSTRUCTORS: Instructor[] = [
  {
    id: 'inst-1',
    name: 'Maya Chen',
    role: 'Curriculum Track Lead',
    specialty: 'AI Foundations, Business & Automation',
    bio: 'Designs practical beginner workflows, content calendars, no-code draft automations, client pitch scripts, and Naira pricing guides.',
    coursesCount: 3,
    trackLabel: '12 written lessons',
    initials: 'MC',
  },
  {
    id: 'inst-2',
    name: 'Elena Rostova',
    role: 'Visual Direction Lead',
    specialty: 'AI Photography, Design & Product Visuals',
    bio: 'Crafts camera-lens recipes, natural lighting guides, realistic portraits, brand kits, flyer layouts, and product lookbook frameworks.',
    coursesCount: 4,
    trackLabel: '16 written lessons',
    initials: 'ER',
  },
  {
    id: 'inst-3',
    name: 'David Okafor',
    role: 'Workflow, Web & Video Lead',
    specialty: 'Prompts, AI Websites & Google Flow',
    bio: 'Structures reusable 5-part prompt architectures, mobile-first website workflows, Google Flow video pipelines, and editing checklists.',
    coursesCount: 3,
    trackLabel: '12 written lessons',
    initials: 'DO',
  },
];

export const PROJECT_OUTCOMES: GraduateTestimonial[] = [
  {
    id: 'po-1',
    name: 'Product Lookbook Pack',
    role: 'Visual Track',
    company: 'Commercial Product Visuals',
    quote:
      'Generate studio-lit skincare, fashion, food, or gadget shots with matching surfaces, contact shadows, and clean negative space ready for Canva ads.',
    result: 'Project 01 · E-Commerce & Ads',
  },
  {
    id: 'po-2',
    name: '30-Second Flow Promo',
    role: 'Video Track',
    company: 'Google Flow & AI Video',
    quote:
      'Storyboard 4–6 shots, lock character appearance with Ingredients-to-Video, stitch clips in Scenebuilder, and export crisp 1080p captioned reels.',
    result: 'Project 02 · Short-Form Video',
  },
  {
    id: 'po-3',
    name: 'Client Offer & Rate Card',
    role: 'Business Track',
    company: 'AI Business Blueprint',
    quote:
      'Package your creative skills in Nigerian Naira, pitch local brands politely on WhatsApp with sample visuals, and deliver professionally with clear terms.',
    result: 'Project 03 · Freelance Launch',
  },
];
