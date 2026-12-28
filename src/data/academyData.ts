import heroCreatorStudioImg from '../assets/images/hero_creator_studio_1798437807027.jpg';
import coursePromptImg from '../assets/images/course_prompt_engineering_1798437808461.jpg';
import showcaseArchImg from '../assets/images/showcase_image_architecture_1798437807379.jpg';
import courseBusinessImg from '../assets/images/course_business_studio_1798437808927.jpg';
import showcaseProductImg from '../assets/images/showcase_product_botanical_1798437807404.jpg';
import showcaseVideoImg from '../assets/images/showcase_video_cinematic_1798437807052.jpg';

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
  studentsCount: string;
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
};

export const STATS_STRIP = [
  { id: 'students', value: '50,000+', label: 'Active Students', icon: 'users' as const },
  { id: 'courses', value: '200+', label: 'Expert Courses', icon: 'book' as const },
  { id: 'certs', value: '15,000+', label: 'Certifications', icon: 'award' as const },
  { id: 'rating', value: '4.8', label: 'Average Rating', icon: 'star' as const },
];

export const OFFERING_FEATURES: OfferingFeature[] = [
  {
    id: 'tutorials',
    title: 'AI Tutorials & Lessons',
    description:
      'Step-by-step video lessons and guided exercises built around real creative and career projects, updated continuously.',
    meta: 'Beginner to Pro',
    href: '#courses',
    iconName: 'book',
  },
  {
    id: 'tools',
    title: 'AI Tools & Resources',
    description:
      'Honest comparisons, setup checklists, and curated resource packs covering leading writing, design, video, and automation tools.',
    meta: '60+ Reviewed Tools',
    href: '#resources',
    iconName: 'wrench',
  },
  {
    id: 'visual',
    title: 'AI Image & Video Creation',
    description:
      'Learn lighting direction, framing, product staging, and motion storyboarding to produce studio-quality visuals and video.',
    meta: 'Visual Studio Lab',
    href: '#visual-lab',
    iconName: 'film',
  },
  {
    id: 'prompts',
    title: 'Prompt Engineering Training',
    description:
      'Master structured prompting frameworks, constraints, examples, and review loops to get sharp, usable results on your first pass.',
    meta: '120+ Templates',
    href: '#resources',
    iconName: 'terminal',
  },
  {
    id: 'business',
    title: 'AI Business & Money-Making Skills',
    description:
      'Turn practical AI skills into freelance services, client retainers, automated agency offers, and digital product revenue.',
    meta: '3 Revenue Playbooks',
    href: '#about',
    iconName: 'briefcase',
  },
  {
    id: 'levels',
    title: 'Courses for Beginners & Professionals',
    description:
      'Start with zero jargon and clear foundations, or advance directly into production workflows, team training, and certifications.',
    meta: 'Verified Certificates',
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
    duration: '4 weeks',
    lessonCount: 16,
    instructor: 'Maya Chen',
    price: 2000,
    rating: '4.9',
    students: '18,400',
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
            duration: '12 min',
            summary: 'Match every creative or business task to the right AI tool immediately.',
          },
          {
            id: 'f-2',
            title: 'Building a lean creator workspace on a budget',
            duration: '15 min',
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
            duration: '18 min',
            summary: 'Keep your authentic voice using outline-first editing habits.',
          },
          {
            id: 'f-4',
            title: 'Fact-checking and quality review checklist',
            duration: '14 min',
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
    duration: '5 weeks',
    lessonCount: 22,
    instructor: 'David Okafor',
    price: 2000,
    rating: '4.8',
    students: '12,650',
    summary:
      'Master structured prompt architecture, role framing, few-shot examples, and constraint writing for writing, research, and planning.',
    outcome: 'Graduate with a reusable library of 30 tested prompt templates tailored to your work.',
    image: coursePromptImg,
    imageAlt: 'Organized creative desk with notebook, index cards, and laptop',
    modules: [
      {
        title: 'Five-Part Prompt Architecture',
        lessons: [
          {
            id: 'p-1',
            title: 'Role, goal, audience, format, and guardrails',
            duration: '16 min',
            summary: 'Eliminate vague answers with clean separation of instructions and data.',
          },
          {
            id: 'p-2',
            title: 'Using strong examples to lock style and tone',
            duration: '20 min',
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
            duration: '17 min',
            summary: 'Turn mediocre drafts into client-ready work in two short revisions.',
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
    duration: '6 weeks',
    lessonCount: 24,
    instructor: 'Elena Rostova',
    price: 2000,
    rating: '4.9',
    students: '9,820',
    summary:
      'Direct studio-grade imagery and cinematic short videos using camera language, natural lighting recipes, and cohesive storyboard sequences.',
    outcome: 'Produce a complete 6-shot commercial visual campaign combining stills and video clips.',
    image: showcaseArchImg,
    imageAlt: 'Minimalist concrete architectural pavilion over alpine water at blue hour',
    modules: [
      {
        title: 'Directing Still Imagery',
        lessons: [
          {
            id: 'v-1',
            title: 'Camera lenses, depth of field, and natural light',
            duration: '22 min',
            summary: 'Replace vague buzzwords with real cinematographer descriptions.',
          },
          {
            id: 'v-2',
            title: 'Staging commercial product scenes realistically',
            duration: '19 min',
            summary: 'Pair believable surface materials with directional studio shadows.',
          },
        ],
      },
      {
        title: 'Video Generation & Motion',
        lessons: [
          {
            id: 'v-3',
            title: 'Animating keyframes with steady camera movement',
            duration: '24 min',
            summary: 'Plan pans, push-ins, and atmospheric motion cleanly.',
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
    duration: '5 weeks',
    lessonCount: 18,
    instructor: 'Maya Chen',
    price: 2000,
    rating: '4.8',
    students: '7,410',
    summary:
      'Build real income streams with AI: package client services, price retainers, create digital products, and deliver fast, high-margin projects.',
    outcome: 'Launch a ready-to-sell offer page, rate card, and client delivery playbook.',
    image: courseBusinessImg,
    imageAlt: 'Two entrepreneurs reviewing storyboard prints and a laptop in a bright studio',
    modules: [
      {
        title: 'Packaging Profitable Offers',
        lessons: [
          {
            id: 'b-1',
            title: 'Selling business outcomes instead of tool lists',
            duration: '18 min',
            summary: 'Position speed, quality, and reliability so clients pay fairly.',
          },
          {
            id: 'b-2',
            title: 'Freelance sprints, retainers, and template stores',
            duration: '21 min',
            summary: 'Choose the revenue model matching your schedule and goals.',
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
    duration: '3 weeks',
    lessonCount: 12,
    instructor: 'Elena Rostova',
    price: 2000,
    rating: '4.8',
    students: '5,390',
    summary:
      'Create clean e-commerce product shots, lifestyle mockups, and social launch visuals without renting a physical photography studio.',
    outcome: 'Build a cohesive 10-image brand lookbook ready for online stores and ads.',
    image: showcaseProductImg,
    imageAlt: 'Smoked glass skincare bottle on pale limestone with soft window shadows',
    modules: [
      {
        title: 'Studio Product Staging',
        lessons: [
          {
            id: 'pv-1',
            title: 'Choosing textures, shadows, and clean backdrops',
            duration: '16 min',
            summary: 'Keep focus on the product with uncluttered editorial compositions.',
          },
        ],
      },
    ],
  },
  {
    id: 'video-storytelling',
    title: 'Cinematic AI Video & Storytelling',
    level: 'Professional',
    category: 'Tools & Resources',
    duration: '4 weeks',
    lessonCount: 15,
    instructor: 'David Okafor',
    price: 2000,
    rating: '4.7',
    students: '4,980',
    summary:
      'Combine keyframe generation, video direction, color grading, and automated audio editing to ship polished short films and client ads.',
    outcome: 'Edit and export a cohesive 60-second brand film with sound design and captions.',
    image: showcaseVideoImg,
    imageAlt: 'Hiker standing on a basalt ridge overlooking misty highlands at sunrise',
    modules: [
      {
        title: 'End-to-End Video Pipelines',
        lessons: [
          {
            id: 'vs-1',
            title: 'Maintaining visual continuity across multiple shots',
            duration: '20 min',
            summary: 'Match palette, light temperature, and grain from frame one to final cut.',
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
    role: 'Founder & Lead Educator',
    specialty: 'AI Foundations & Business Strategy',
    bio: 'Former product design director helping thousands of non-technical creators build practical AI workflows and profitable solo studios.',
    coursesCount: 14,
    studentsCount: '25,800+',
    initials: 'MC',
  },
  {
    id: 'inst-2',
    name: 'Elena Rostova',
    role: 'Creative Director',
    specialty: 'AI Image & Video Creation',
    bio: 'Commercial art director teaching lighting recipes, camera language, product staging, and cohesive short-form visual storytelling.',
    coursesCount: 11,
    studentsCount: '15,200+',
    initials: 'ER',
  },
  {
    id: 'inst-3',
    name: 'David Okafor',
    role: 'Principal Workflow Architect',
    specialty: 'Prompt Engineering & Automation',
    bio: 'Specializes in turning chaotic ad-hoc prompts into repeatable team systems, quality rubrics, and automated publishing pipelines.',
    coursesCount: 9,
    studentsCount: '17,600+',
    initials: 'DO',
  },
];

export const GRADUATE_TESTIMONIALS: GraduateTestimonial[] = [
  {
    id: 'gt-1',
    name: 'Hannah Lindholm',
    role: 'Founder',
    company: 'Northline Studio',
    quote:
      'The visual lighting lessons replaced days of rough mockups. I now pitch full product concepts in a single afternoon and retain three e-commerce clients.',
    result: '10 days → 24 hr turnaround',
  },
  {
    id: 'gt-2',
    name: 'Daniel Morales',
    role: 'Marketing Consultant',
    company: 'Clearpath Digital',
    quote:
      'Instead of random tips, the prompt engineering framework gave me a clear system I use for client briefs, ads, and weekly reporting every day.',
    result: '8+ hours saved weekly',
  },
  {
    id: 'gt-3',
    name: 'Mei-Ling Zhou',
    role: 'Independent Educator',
    company: 'Studio Fieldnotes',
    quote:
      'Using the business playbook, I packaged my own prompt templates and visual guides into a clean digital product that earned its first sales in week two.',
    result: '₦650,000+ in first 60 days',
  },
];
