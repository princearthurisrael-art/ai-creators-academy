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
};
