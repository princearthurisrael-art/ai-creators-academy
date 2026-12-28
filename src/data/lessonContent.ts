export interface LessonPrompt {
  title: string;
  prompt: string;
}

export interface FullLessonDetail {
  goal: string;
  steps: string[];
  exercise: string;
  proTip: string;
  prompts: LessonPrompt[];
}

export const FULL_LESSON_DETAILS: Record<string, FullLessonDetail> = {
  'f-1': {
    goal: 'Know immediately which AI tool to open for writing, images, video, audio, or business automation.',
    steps: [
      'List your 5 most common weekly tasks (e.g., social posts, client emails, product photos, short videos, planning).',
      'Group each task by output type: Text (Gemini / ChatGPT), Image (Imagen / Midjourney / Whisk), Video (Google Flow / Veo), or Automation (Make / Zapier).',
      'Test ONE real task in the matching tool using plain English before paying for any extra subscription.',
      'Save your best result inside a simple folder called "AI Wins" so you can reuse the exact prompt later.',
    ],
    exercise:
      'Pick one task you normally spend 30 minutes on this week. Run it in the matching AI tool and compare the time saved.',
    proTip:
      'Master 3 dependable tools deeply instead of signing up for 20 apps you never open.',
    prompts: [
      {
        title: 'Task-to-Tool Planner',
        prompt:
          'Act as a practical AI workflow advisor. Here are 5 tasks I do every week: [paste tasks]. For each task, recommend the simplest free-tier AI tool type (text, image, video, or audio), one exact first prompt to run, and how to review the result for quality.',
      },
      {
        title: 'Beginner AI Glossary Helper',
        prompt:
          'Explain the difference between AI text generators, image generators, video generators (like Google Flow), and automation tools in simple everyday English using one real example for a small business owner.',
      },
    ],
  },
  'f-2': {
    goal: 'Set up a clean, low-cost AI workspace that works fast on your phone or laptop.',
    steps: [
      'Create one Google account dedicated to your creative work, prompts, and client files.',
      'Create a Drive folder named "AI Creator Workspace" with 4 subfolders: Prompts, Visuals, Videos, and Client Projects.',
      'Bookmark your 3 core tools: Gemini (writing & research), Image Studio / Whisk (photos & graphics), and Google Flow (video).',
      'Keep a single Google Doc called "Master Prompt Bank" so every winning prompt is one tap away on your phone.',
    ],
    exercise:
      'Build the 4 folders above and paste 3 prompts from the Prompt Vault into your Master Prompt Bank.',
    proTip:
      'Organize by client or project name, not by tool name—you will find assets 5x faster.',
    prompts: [
      {
        title: 'Lean Toolkit Budget Check',
        prompt:
          'I am a beginner creator in Nigeria working mostly from my [phone/laptop] with a monthly tool budget of [₦0 / ₦15,000 / ₦30,000]. Build me a lean AI creator toolkit with free alternatives for writing, graphic design, photo realism, and video creation.',
      },
      {
        title: 'Weekly Creator Schedule',
        prompt:
          'Design a realistic 5-day content and learning schedule (45 minutes per day) for a beginner learning AI writing, image generation, and video editing while keeping a full-time job.',
      },
    ],
  },
  'f-3': {
    goal: 'Write clear articles, emails, and scripts that still sound like you—never robotic.',
    steps: [
      'Start with an outline request before asking for the full draft.',
      'Share 1 short paragraph of your own writing so the tool matches your natural tone.',
      'Specify who is reading it, the exact length, and banned cliché words.',
      'Read the draft out loud and replace stiff sentences with plain words you actually say.',
    ],
    exercise:
      'Draft one email or social post using the outline-first prompt below and rewrite 2 sentences in your own voice.',
    proTip:
      'Ban overused filler words ("delve", "unlock", "game-changer", "revolutionize") for cleaner, human copy.',
    prompts: [
      {
        title: 'Outline-First Content Draft',
        prompt:
          'Create a clear 5-point outline for a post teaching [topic] to [target audience]. Keep the tone warm, direct, and practical. After the outline, wait for my approval before writing the full draft. Ban clichés like "game-changer", "unlock", and "delve".',
      },
      {
        title: 'Voice-Matched Client Email',
        prompt:
          'Write a concise client email (under 110 words) about [update/offer]. Match the friendly, direct tone of this sample sentence: "[paste a sentence you wrote]". End with one clear question the client can reply to in 10 seconds.',
      },
    ],
  },
  'f-4': {
    goal: 'Spot AI mistakes, weak visuals, and inaccurate claims before publishing or sending to clients.',
    steps: [
      'Check every name, date, price, phone number, and statistic against a real source.',
      'Zoom into generated images for hands, eyes, logos, and readable text spelling.',
      'Watch generated video clips frame-by-frame for flickering faces, warped objects, or floating feet.',
      'Ask the AI tool to critique its own output against your checklist before final export.',
    ],
    exercise:
      'Run the Quality Review Prompt below on your most recent draft or caption before posting.',
    proTip:
      'Fast creators get hired; reliable creators who check their work get kept on monthly retainers.',
    prompts: [
      {
        title: 'Pre-Publish Fact & Clarity Audit',
        prompt:
          'Act as a strict senior editor. Review the text below and list: (1) any claim that needs manual fact-checking, (2) vague or robotic sentences, (3) spelling or tone issues, and (4) a tighter, clearer rewrite.\n\n[Paste draft]',
      },
      {
        title: 'Image Artifact Inspection Guide',
        prompt:
          'Give me a 10-point visual quality checklist for inspecting an AI-generated commercial product photo before delivering it to a paying e-commerce client.',
      },
    ],
  },
  'p-1': {
    goal: 'Use the 5-part Academy Prompt Formula (Role + Goal + Audience + Format + Guardrails) to get sharp answers on the first try.',
    steps: [
      'ROLE: Tell the AI who it should act as (e.g., "Act as a senior brand copywriter").',
      'GOAL: State the exact deliverable in one clear sentence.',
      'AUDIENCE: Name who will read, watch, or buy from this result.',
      'FORMAT: Request bullets, a table, a 60-second script, JSON, or exact word count.',
      'GUARDRAILS: State what to avoid (buzzwords, assumptions, extra fluff, missing pricing).',
    ],
    exercise:
      'Rewrite one weak 1-sentence prompt into the 5-part structure and compare the two outputs side by side.',
    proTip:
      'Separating instructions from raw data using triple quotes or clear labels drastically improves accuracy.',
    prompts: [
      {
        title: 'Universal 5-Part Prompt Upgrade',
        prompt:
          'Act as a prompt engineering coach. Upgrade my weak prompt below into the 5-part formula (Role, Goal, Audience, Format, Guardrails) and give me 2 variations: one for speed and one for maximum detail.\n\nWeak prompt: "[paste prompt]"',
      },
      {
        title: 'Structured Decision Brief',
        prompt:
          'Act as a business strategist. Compare [Option A] vs [Option B] for a solo creator starting with [budget]. Format as a 4-column table (Option, Pros, Risks, Best For) and finish with one honest recommendation.',
      },
    ],
  },
  'p-2': {
    goal: 'Lock consistent brand voice, visual mood, or output structure using 2 real examples.',
    steps: [
      'Collect 2 short examples of the exact quality or style you want to replicate.',
      'Label them clearly as Example 1 and Example 2 inside your prompt.',
      'Instruct the AI: "Match the pacing, clarity, and structure of these examples without copying their facts."',
      'Save the final prompt template with [brackets] where you swap in new topics each week.',
    ],
    exercise:
      'Create a reusable caption template using 2 high-performing posts from your niche.',
    proTip:
      'Two concrete examples beat 100 adjectives like "professional, engaging, creative, and authentic".',
    prompts: [
      {
        title: 'Few-Shot Brand Voice Cloner',
        prompt:
          'Study the tone, sentence length, and formatting of the two examples below:\n\nExample 1: "[paste sample 1]"\nExample 2: "[paste sample 2]"\n\nNow write a new post about [new topic] matching the exact style without reusing phrases from the examples.',
      },
      {
        title: 'Reusable Template Builder',
        prompt:
          'Turn the winning response above into a reusable fill-in-the-blank prompt template using [square brackets] for every part I will change per client or project.',
      },
    ],
  },
  'p-3': {
    goal: 'Turn average first drafts into client-ready work in 2 quick revision passes.',
    steps: [
      'Never start over from scratch—name the ONE thing missing from the first output.',
      'Pass 1 (Structure): Fix clarity, flow, missing steps, or hook strength.',
      'Pass 2 (Polish): Tighten word count, remove fluff, and sharpen the call to action.',
      'Log the final improved prompt back into your Prompt Bank.',
    ],
    exercise:
      'Take any AI draft and run the Two-Pass Critique prompt below to cut filler by 30%.',
    proTip:
      'Ask "What are the 3 weakest points in this draft?"—you will get sharper edits immediately.',
    prompts: [
      {
        title: 'Two-Pass Editor Prompt',
        prompt:
          'Critique your previous response honestly. List the 3 weakest parts (clarity, specificity, or usefulness), then deliver a revised version that fixes all 3 and is 25% tighter.',
      },
      {
        title: 'Edge-Case Stress Test',
        prompt:
          'Review this client proposal/prompt for potential confusion or missing details a first-time buyer might ask about. Add a short FAQ section answering those exact questions clearly.',
      },
    ],
  },
  'v-1': {
    goal: 'Write photo prompts using real camera optics, focal lengths, and lighting instead of vague buzzwords.',
    steps: [
      'Lead with the subject, exact action, clothing/material texture, and expression.',
      'Add camera framing: close-up portrait, medium editorial shot, wide establishing shot, or flat-lay.',
      'Choose a real lens cue: 24mm (wide/architecture), 35mm (cinematic/street), 50mm (natural), 85mm (flattering portrait bokeh).',
      'Describe real light direction: soft window side light, golden hour rim light, overcast daylight, or moody studio key light.',
      'Finish with film/color mood and exclusions ("natural skin pores, true-to-life texture, no plastic smoothing, no watermark, no garbled text").',
    ],
    exercise:
      'Generate one portrait using "85mm lens, diffused window side light, natural skin texture" and compare it with a plain prompt.',
    proTip:
      'Replacing "photorealistic 8K masterpiece" with real lens + light cues immediately removes the artificial AI sheen.',
    prompts: [
      {
        title: 'Natural Realistic Portrait Formula',
        prompt:
          'Editorial photograph of [subject description, natural expression, outfit], captured on 85mm lens at f/2.0, soft diffused side daylight from a large window, authentic skin texture with fine natural details and subtle catchlights in the eyes, shallow depth of field, muted neutral studio backdrop, natural color grading, candid unposed feel, no plastic skin, no text.',
      },
      {
        title: 'Architectural Golden Hour Frame',
        prompt:
          'Architectural photograph of [building/space description], 24mm tilt-shift lens, warm low-angle golden hour sunlight casting clean geometric shadows across textured concrete and glass, natural sky gradient, balanced interior warm glow, crisp straight vertical lines, magazine-grade realism, no people, no text.',
      },
    ],
  },
  'v-2': {
    goal: 'Stage e-commerce and skincare product visuals that look shot in a real studio.',
    steps: [
      'Describe the product container material clearly (smoked glass, matte ceramic, brushed aluminum, kraft box).',
      'Pick a grounded surface (pale limestone, walnut wood, linen cloth, wet slate, travertine stone).',
      'Add 1 natural light cue and subtle shadow geometry (leaf shadows, window blinds, crisp softbox edge).',
      'Keep labels minimal or add exact typography later in Canva/Photoshop/Figma for crisp spelling.',
    ],
    exercise:
      'Create 3 matching backdrops for the same product category (clean daylight, warm lifestyle, moody luxury).',
    proTip:
      'Leaving a clean negative-space area makes your visual immediately ready for ad headlines and prices.',
    prompts: [
      {
        title: 'Luxury Product Studio Shot',
        prompt:
          'Commercial studio product photograph of a [product type & container material] resting on a textured [limestone/marble/walnut] plinth, crisp diffused daylight casting soft diagonal window shadows on an off-white plaster wall, 85mm macro lens, realistic glass reflection and caustics, generous clean space on the left for ad copy, no fake text labels.',
      },
      {
        title: 'Overhead Flat-Lay Campaign',
        prompt:
          'Minimalist overhead flat-lay photograph featuring [product] surrounded by subtle natural props ([e.g. dried eucalyptus, linen towel, ceramic tray]), soft overcast morning light, crisp natural shadows, balanced composition on warm beige stone surface, commercial brand lookbook style, no text.',
      },
    ],
  },
  'v-3': {
    goal: 'Generate smooth, believable motion clips in Google Flow using disciplined camera moves.',
    steps: [
      'Start by generating or selecting a strong high-quality keyframe image first.',
      'Open Google Flow, create a New Project, and choose **Frames to Video** (upload your keyframe as the start frame).',
      'Describe ONLY ONE camera move (slow push-in, gentle pan right, subtle handheld drift, or locked-off tripod).',
      'Describe ONE natural environmental motion (mist drifting, fabric blowing, steam rising, subtle blinking).',
      'Use 5–8 second shots, review the motion physics carefully, and keep consistent light direction across clips.',
    ],
    exercise:
      'Animate one still photo inside Google Flow with a slow 4% push-in and one subtle background motion.',
    proTip:
      'Mixing 3 camera moves in one prompt causes warping. One move + one motion = cinema-smooth clips.',
    prompts: [
      {
        title: 'Google Flow Slow Push-In Shot',
        prompt:
          'Starting from the attached frame, perform a slow steady camera push-in over 6 seconds. Keep the subject grounded and natural while [mist drifts left to right / warm curtains sway gently / steam rises softly]. Preserve exact lighting, colors, clothing, and film grain. No sudden cuts or warping.',
      },
      {
        title: 'Google Flow Product Reveal Pan',
        prompt:
          'Smooth gimbal orbit moving 20 degrees clockwise around the product on the stone plinth, soft daylight gleaming gently along the bottle edge, shallow depth of field staying locked on the product, realistic studio shadows, steady slow pace, commercial ad aesthetic.',
      },
    ],
  },
  'b-1': {
    goal: 'Sell measurable business outcomes instead of confusing AI tool names.',
    steps: [
      'Pick one painful problem local or online businesses already pay for (product photos, promo videos, flyers, websites, captions).',
      'Rewrite your service around the result: "10 studio product photos in 24 hours" instead of "AI image prompting".',
      'Set a clear starter package price (e.g., ₦25,000 starter pack, ₦60,000 growth pack, ₦120,000 monthly retainer).',
      'Show 3 crisp before-and-after sample visuals built using the academy prompts.',
    ],
    exercise:
      'Write a 3-sentence offer pitch for one niche (skincare brands, restaurants, fashion boutiques, or real estate agents).',
    proTip:
      'Clients do not care how fast AI made the image—they care that it helps them sell more products this week.',
    prompts: [
      {
        title: 'High-Converting Service Offer Builder',
        prompt:
          'Act as a freelance business strategist. Help me package an AI creative service for [niche, e.g. skincare vendors / real estate / restaurants]. Give me 3 priced packages (Starter, Standard, Monthly Retainer) in Nigerian Naira, what is included in each, turnaround time, and a short WhatsApp pitch message.',
      },
      {
        title: 'Client Discovery Questions',
        prompt:
          'Write 6 short, respectful discovery questions I can ask a small business owner on WhatsApp before quoting them for AI product visuals, promo videos, or a new website.',
      },
    ],
  },
  'b-2': {
    goal: 'Choose between freelance sprints, monthly retainers, and digital product packs.',
    steps: [
      'Start with 1–3 quick freelance sprints (fast cash + real client testimonials).',
      'Convert happy sprint clients into predictable monthly retainers (e.g., 12 visuals + 4 short Flow videos every month).',
      'Package your winning templates and workflows into a low-cost digital product people can buy repeatedly.',
      'Collect one clear before/after result from every project to grow trust effortlessly.',
    ],
    exercise:
      'Map out 1 sprint offer, 1 retainer offer, and 1 digital template pack you can launch within 14 days.',
    proTip:
      'One satisfied retainer client paying ₦100k/month beats chasing 10 tiny one-off jobs every week.',
    prompts: [
      {
        title: 'Monthly Retainer Proposal Writer',
        prompt:
          'Write a clean, one-page monthly retainer proposal for [client type] covering [deliverables, e.g. 12 product visuals, 4 Google Flow reel clips, and 12 captions per month] for [price in Naira]. Include revision limits, delivery schedule, and clear payment terms.',
      },
      {
        title: 'Digital Product Launch Outline',
        prompt:
          'Create a practical 7-day WhatsApp & Instagram launch plan to sell a [₦3,000–₦10,000] digital template/prompt pack to [target audience], including daily post hooks and FAQ replies.',
      },
    ],
  },
  'pv-1': {
    goal: 'Build a complete 10-image commercial brand lookbook without renting a studio.',
    steps: [
      'Lock your visual identity first: 2 main brand colors, 1 signature surface texture, and 1 lighting mood.',
      'Generate 3 hero studio shots, 3 close-up texture/detail shots, 2 lifestyle usage shots, and 2 clean ad-banner frames.',
      'Keep the exact same lens style and color grade words across all 10 prompts.',
      'Add crisp product logos, pricing badges, and CTAs cleanly in Canva or Figma.',
    ],
    exercise:
      'Generate a cohesive 4-image mini lookbook for one fictional or real small brand today.',
    proTip:
      'Visual consistency separates ₦10,000 freelancers from ₦150,000 brand studios.',
    prompts: [
      {
        title: '10-Shot Lookbook Art Direction Plan',
        prompt:
          'Act as a commercial art director. Create a cohesive 10-shot AI product photography shot list for [brand name & product type]. Lock one shared lighting style, color palette, and lens guide, then write a ready-to-paste image prompt for every shot.',
      },
      {
        title: 'Ad Banner Negative-Space Shot',
        prompt:
          'Clean commercial e-commerce banner photograph of [product] positioned neatly on the right third of a wide 16:9 frame, smooth uncluttered [pastel cream / matte charcoal] backdrop on the left two-thirds for headline text, soft directional daylight, realistic contact shadow, no text.',
      },
    ],
  },
  'vs-1': {
    goal: 'Produce complete multi-shot AI videos step-by-step using Google Flow (Veo) from script to final export.',
    steps: [
      'STEP 1 — Script & Shot List: Break your 30–60s video into 4–8 short shots (5–8 seconds each). Keep one action per shot.',
      'STEP 2 — Open Google Flow: Go to labs.google/flow (requires supported Google AI plan / region), click **New Project**, and pick your aspect ratio (16:9 for YouTube, 9:16 for Reels/TikTok/Shorts).',
      'STEP 3 — Pick the Right Mode: Use **Text to Video** for standalone establishing shots, **Frames to Video** when animating your exact product/character still image, or **Ingredients to Video** to drop up to 3 reference images (character + product + background) so faces and items stay consistent!',
      'STEP 4 — Write Shot-by-Shot Prompts: Include Subject + Action + Camera Move + Lighting + Sound/Mood (e.g., "soft footsteps, gentle breeze, warm morning ambience").',
      'STEP 5 — Stitch in Scenebuilder: Open **Scenebuilder**, arrange your best clips in order, use **Extend** or **Jump to** for smooth continuations, trim pauses, and check matching light temperature across cuts.',
      'STEP 6 — Export & Finish: Download your clips in highest available resolution, layer clean captions, logo, voiceover, and background music in CapCut or Premiere, then export 1080p MP4.',
    ],
    exercise:
      'Storyboard a 20-second (3-shot) promo video for a brand using the Google Flow Shot List Prompt below, generate the frames first, then animate them in Flow.',
    proTip:
      'Always lock character wardrobe and lighting keywords verbatim across every clip in a Google Flow project—that is the secret to seamless continuity.',
    prompts: [
      {
        title: 'Google Flow 6-Shot Storyboard Generator',
        prompt:
          'Act as a commercial film director using Google Flow (Veo). Write a 6-shot storyboard for a 30-second [9:16 vertical / 16:9 widescreen] video promoting [product/story]. For each shot include: Mode (Text-to-Video / Frames-to-Video / Ingredients-to-Video), exact duration, locked character/wardrobe notes, a copy-ready Google Flow prompt with ONE camera move, and matching sound/ambience cue.',
      },
      {
        title: 'Google Flow Consistent Character Clip',
        prompt:
          'Ingredients-to-Video shot: Using the attached character reference and product reference, show [character name wearing exact outfit] smiling naturally inside [exact setting] while gently lifting [product] toward natural window light. Slow steady medium-shot push-in, authentic skin texture, warm cinematic color grade, natural ambient room tone, no text overlays.',
      },
      {
        title: 'Google Flow Transition / Extend Prompt',
        prompt:
          'Seamless continuation of the previous shot: the camera gently glides forward past the subject as lighting warms subtly into golden hour dusk, maintaining the exact same clothing, facial features, color grade, and spatial layout. Calm atmospheric pacing, steady gimbal motion, natural sound continuity.',
      },
    ],
  },
  'p-4': {
    goal: 'Organize every winning prompt into a fast, searchable Prompt Bank you can reuse in seconds on phone or laptop.',
    steps: [
      'Create 4 simple folders or headings: Writing & Emails, Images & Design, Google Flow Video, and Websites & Business.',
      'For every prompt that gives a great result, save 3 lines: Title, Exact Prompt (with [brackets] for changeable parts), and Best Tool.',
      'Tag each prompt by goal (e.g., #caption, #product, #flyer, #reel, #client) so you can search it in 2 seconds.',
      'Review once a month and delete weak prompts—keep only proven winners.',
    ],
    exercise:
      'Save 5 of your favorite prompts from the Academy Prompt Vault into your personal Google Doc or Notes app with [brackets] customized for your niche.',
    proTip:
      'A personal library of 25 proven prompts is worth more than 10,000 random unorganized prompts you never test.',
    prompts: [
      {
        title: 'Prompt Bank Organizer',
        prompt:
          'Turn the raw prompt notes below into a clean, reusable Prompt Bank table with 4 columns: Category, Short Title, Ready-to-Paste Template (using [brackets] for editable inputs), and One Quality Tip.\n\n[Paste your messy prompt notes]',
      },
      {
        title: 'Prompt Improvement Log',
        prompt:
          'Compare Version A and Version B of my prompt below. Explain in 3 bullet points exactly which phrase caused the biggest quality improvement so I can repeat that habit on future prompts.',
      },
    ],
  },
  'v-4': {
    goal: 'Match colors across multiple generated images and fix subtle AI defects before sending to clients.',
    steps: [
      'Pick ONE master color palette sentence (e.g., "warm earthy tones, muted cream highlights, soft film grain") and paste it verbatim into every prompt of a project.',
      'Inspect generated images at 100% zoom for common giveaways: extra fingers, crooked glasses, warped background text, or shiny plastic skin.',
      'Fix small spots quickly with inpainting/erase tools or crop tighter on the strongest part of the composition.',
      'Apply a single light filter or LUT (same warmth, grain, and contrast) across all images in Canva, Lightroom, or Snapseed to unify the series.',
    ],
    exercise:
      'Generate 3 images for one brand using the exact same color-grade sentence and place them side by side to check consistency.',
    proTip:
      'Uniform grain and warmth trick the eye into believing 5 separate AI photos were shot on the same camera in one afternoon.',
    prompts: [
      {
        title: 'Series Consistency Lock Block',
        prompt:
          'Create a reusable 2-sentence "Visual Style Lock" describing exact camera lens, lighting direction, background texture, and color grade for [brand/project] that I can paste at the end of 10 image prompts so every photo looks shot on the same day.',
      },
      {
        title: 'Realistic Photo Retouch Prompt',
        prompt:
          'Preserve the exact subject face, outfit, and pose. Soften harsh artificial highlights, restore natural skin texture with fine detail, balance natural daylight warmth, and remove distracting background clutter. Keep honest unretouched camera realism.',
      },
    ],
  },
  'b-3': {
    goal: 'Land your first 5 paying clients using simple proof portfolios on WhatsApp and Instagram.',
    steps: [
      'Choose ONE business type that sells visually every day (skincare vendors, food vendors, boutiques, real estate, churches, or coaches).',
      'Pick 3 real small brands and create 2 FREE sample visuals, flyer concepts, or short product prompts showing what you can deliver.',
      'Send a short, polite DM or WhatsApp message leading with value (attach the sample first—no spammy essays!).',
      'Offer a low-risk Starter Trial (e.g., 5 visuals for ₦15,000–₦25,000) to earn trust, cash, and a real testimonial.',
      'Follow up warmly once after 48 hours if they read and got busy.',
    ],
    exercise:
      'Create 2 clean sample product shots for a real vendor in your contacts and send one respectful 3-sentence pitch today.',
    proTip:
      'Showing a brand their own product looking 5x better sells 10x faster than sending a long list of services.',
    prompts: [
      {
        title: 'Respectful WhatsApp Outreach Pitch',
        prompt:
          'Write a short, respectful WhatsApp outreach message (under 75 words) to a Nigerian [business type, e.g. skincare vendor / restaurant] after creating a free sample visual of their product. Lead with the sample, mention 24-hour delivery, quote a starter pack of [price in ₦], and ask one easy yes/no question. Zero spammy hype.',
      },
      {
        title: 'Polite 48-Hour Follow-Up',
        prompt:
          'Write a warm, non-pushy 2-sentence follow-up message I can send 48 hours after sharing my portfolio sample if the business owner has not replied yet.',
      },
    ],
  },
  'b-4': {
    goal: 'Protect your time with clear pricing, revision limits, deposits, and fast client delivery.',
    steps: [
      'Always collect at least 50% deposit (or 100% for small starter packs) before starting client work.',
      'State exact deliverables upfront: how many images/clips, aspect ratio (4:5, 9:16, 16:9), delivery date, and max 2 revision rounds.',
      'Send watermarked previews first for final approval; release clean full-res downloads after balance payment clears.',
      'Deliver files neatly inside one named Google Drive folder or WhatsApp document (not compressed screenshots!).',
    ],
    exercise:
      'Draft your own 1-page rate card and client delivery terms using the prompt below and save it on your phone.',
    proTip:
      'Sending files as "Document" on WhatsApp keeps them crystal-clear and full quality instead of blurry compressed photos.',
    prompts: [
      {
        title: 'Simple Client Terms & Rate Card',
        prompt:
          'Write a clear, friendly one-page rate card and terms sheet for my AI creative studio offering [product photos / flyers / Google Flow videos / websites] in Nigeria. Include Starter, Standard, and Monthly Retainer tiers in ₦ Naira, 50% deposit rule, 2-revision limit, and delivery turnaround.',
      },
      {
        title: 'Polite Extra-Revision Reply',
        prompt:
          'Write a polite, professional WhatsApp reply telling a client who already used their 2 included revisions that I am happy to make the new changes as a quick add-on for [₦ fee] with same-day delivery.',
      },
    ],
  },
  'pv-2': {
    goal: 'Pair products with authentic surfaces, props, and window shadows that fool the eye every time.',
    steps: [
      'Match surface mood to price tier: warm limestone/travertine (luxury skincare), dark slate/walnut (perfume & watches), crisp linen/marble (jewelry & candles), matte concrete (streetwear & tech).',
      'Limit supporting props to 1–2 natural items maximum so the hero product stays unmistakable.',
      'Use crisp angled light (morning side daylight or dappled leaf shadow) to anchor the product with a believable contact shadow.',
      'Describe exact material finish ("matte frosted glass", "brushed gold cap", "embossed kraft paper").',
    ],
    exercise:
      'Test the same product across 3 surface recipes (pale stone, warm wood, moody slate) to see how brand perception shifts instantly.',
    proTip:
      'If a product appears to "float", add the words "grounded with crisp dark contact shadow where bottle meets stone".',
    prompts: [
      {
        title: 'Luxury Stone & Shadow Stage',
        prompt:
          'Commercial studio product photo of [product & finish] resting firmly on pale honed travertine stone with a crisp natural contact shadow, angled warm daylight casting soft botanical leaf shadows across an off-white plaster backdrop, 85mm lens, subtle natural reflections, generous uncluttered negative space, no fake labels.',
      },
      {
        title: 'Dark Moody Premium Stage',
        prompt:
          'High-end commercial photograph of [perfume / watch / gadget] on dark brushed slate stone, dramatic narrow golden side rim light carving sharp reflections across the product edges, faint warm ambient background glow, deep soft shadows, editorial luxury magazine feel, 90mm macro lens, no text.',
      },
    ],
  },
  'pv-3': {
    goal: 'Turn ONE winning product visual into 5 matching ad formats for Instagram, WhatsApp, and websites.',
    steps: [
      'Generate your hero shot with clean extra space around the product.',
      'Format 1 (1:1 Square): Instagram feed post & WhatsApp catalog thumbnail.',
      'Format 2 (4:5 Vertical): Highest-performing Instagram & Facebook feed ad.',
      'Format 3 (9:16 Tall): Instagram Stories, Reels cover, TikTok & WhatsApp Status.',
      'Format 4 (16:9 Wide): Website hero banner, YouTube thumbnail & email header.',
      'Format 5 (Zoom Crop): Tight texture close-up for carousel Slide 2 or promo reel hook.',
    ],
    exercise:
      'Take one square product photo and plan exact headline + CTA placement for both 4:5 and 9:16 status versions.',
    proTip:
      'Delivering a full "multi-format ad pack" lets you double your fee with almost zero extra generation work.',
    prompts: [
      {
        title: 'Multi-Format Campaign Planner',
        prompt:
          'Act as a performance creative director. Using my product [product name & main benefit], design a 5-format visual ad pack (1:1 catalog, 4:5 feed, 9:16 status/reel, 16:9 website banner, macro close-up). For each format give: exact composition prompt, best headline under 7 words, and CTA button text.',
      },
      {
        title: '9:16 Vertical WhatsApp Status Ad',
        prompt:
          'Vertical 9:16 commercial product photograph of [product] anchored neatly in the lower center third on textured warm stone, tall calm uncluttered cream backdrop above for big promo headline and WhatsApp order price badge, crisp daylight shadow, photorealistic editorial style, no text.',
      },
    ],
  },
  'pv-4': {
    goal: 'Add razor-sharp brand names, prices, logos, and WhatsApp numbers in Canva or Figma—never garbled AI spelling.',
    steps: [
      'Always generate clean product visuals with "no text, no watermark, blank label area".',
      'Open Canva (free on phone/web) or Figma and upload your high-res generated background.',
      'Place your real logo PNG cleanly over the product or top corner, using soft shadow/opacity to blend.',
      'Use ONLY 2 fonts max (1 bold headline + 1 clean readable body/price font) with strong contrast.',
      'Check readability at phone thumbnail size before exporting PNG (not compressed JPG) for clients.',
    ],
    exercise:
      'Pair one clean negative-space image with a real headline, ₦ price badge, and WhatsApp CTA inside Canva in under 10 minutes.',
    proTip:
      'Adding a subtle 10% black gradient behind white text guarantees crystal-clear readability on any background.',
    prompts: [
      {
        title: 'High-Contrast Ad Copy & Layout Guide',
        prompt:
          'Write concise text layout copy for a single 4:5 product promo flyer selling [product] at [price in ₦] with [special offer/delivery note]. Give me: (1) 4-word bold headline, (2) 1 short subline under 10 words, (3) clean price badge text, (4) CTA button copy, and (5) where to place each element for zero clutter.',
      },
      {
        title: 'Canva Brand Font & Color Matcher',
        prompt:
          'Recommend 2 free Google/Canva fonts (1 display headline + 1 crisp body) and 3 hex color codes (background, primary text, accent button) matching a [luxury / playful / corporate / tech] brand targeting [audience].',
      },
    ],
  },
  'vs-2': {
    goal: 'Keep the exact same character, face, outfit, and product consistent across every shot in Google Flow.',
    steps: [
      'Generate 1 clean front-facing character reference photo and 1 clean product reference photo first.',
      'In Google Flow, switch generation mode to **Ingredients to Video**.',
      'Upload your character reference, product reference, and (optional) setting reference as Ingredients (up to 3).',
      'Copy the exact same character description sentence (hair, skin tone, jacket color, lighting mood) into every shot prompt.',
      'Keep each shot focused on one simple physical action so faces stay crisp and recognizable.',
    ],
    exercise:
      'Create 2 separate Ingredients-to-Video shots using the exact same character outfit and product inside two different rooms.',
    proTip:
      'Short distinctive clothing details ("deep emerald satin shirt with silver hoop earrings") lock identity far better than vague words ("nice clothes").',
    prompts: [
      {
        title: 'Character Reference Still (For Ingredients)',
        prompt:
          'Clean neutral studio waist-up portrait of [character name/age/features/hair/exact outfit], calm warm expression facing camera straight on, even soft diffused daylight, plain light gray backdrop, sharp focus on facial features and clothing texture, 85mm lens, realistic skin texture, no text.',
      },
      {
        title: 'Google Flow Shot 2 (Matched Identity)',
        prompt:
          'Ingredients-to-Video: Keep the exact same character, facial features, hairstyle, and [exact outfit] from the attached reference. Inside a bright modern café near a sunny window, the character calmly sets down [product] onto the wooden table and smiles softly toward the lens. Slow gentle tripod zoom-in, matching warm natural daylight, authentic motion, no text.',
      },
    ],
  },
  'vs-3': {
    goal: 'Chain smooth clips in Google Flow Scenebuilder with believable sound cues and intentional pacing.',
    steps: [
      'Order your clips like a tiny story: Hook (2–3s) → Problem/Context (4–5s) → Product/Action Reveal (5s) → Payoff/CTA Frame (3–4s).',
      'Open **Scenebuilder** in Google Flow and drag your best takes onto the timeline.',
      'Use **Extend** to smoothly continue a strong clip by a few seconds when a cut feels too rushed.',
      'Include subtle, grounded audio words right in your prompt ("soft wind", "gentle footsteps", "espresso cup clink", "calm room ambience").',
      'Trim awkward first/last half-seconds where motion starts or freezes.',
    ],
    exercise:
      'Assemble a 3-clip sequence inside Scenebuilder (Hook → Reveal → Payoff) with matching lighting mood and trim the ends cleanly.',
    proTip:
      'Cutting slightly BEFORE an action finishes (match cut) makes AI videos look 2x more cinematic and energetic.',
    prompts: [
      {
        title: 'Flow 3-Clip Mini Ad Script + Audio',
        prompt:
          'Write a 15-second 3-clip Google Flow video plan (Hook 3s, Reveal 6s, Payoff 6s) for [product/brand]. For each clip include exact camera move, natural lighting cue, matching ambience sound prompt, and one short voiceover line under 12 words.',
      },
      {
        title: 'Seamless Scenebuilder Extend Cue',
        prompt:
          'Continue smoothly from the previous clip with zero jump cuts: keep exact subject placement, warm afternoon lighting, and color grade while the camera glides slightly higher to reveal the full setting. Soft continuous ambient background sound, natural motion physics.',
      },
    ],
  },
  'vs-4': {
    goal: 'Polish your exported Google Flow clips into crisp, captioned 1080p Reels, TikToks, or client ads in CapCut.',
    steps: [
      'Download every final clip from Google Flow in the highest resolution available.',
      'Import clips into CapCut (free mobile/desktop) in a 9:16 (Reels/TikTok) or 16:9 (YouTube) timeline.',
      'Record or add a crisp voiceover (remove background hiss) and keep background music softly around 10–15% volume beneath the voice.',
      'Turn on Auto Captions, fix every Nigerian name/brand spelling manually, and style them cleanly in a readable font positioned above the bottom safe margin.',
      'Add a 2-second closing end-card showing your brand logo, price/offer, and WhatsApp/website link. Export at **1080p, 30fps**.',
    ],
    exercise:
      'Combine 2–3 clips in CapCut with voiceover, checked captions, subtle music, and a clean closing CTA card.',
    proTip:
      '80% of mobile viewers watch on mute first—clean, accurate subtitles double watch time instantly.',
    prompts: [
      {
        title: 'Short-Form Voiceover Script (30s)',
        prompt:
          'Write a punchy, natural 30-second voiceover script (65–75 words total) for a vertical Instagram/TikTok video promoting [offer/product] to [audience]. Start with a relatable 1-line hook in the first 3 seconds, give 2 clear benefits, and end with a warm direct call to action. Plain conversational tone, zero cheesy hype.',
      },
      {
        title: 'Reel Caption, Hashtags & Hook Ideas',
        prompt:
          'Generate 3 scroll-stopping opening hooks, 1 clear Instagram/TikTok caption (under 60 words), 1 pinned comment CTA pointing to my WhatsApp/website link, and 5 targeted relevant hashtags for a video about [video topic].',
      },
    ],
  },
  // --- Course 7: AI Website Building (No-Code & Prompts) ---
  'web-1': {
    goal: 'Plan a clean, mobile-friendly website structure before generating a single line of code or layout.',
    steps: [
      'Write down the single action every visitor should take (e.g., buy a product, book a call, or message on WhatsApp).',
      'Sketch 5 clear sections on paper in order: Hero Headline, What You Offer, Proof/Projects, Pricing/FAQ, and Final Call to Action.',
      'Draft real headlines, short paragraphs, and exact prices in a plain document so the site never relies on dummy filler text.',
      'Choose 1 primary brand color, 1 neutral background (light or dark), and 2 readable Google Fonts before opening your builder.',
    ],
    exercise:
      'Write the 5-section outline for your own portfolio, business page, or client website using the prompt below.',
    proTip:
      'A simple 1-page site with clear pricing and a working WhatsApp button beats a cluttered 8-page site every time.',
    prompts: [
      {
        title: '5-Section Website Sitemap & Wireframe',
        prompt:
          'Act as a senior conversion web designer. Plan a clean mobile-first 1-page website for [business/service] serving [target audience] in [location]. Give me the exact 5 sections in order, the goal of each section, a headline under 8 words, a 2-sentence subheadline, and the single button label for each CTA. Ban generic buzzwords.',
      },
      {
        title: 'Brand Palette & Font Pairing Spec',
        prompt:
          'Suggest a clean, high-contrast color palette (background, surface card, primary text, muted text, and 1 accent color with hex codes) plus 1 display font and 1 body Google Font for a [industry] website aiming to feel [trustworthy / bold / calm / luxury]. Include WCAG contrast notes.',
      },
    ],
  },
  'web-2': {
    goal: 'Write website copy that builds trust fast and drives clicks on small mobile screens.',
    steps: [
      'Open your Hero headline with the exact result you give customers in 6–10 plain words—never vague slogans.',
      'Turn every feature list into customer benefits (e.g., "Same-day Lagos delivery" instead of "Fast logistics").',
      'Add a short FAQ section answering the top 4 objections (price, timeline, refund/support, and how payment works).',
      'Trim every paragraph on mobile down to 2–3 lines max so visitors scan effortlessly without zooming.',
    ],
    exercise:
      'Rewrite the Hero headline, subheadline, and 3 FAQ answers for a real local business using the copy prompt below.',
    proTip:
      'Place real prices, phone numbers, or delivery timelines in plain sight—hidden prices lose half of ready buyers.',
    prompts: [
      {
        title: 'High-Trust Landing Page Copywriter',
        prompt:
          'Write complete, plain-English landing page copy for [business/product] priced at [price]. Include: Hero headline & subheadline, 3 benefit blocks, a concise "How It Works" in 3 steps, 4 real FAQ questions & answers, and 1 closing CTA. Keep every sentence short and natural for Nigerian/global mobile readers.',
      },
      {
        title: 'Mobile Readability & Clarity Audit',
        prompt:
          'Review this website copy for confusion, buzzwords, and long sentences: [paste draft]. Rewrite it so a first-time visitor understands what I sell, how much it costs, and how to buy within 5 seconds on a phone screen.',
      },
    ],
  },
  'web-3': {
    goal: 'Turn your outline into a responsive, working website using modern AI builders and clean prompts.',
    steps: [
      'Feed your full 5-section outline, real copy, hex colors, and contact links into one clear build prompt.',
      'Ask explicitly for mobile-first responsive grids, dark/light contrast, sticky clean navigation, and working links.',
      'Test every button, menu drawer, form, and WhatsApp link on your phone viewport (390px wide) right after generation.',
      'Fix one visual or layout issue per follow-up prompt rather than rewriting the entire site at once.',
    ],
    exercise:
      'Generate a working landing page draft from your Course 7 outline and inspect every section at phone width.',
    proTip:
      'Always attach real copy and exact contact details in your first prompt—you avoid 80% of back-and-forth rework.',
    prompts: [
      {
        title: 'Complete Website Build Prompt',
        prompt:
          'Build a clean, responsive, mobile-first website for [brand name] using React and Tailwind CSS. Brand colors: background [hex], accent [hex]. Sections: simple 3-zone header, hero with CTA to [WhatsApp/email/anchor], 3-card services/products grid, about + real workflow steps, FAQ accordion, and clean footer. Use real copy below: [paste copy]. Ensure accessible contrast and zero broken image placeholders.',
      },
      {
        title: 'Targeted UI Polish Follow-Up',
        prompt:
          'Inspect the current page and apply these exact improvements only—do not alter working logic: 1) tighten vertical spacing on mobile sections, 2) balance headline wrapping so no single word sits alone, 3) ensure all nav links stay on one line, and 4) verify every button has visible focus and hover states.',
      },
    ],
  },
  'web-4': {
    goal: 'Publish your site live, set up a clean share link or custom domain, and prepare a pre-launch checklist.',
    steps: [
      'Update the HTML page title, meta description, and OpenGraph tags so your site looks sharp when shared on WhatsApp.',
      'Deploy on GitHub Pages, Vercel, or Netlify and open the live link in an incognito phone tab to verify speed and images.',
      'If your default URL is long, connect a custom domain (like .com or .ng) or create a clean short redirect link.',
      'Add your live URL to Firebase/OAuth authorized domains if your site includes login, then run a final end-to-end test.',
    ],
    exercise:
      'Share your live link with yourself on WhatsApp to check the preview title, description, and mobile loading speed.',
    proTip:
      'Always test a newly deployed site using mobile data (4G), not just Wi-Fi, to catch heavy images immediately.',
    prompts: [
      {
        title: 'SEO & WhatsApp Preview Tags',
        prompt:
          'Write an SEO-ready HTML <title> (under 60 characters), meta description (under 155 characters), og:title, and og:description for [website name & offer] so the preview card looks trustworthy and clear when shared on WhatsApp, Instagram, and Google.',
      },
      {
        title: 'Pre-Launch Website QA Checklist',
        prompt:
          'Create a concise 12-point pre-launch checklist for a small business website covering mobile layout, broken links, contact/payment buttons, WhatsApp preview tags, loading speed, image sharpness, and spelling checks. Format it as simple yes/no items I can verify in 10 minutes.',
      },
    ],
  },
  // --- Course 8: Graphic Design & Brand Kits with AI ---
  'gd-1': {
    goal: 'Build a consistent visual brand kit (colors, fonts, mood, and icon style) so every post looks professionally designed.',
    steps: [
      'Pick 3 personality words for the brand (e.g., bold, clean, warm) before generating any graphics.',
      'Lock 1 dominant color (60%), 1 neutral surface (30%), and 1 sharp accent color (10%) with exact hex codes.',
      'Select 1 headline font and 1 clean body font—never mix more than 2 font families on a flyer or post.',
      'Save the colors, fonts, and logo spacing on a single 1-page Canva/Figma reference sheet for every future design.',
    ],
    exercise:
      'Create a 1-page mini brand kit for a fictional bakery, salon, or tech brand using the prompt below.',
    proTip:
      'Consistency beats complexity: using the same 2 fonts and 3 colors across 10 posts makes a brand look expensive.',
    prompts: [
      {
        title: 'Mini Brand Identity Brief',
        prompt:
          'Act as a brand identity director. Build a complete starter brand kit for a [business type] targeting [audience]. Include: 3 brand personality traits, exact 60-30-10 color palette with hex codes, 1 display font + 1 body font pairing (Google/Canva fonts), visual photography mood, and 3 graphic "do nots" to keep the brand consistent.',
      },
      {
        title: 'Brand Voice & Visual Moodboard Guide',
        prompt:
          'Translate the brand personality words "[word 1], [word 2], [word 3]" into concrete visual art-direction cues for AI image generation: lighting style, background textures, prop materials, composition angles, and color temperature.',
      },
    ],
  },
  'gd-2': {
    goal: 'Generate clean flyer backgrounds, icons, and textured assets with deliberate blank space for crisp typography.',
    steps: [
      'Tell the image generator explicitly where to leave clean negative space (e.g., "empty dark slate upper half for headline").',
      'Prompt for zero baked-in text so you can add sharp, perfectly spelled headlines and prices afterward in Canva or Figma.',
      'Match the background tone to your text color: dark rich backgrounds for white text, soft bright surfaces for dark text.',
      'Generate 3 variations at the exact aspect ratio you need (4:5 for Instagram, 9:16 for Status/Reels, 16:9 for banners).',
    ],
    exercise:
      'Generate a clean 4:5 promotional background with clear blank space on the left for your event or sale headline.',
    proTip:
      'Adding "generous uncluttered negative space, no text, no logos, no watermarks" cuts editing time in half.',
    prompts: [
      {
        title: 'Event & Promo Flyer Backdrop',
        prompt:
          'Editorial graphic background for a [event/sale type] flyer, deep [color 1] and subtle [color 2] architectural light gradient, minimal geometric glass accent on the right third, generous clean uncluttered empty space on the left two-thirds for headline typography, studio lighting, 4:5 vertical aspect ratio, no text, no logos, no watermarks.',
      },
      {
        title: 'Minimal Product Launch Poster Base',
        prompt:
          'Clean commercial poster backdrop featuring [subject/product cue] positioned neatly in the lower center resting on [surface material], soft top-down diffused light, wide calm neutral upper half completely empty for bold title text, matte editorial finish, 4:5 aspect ratio, no typography.',
      },
    ],
  },
  'gd-3': {
    goal: 'Design high-converting Instagram carousels, WhatsApp Status flyers, and sale banners with clean visual hierarchy.',
    steps: [
      'Limit each slide or flyer to 1 main message: one bold headline, one short supporting line, and one clear action.',
      'Keep key text and prices inside the middle safe zone so WhatsApp/Instagram profile overlays never cover them.',
      'Use size and weight contrast—make headlines at least 2.5x larger than body text—so readers know where to look first.',
      'Align every text box, logo, and button to a strict left or center grid with generous breathing room along the edges.',
    ],
    exercise:
      'Plan a 5-slide Instagram educational carousel using the hook-to-CTA prompt below and lay it out cleanly in Canva.',
    proTip:
      'If a flyer feels crowded, delete 30% of the words rather than shrinking the font size.',
    prompts: [
      {
        title: '5-Slide Instagram Carousel Copy & Layout',
        prompt:
          'Write a sharp 5-slide Instagram/LinkedIn carousel teaching [topic] to [audience]. Slide 1: scroll-stopping headline (max 7 words). Slides 2–4: one clear tip per slide (max 22 words each) plus a simple visual layout suggestion. Slide 5: clear CTA to [save/DM/visit link]. Plain direct language.',
      },
      {
        title: 'WhatsApp Status Sale Flyer Text',
        prompt:
          'Condense this promo offer into punchy text for a vertical 9:16 WhatsApp Status graphic: [paste offer details]. Output strictly: Headline (max 5 words), Price line, 2 short bullet benefits (max 4 words each), Deadline/Stock note, and 1-line WhatsApp contact CTA.',
      },
    ],
  },
  'gd-4': {
    goal: 'Deliver polished logo concepts, social templates, and print-ready files cleanly to paying design clients.',
    steps: [
      'Use AI strictly for fast moodboards and rough shape concepts—rebuild final client logos as clean editable vectors (Canva/Figma/SVG).',
      'Export social posts as crisp PNGs at exact platform sizes (1080×1350 for 4:5 feed, 1080×1920 for 9:16 stories).',
      'Package print flyers as PDF Print with 3mm bleed margins and confirm readability from arm’s length on your screen.',
      'Include a 1-page delivery note listing hex codes, fonts used, and shareable editable Canva template links.',
    ],
    exercise:
      'Build a reusable client handoff checklist covering PNG, SVG/vector logo, color hex codes, and print PDF exports.',
    proTip:
      'Giving clients 3 editable Canva templates alongside your finished flyers makes recurring retainers effortless to close.',
    prompts: [
      {
        title: 'Minimal Geometric Logo Concept Prompt',
        prompt:
          'Flat minimalist geometric brand mark concept for [brand name] in the [industry] space, simple balanced monochrome vector silhouette on pure white background, clean bold lines suitable for small app icons and business cards, modern timeless design, no gradients, no mockups, no text.',
      },
      {
        title: 'Client Brand Kit Handoff Message',
        prompt:
          'Write a polite, professional WhatsApp/email delivery message handing over a finished graphic design package (logo files, color codes, fonts, and 5 social templates). Include quick instructions on how to open the Canva link and confirm final sign-off.',
      },
    ],
  },
  // --- Course 9: Realistic AI Photography & Portraits ---
  'rp-1': {
    goal: 'Replace fake, glossy "AI skin" looks with believable camera lenses, film textures, and authentic lighting.',
    steps: [
      'Ban buzzwords like "photorealistic", "8K", "hyperdetailed", and "masterpiece"—they often push images toward plastic CGI.',
      'Describe real camera optics instead: 35mm street documentary, 50mm natural eye-level, or 85mm shallow portrait blur.',
      'Mention subtle human realism cues: natural skin pores, tiny flyaway hairs, candid fabric creases, and genuine eye catchlights.',
      'Ground the scene in an authentic light source (window daylight, golden-hour sun, or overcast sky) with matching shadow softness.',
    ],
    exercise:
      'Take one portrait prompt you wrote before, remove all buzzwords, and upgrade it with lens + natural light + skin texture cues.',
    proTip:
      'Overcast daylight and side window lighting are the two fastest secrets to portraits that look genuinely photographed.',
    prompts: [
      {
        title: 'Natural Editorial Headshot Formula',
        prompt:
          'Candid editorial portrait photograph of a [subject description, age, attire] standing beside a large sunlit office window, soft diffused directional daylight, natural skin texture with visible pores and subtle smile lines, slight flyaway hairs, shot on 85mm f/2.0 lens, shallow depth of field, muted neutral background, authentic Leica color grading, no airbrushing, no text.',
      },
      {
        title: '35mm Documentary Street Portrait',
        prompt:
          'Authentic 35mm documentary photograph of [subject] walking casually through a bustling [location/city street] during late afternoon golden hour, natural candid expression mid-stride, authentic fabric folds, warm rim sunlight casting long sidewalk shadows, subtle film grain, natural unedited camera look, no staged posing.',
      },
    ],
  },
  'rp-2': {
    goal: 'Direct distinct studio, lifestyle, fashion, and black-and-white portrait styles reliably on demand.',
    steps: [
      'Keep your subject description constant and swap only three blocks: Lighting Setup, Environment, and Color Grade.',
      'Pair dark dramatic moods with single-side key light (Rembrandt lighting) and deep matte charcoal backdrops.',
      'Pair luxury editorial fashion with clean concrete or warm limestone sets, subtle rim light, and crisp tailoring details.',
      'Save one tested recipe card per style (Corporate, Fashion, Street, B&W) so clients can pick directly from your lookbook.',
    ],
    exercise:
      'Run the same subject through 3 distinct lighting styles (soft window, Rembrandt moody, and high-key studio) and compare.',
    proTip:
      'For classic black-and-white portraits, prompt explicitly for "silver gelatin monochrome, rich midtone contrast, subtle grain".',
    prompts: [
      {
        title: 'Moody Studio Black & White Portrait',
        prompt:
          'Timeless black and white studio portrait of [subject] against a textured dark slate backdrop, single diffused side key light creating gentle Rembrandt shadow on cheek, crisp catchlights in eyes, authentic skin grain and beard/hair detail, medium format film photography, rich tonal blacks and soft highlights, no glossy retouching.',
      },
      {
        title: 'Corporate Executive Profile Shot',
        prompt:
          'Modern editorial executive portrait of [subject] wearing [tailored outfit], photographed in a bright minimalist architectural lobby with warm oak slats and soft glass reflections, natural approachable smile, eye-level 50mm lens, clean sharp focus on eyes, gentle blurred background, natural corporate tone.',
      },
    ],
  },
  'rp-3': {
    goal: 'Create realistic African & global lifestyle, fashion, travel, and cultural photography without stereotypes.',
    steps: [
      'Name specific real fabrics, settings, and lighting accurately (e.g., hand-woven aso-oke, crisp linen shirt, warm Lagos afternoon sun).',
      'Specify natural undertones and realistic skin sheen under warm sunlight instead of flat neutral studio flashes.',
      'Choose culturally grounded locations (modern cafe, coastal balcony, architectural courtyard) with natural background extras out of focus.',
      'Review finished photos carefully to confirm jewelry, hands, traditional patterns, and background signage look natural and respectful.',
    ],
    exercise:
      'Build 2 realistic lifestyle brand photos combining real fabrics, warm golden sunlight, and authentic local architecture.',
    proTip:
      'Specifying rich warm skin undertones illuminated by natural golden hour sun produces extraordinarily lifelike highlights.',
    prompts: [
      {
        title: 'High-Fashion Cultural Editorial',
        prompt:
          'Editorial fashion magazine photograph of a stylish [man/woman] wearing [tailored modern outfit or traditional fabric detail], standing in a warm sunlit terracotta courtyard with soft arched shadows, golden hour side light accentuating rich natural skin undertones and crisp fabric weave, 50mm lens, calm confident posture, authentic analog magazine tone.',
      },
      {
        title: 'Authentic Lifestyle Brand Scene',
        prompt:
          'Natural lifestyle photograph of [subject] enjoying morning coffee at a contemporary sunlit cafe terrace with tropical greenery in soft bokeh, wearing casual cream linen, natural candid laugh looking slightly off-camera, warm natural daylight, authentic film tones, 35mm documentary camera feel, no watermarks.',
      },
    ],
  },
  'rp-4': {
    goal: 'Audit, upscale, and touch up realistic portraits cleanly so they stand up to full-screen inspection.',
    steps: [
      'Inspect every photo at 100% zoom in this exact order: eyes & gaze, hands/fingers, ears/jewelry, teeth, and background straight lines.',
      'Spot-fix minor flaws using inpainting or object-remove tools rather than discarding a great lighting/expression shot.',
      'Apply a gentle touch of real grain, light sharpening, and balanced shadows in Lightroom Mobile or Snapseed so everything feels cohesive.',
      'Export high-resolution JPEGs (90–95% quality) sized properly for Instagram portraits (1080×1350) or client print framing.',
    ],
    exercise:
      'Pick your favorite AI portrait, run the 5-point realism audit, and add a subtle cohesive color grade in Lightroom Mobile.',
    proTip:
      'Adding just +4 to +8 film grain in Snapseed or Lightroom immediately hides faint AI smoothness and looks authentically shot.',
    prompts: [
      {
        title: 'Realism Defect Diagnostic Prompt',
        prompt:
          'Review this image carefully as a senior photo retoucher. List any subtle giveaways that it is AI-generated—check eye symmetry, skin texture, finger joints, cloth folds, shadow direction, and background straight lines. Suggest 2 targeted prompt edits or mobile retouch fixes.',
      },
      {
        title: 'Cohesive Color-Grading Recipe',
        prompt:
          'Give me exact mobile Lightroom/Snapseed slider adjustments (Exposure, Contrast, Highlights, Shadows, Temperature, Vibrance, Clarity, Grain) to grade a series of AI portraits into one matching [warm editorial / moody cinematic / crisp bright] photography portfolio.',
      },
    ],
  },
  // --- Course 10: Content Systems, Reels & AI Automation ---
  'auto-1': {
    goal: 'Plan 30 days of useful, audience-growing content in one calm 60-minute weekly batch session.',
    steps: [
      'Define 3 core content pillars: Teach (quick tips), Show (behind-the-scenes / before-and-after), and Offer (clear product/service CTA).',
      'Ask AI for 30 concrete post ideas mapped evenly across those 3 pillars tailored to questions real buyers ask.',
      'Eliminate vague motivational quotes—replace them with specific problems, checklists, and honest proof.',
      'Slot each idea into a simple Google Sheet or Notion table with Status, Format (Reel/Carousel/Post), Hook, and CTA link.',
    ],
    exercise:
      'Generate your next 14 days of balanced Teach / Show / Offer posts using the content calendar prompt below.',
    proTip:
      'A 14-day calendar you actually publish every day beats a 90-day spreadsheet sitting untouched.',
    prompts: [
      {
        title: '30-Day Balanced Content Calendar',
        prompt:
          'Build a 30-day social media content calendar for [brand/niche] serving [target audience]. Alternate evenly across 3 pillars: Teach (practical how-tos), Show (process/demos/results), and Offer (direct CTA to [WhatsApp/website]). Format as a clean table with Day, Pillar, Format (Reel/Carousel/Photo), Opening Hook (max 8 words), and CTA. Zero generic filler.',
      },
      {
        title: 'FAQ-to-Content Idea Extractor',
        prompt:
          'Here are 5 questions customers constantly ask me on WhatsApp/DMs: [paste questions]. Turn each question into 2 short educational Reel hooks and 1 carousel title designed to address buyer hesitation honestly and build trust.',
      },
    ],
  },
  'auto-2': {
    goal: 'Turn one long idea, script, or lesson into 7 ready-to-post formats across Instagram, TikTok, WhatsApp, and YouTube.',
    steps: [
      'Start with one high-value "anchor piece" each week (e.g., a 60-second tutorial, voice note, or written guide).',
      'Extract 1 short Reel script, 1 5-slide carousel, 1 punchy text post, 2 WhatsApp Status teasers, and 1 broadcast note.',
      'Adjust the hook length and CTA natively for each platform rather than pasting identical walls of text everywhere.',
      'Batch-create visual templates once per month so repurposing takes 20 minutes per week instead of daily scrambling.',
    ],
    exercise:
      'Paste one lesson or post you already wrote into the repurposing prompt below to generate a full week of platform-ready drafts.',
    proTip:
      'Consistent creators rarely invent 7 new ideas a day—they express 1 sharp idea clearly in 5 different ways.',
    prompts: [
      {
        title: '1-to-7 Content Repurposing Engine',
        prompt:
          'Repurpose the following core idea into 7 platform-ready pieces: [paste core idea/notes]. Output: 1 short 30s Reel script, 1 5-slide Instagram carousel outline, 1 crisp LinkedIn/X post, 1 WhatsApp Status sequence (3 short frames), 1 short newsletter tip, 1 direct offer caption, and 1 poll/question to spark comments. Natural human tone.',
      },
      {
        title: 'Hook Variant Stress-Tester',
        prompt:
          'Give me 6 different opening hooks for a short video teaching [topic]: 2 curiosity hooks, 2 clear "how-to" hooks, and 2 relatable problem hooks. Keep each under 10 words and ban clickbait clichés.',
      },
    ],
  },
  'auto-3': {
    goal: 'Connect forms, Google Sheets, and AI drafts using beginner-friendly automation with safe human review pauses.',
    steps: [
      'Map a boring 4-step workflow on paper first (Trigger → Process → Save Draft → Notify Me).',
      'Build the flow in Make.com or Zapier starting with a free trigger like "New Google Form response" or "New row in Sheet".',
      'Send that input to a structured AI prompt to generate a clean draft summary, caption, or polite client reply.',
      'Always route AI output into a Draft folder, Sheet row, or email preview first—never auto-publish blindly to paying clients.',
    ],
    exercise:
      'Sketch one 4-step inquiry-to-draft automation (Form → Sheet → AI Reply Draft → Your Email/WhatsApp alert) before building it.',
    proTip:
      'Automate the first 80% (gathering info and drafting); keep the final 20% (human approval & personal send) to protect quality.',
    prompts: [
      {
        title: 'Make.com / Zapier Workflow Blueprint',
        prompt:
          'Design a simple no-code automation in Make.com (free tier friendly) to handle [describe manual task, e.g., new client inquiry form → save to Google Sheet → draft personalized reply]. Give me the exact module sequence, data fields to pass between modules, the prompt to place in the AI step, and where to insert a human review pause.',
      },
      {
        title: 'Client Intake Form Builder',
        prompt:
          'Create a short 6-question client onboarding form for a freelancer offering [AI visuals / websites / video editing]. Keep every question easy to answer on a phone in under 2 minutes while capturing deadline, budget range, references, and contact WhatsApp.',
      },
    ],
  },
  'auto-4': {
    goal: 'Track the simple metrics that actually bring sales and optimize your offers every 30 days.',
    steps: [
      'Ignore vanity totals—track strictly 4 numbers monthly: Profile Visits, Link Clicks, WhatsApp/DM Inquiries, and Paid Orders.',
      'Highlight your top 3 posts that drove real messages or clicks, and note what hook, topic, and format they shared.',
      'Turn common drop-off points into fixes (e.g., high clicks but low messages → simplify pricing/offer clarity on the landing page).',
      'Double down on your top-performing format for the next 30 days while testing just one new improvement at a time.',
    ],
    exercise:
      'Fill in last month’s 4 numbers inside the review prompt below to get 3 focused growth actions for next month.',
    proTip:
      'A tiny honest weekly tracker in Google Sheets reveals more about your business than hours guessing what "the algorithm" likes.',
    prompts: [
      {
        title: 'Monthly Growth & Offer Review',
        prompt:
          'Act as a pragmatic digital business strategist. Analyze my last 30 days of results: Views [X], Website/Link clicks [X], WhatsApp/DM inquiries [X], Paid orders [X], Top 3 posts [paste titles]. Pinpoint the single biggest bottleneck and give me 3 specific, realistic actions to increase paid orders next month without paid ads.',
      },
      {
        title: 'A/B Test Idea Generator',
        prompt:
          'My offer is [product/service at price] promoted via [Instagram/WhatsApp/website]. Propose 3 simple low-effort A/B tests I can run over the next 2 weeks (e.g., headline, hook style, CTA phrasing, or proof placement) and explain clearly how to measure which winner performed better.',
      },
    ],
  },
};
