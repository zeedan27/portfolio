export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Stories", href: "#stories" },
  { label: "Projects", href: "#projects" },
  { label: "Craft", href: "#craft" },
  { label: "Workflows", href: "#workflows" }
];

export const heroData = {
  logoName: "Zesrab Khan",
  notice: "UIU CSE (Data Science Major) · 3.95 CGPA · 6-Course CSE UGA · PERF 5-LLM Audit",
  headline: "Full-stack and AI systems engineer",
  description:
    "I build web, desktop, mobile, and AI tools that solve real everyday problems, from voice-first shop ledgers and emergency dispatch desks to tested automation workflows.",
  primaryCta: { label: "Download CV", href: "/cv/Zesrab-Tanjeel-Khan_CV.pdf", external: true },
  secondaryCta: { label: "Open Bookshelf", href: "#stories" },
  frontImage: "/images/front.jpg",
  backImage: "/images/back.jpg",
  stats: [
    { label: "UIU CGPA", value: "3.95 / 4.00" },
    { label: "Teaching", value: "6-Course CSE UGA" },
    { label: "FYDP Research", value: "9-Dataset PERF Audit" }
  ]
};

export const aboutData = {
  heading: "Education, CSE teaching, and NLP research",
  summary:
    "Computer Science and Engineering undergraduate majoring in Data Science at United International University, seeking a software engineering internship to ship reliable, well-tested software.",
  education: {
    institution: "United International University (UIU)",
    degree: "B.Sc. in Computer Science and Engineering",
    major: "Major in Data Science",
    period: "Oct 2022 - Present (Expected Feb 2027)",
    cgpa: "3.95 / 4.00",
    prior: "HSC (Saint Joseph) & SSC (JESC): GPA 5.00 / 5.00"
  },
  workExperience: {
    role: "Undergraduate Assistant (UGA)",
    organization: "Dept. of CSE, United International University",
    period: "Sep 2024 - Present",
    courses: ["SPL", "OOP", "DSA I", "DSA II", "DBMS", "Software Eng."],
    highlights: [
      "Assisted faculty in weekly lab sessions across 6 core CSE courses from structured programming to database systems and software engineering.",
      "Held 1-on-1 consultations in C/C++, Java, and SQL, helping students debug logic errors, trace algorithms, and design clean database schemas."
    ]
  },
  research: {
    title: "Are NLP Gold Standards Truly Golden?",
    status: "In progress (FYDP)",
    repoUrl: null,
    supervisor: "Asst. Prof. Md. Tarek Hasan, UIU",
    pipeline: "PERF (Frozen 5-LLM Zero-Shot Ensemble on Kaggle 2xT4)",
    datasets: [
      "sst5",
      "goemotions",
      "hatexplain",
      "liar2",
      "reuters21578",
      "clinc150",
      "isarcasm",
      "mnli",
      "p_stance"
    ],
    models: [
      "Qwen3-8B",
      "granite-4.2-8b",
      "Ministral-3-8B-Instruct",
      "Olmo-3-7B-Instruct",
      "Llama-3.1-8B-Instruct"
    ],
    summary:
      "Collaborative final-year project auditing 9 popular NLP datasets with a frozen 5-model ensemble on Kaggle GPUs. All 15 p_stance chunks showed systematic AGAINST-label bias in noisy ground truth.",
    certification: "IBM Data Science Foundations: Tools, Careers & Real-World Applications (May 2024)"
  }
};

export const scenarioBooks = [
  {
    id: "koto-baki",
    volumeCode: "VOL. 01",
    shelfRow: 1,
    category: "Hackathon",
    coverTone: "forest",
    emblem: "voice-ledger",
    scenarioTitle: "One Spoken Sentence Over a Paper Khata",
    projectImprint: "Koto-Baki · Gemma Hackathon '26",
    year: "2026",
    attribution: "Team build · Gemma @ Bangladesh Hybrid Hackathon '26",
    visibility: "team-public",
    repoUrl: "https://github.com/fatin-israq/koto-baki",
    stack: ["Gemma 4", "Bangla Audio", "Next.js", "GSAP"],
    pages: [
      {
        pageNumber: 1,
        chapterLabel: "CHAPTER I · THE SHOP COUNTER",
        heading: "Busy hands cannot stop to fill out ten form fields",
        body: "At a neighborhood grocery shop in Dhaka, a shopkeeper weighs rice, counts change, and writes down credit sales in a worn red paper notebook called a tali khata. When the evening rush hits, stopping to tap tiny boxes inside an accounting app simply does not happen.",
        callout: {
          label: "REAL-WORLD SCENE",
          items: [
            "Customers buy on credit in a single rushed sentence.",
            "Spelling Bangla names in English letters causes duplicate records.",
            "Missing one entry means losing real money at month end."
          ]
        },
        footnote: "Observed problem: speed beats complex menus during peak shop hours."
      },
      {
        pageNumber: 2,
        chapterLabel: "CHAPTER II · WHY NORMAL APPS FAIL",
        heading: "Turning a voice note into a silent mistake destroys trust",
        body: "Typing is too slow, yet a naive voice app is even scarier if it quietly saves the wrong taka amount or charges the wrong regular customer. A shopkeeper will only trust voice entry if the app shows clearly what it heard before touching the ledger.",
        callout: {
          label: "THE TRUST GAP",
          items: [
            "Background street traffic confuses basic speech tools.",
            "Two customers often share similar first names.",
            "Silent auto-saves create expensive disputes later."
          ]
        },
        footnote: "Core rule: never write money entries without a clear human check."
      },
      {
        pageNumber: 3,
        chapterLabel: "CHAPTER III · THE SIMPLE IDEA",
        heading: "Speak naturally, read 'Ja Shunlam', confirm in one tap",
        body: "Our team built Koto-Baki around one calm step. The shopkeeper holds a button and speaks a natural Bangla sentence. Instead of hiding the guess, the screen immediately opens a 'Ja Shunlam' ('What I Heard') confirmation card showing the customer name, item, amount, and whether it is credit or cash.",
        callout: {
          label: "TURNING POINT",
          items: [
            "Native audio understanding keeps local Bangla phrasing intact.",
            "Low-confidence words highlight clearly so edits take one tap.",
            "No forced switch between voice mode and manual typing."
          ]
        },
        footnote: "Design bet: make confirming a voice guess faster than fixing a mistake."
      },
      {
        pageNumber: 4,
        chapterLabel: "CHAPTER IV · HOW WE BUILT IT",
        heading: "Pairing Gemma 4 audio with a familiar digital khata",
        body: "We used Gemma 4 to listen directly to Bangla speech and turn it into clean structured ledger fields in one pass. On the screen side, we kept the layout close to the classic tali khata notebook so shopkeepers immediately understand red credit lines versus green paid lines.",
        callout: {
          label: "WHAT WE BUILT",
          items: [
            "Single-step Bangla audio to customer, item, and amount extraction.",
            "Smooth GSAP card motion showing money flow in and out.",
            "Instant balance rollup per customer with one-tap edit."
          ]
        },
        footnote: "Built during Gemma @ Bangladesh Hybrid Hackathon 2026."
      },
      {
        pageNumber: 5,
        chapterLabel: "CHAPTER V · WHAT ALMOST BROKE",
        heading: "Noisy markets and mixed Bangla-English numbers",
        body: "In real demos, people switch smoothly between Bangla words and English numbers like 'two hundred fifty' or local slang for credit. Early prompts either dropped the item description or flipped paid versus owed amounts when a sentence had two clauses.",
        callout: {
          label: "TRADE-OFF",
          items: [
            "Rejected guessing when the spoken intent felt unclear.",
            "Forced the confidence card to flag unsure fields in plain words.",
            "Kept confirmation one tap away instead of fully automatic."
          ]
        },
        footnote: "Safety habit: slow down only when the machine is actually unsure."
      },
      {
        pageNumber: 6,
        chapterLabel: "CHAPTER VI · WHAT I TOOK AWAY",
        heading: "Good AI respects the pace of the room it enters",
        body: "Koto-Baki reminded me that winning software does not ask people to act like robots. It listens to how they already talk, double-checks the risky parts out loud, and respects the muscle memory built over years of paper notebooks.",
        callout: {
          label: "KEY LESSON",
          items: [
            "Human-in-the-loop review beats silent automation for money.",
            "Familiar visual metaphors lower training time to nearly zero.",
            "Honest confidence cues turn skeptics into daily users."
          ]
        },
        footnote: "Repository: github.com/fatin-israq/koto-baki (team build)."
      }
    ]
  },
  {
    id: "conversational-db",
    volumeCode: "VOL. 02",
    shelfRow: 1,
    category: "Contest Prelim",
    coverTone: "cobalt",
    emblem: "query-grid",
    scenarioTitle: "Zero-Tolerance SQL Under an Automated Judge",
    projectImprint: "ConversationalDB · BUET CSE FEST '26",
    year: "2026",
    attribution: "Solo build · BUET CSE FEST Hackathon 2026 AI/API Prelim",
    visibility: "public",
    repoUrl: "https://github.com/zeedan27/bcf-2026-hackathon-preliminary",
    stack: ["Python", "PostgreSQL", "FastAPI", "LLM SQL"],
    pages: [
      {
        pageNumber: 1,
        chapterLabel: "CHAPTER I · THE CONTEST CLOCK",
        heading: "When a Python grader checks every single decimal",
        body: "In the BUET CSE FEST 2026 preliminary round, there was no forgiving human judge squinting at a slide deck. An automated checker fired plain-English business questions about employees, sales, and payroll, expecting exact database answers plus live external API facts in strict JSON shape.",
        callout: {
          label: "CONTEST REALITY",
          items: [
            "One wrong column type or rounded cent failed the test case.",
            "Some questions mixed database tables with live currency rates.",
            "Time pressure left zero room for sloppy manual fixes."
          ]
        },
        footnote: "Solo entry scored directly against an automated verification script."
      },
      {
        pageNumber: 2,
        chapterLabel: "CHAPTER II · THE TRAP",
        heading: "Language models love inventing table names that look right",
        body: "Ask a chatbot to write SQL quickly and it will often guess plausible column names, forget a join condition, or return prose around the numbers. Under a strict automated judge, even a friendly sentence like 'Here is your answer' breaks the parser.",
        callout: {
          label: "FAILURE MODES",
          items: [
            "Hallucinated column names crash PostgreSQL immediately.",
            "Wrong join grouping silently inflates payroll totals.",
            "Mixing API units with table rows introduces hidden math bugs."
          ]
        },
        footnote: "Core problem: turn fuzzy English into exact, repeatable database math."
      },
      {
        pageNumber: 3,
        chapterLabel: "CHAPTER III · THE STRATEGY",
        heading: "Read the real schema first, then validate before answering",
        body: "Instead of trusting memory, I built a pipeline that inspects the live PostgreSQL table structure before generating any query. The API separates database lookups from external helper calls, checks whether the query actually runs, and formats outputs strictly to the grader contract.",
        callout: {
          label: "TURNING POINT",
          items: [
            "Schema-first prompting grounded every column name in reality.",
            "Explicit result typing enforced numbers, strings, and lists.",
            "Read-only SQL rules blocked accidental table changes."
          ]
        },
        footnote: "Rule: ground the model with live metadata instead of hoping it guesses."
      },
      {
        pageNumber: 4,
        chapterLabel: "CHAPTER IV · THE BUILD",
        heading: "A focused FastAPI service answering mixed data questions",
        body: "I wired up a lean Python service connecting PostgreSQL queries with external API lookups when a question needed outside context. If a generated query threw a database error, the service caught the exact error message and repaired the SQL cleanly instead of crashing.",
        callout: {
          label: "WHAT WE BUILT",
          items: [
            "Live database schema reader feeding exact column definitions.",
            "Safe SQL runner with structured error recovery.",
            "Deterministic JSON formatter built for automated judges."
          ]
        },
        footnote: "Stack: Python, FastAPI, PostgreSQL, and schema-grounded LLM routing."
      },
      {
        pageNumber: 5,
        chapterLabel: "CHAPTER V · EDGE CASES",
        heading: "Handling empty matches, date filters, and currency math",
        body: "The hardest questions were not huge joins. They were quiet edge cases like asking for totals in a month with zero invoices, or converting USD figures using an external rate before sorting. Normalizing dates and rounding rules in Python prevented subtle mismatches.",
        callout: {
          label: "TRADE-OFF",
          items: [
            "Kept arithmetic in PostgreSQL and Python, never inside the LLM.",
            "Accepted slightly slower two-step calls for higher accuracy.",
            "Logged failing shapes quickly to isolate prompt bugs."
          ]
        },
        footnote: "Principle: let databases calculate; let language models translate intent."
      },
      {
        pageNumber: 6,
        chapterLabel: "CHAPTER VI · TAKEAWAY",
        heading: "Strict judges teach you better habits than demos",
        body: "Building ConversationalDB taught me how to wrap unpredictable AI models inside strict, predictable software contracts. When your output has to pass a machine check every time, clear schemas and calm error recovery matter far more than flashy prose.",
        callout: {
          label: "KEY LESSON",
          items: [
            "Always read the real schema before generating SQL.",
            "Never ask an AI model to do math a database can do exactly.",
            "Strict output shapes catch quiet bugs before users see them."
          ]
        },
        footnote: "Repository: github.com/zeedan27/bcf-2026-hackathon-preliminary."
      }
    ]
  },
  {
    id: "nurture-ai",
    volumeCode: "VOL. 03",
    shelfRow: 1,
    category: "Hackathon",
    coverTone: "oxblood",
    emblem: "clinical-pulse",
    scenarioTitle: "When Rural Pediatric Triage Cannot Hallucinate",
    projectImprint: "NurtureAI / ShishuCare · Health-Tech",
    year: "2026",
    attribution: "Health-Tech Hackathon build · zeedan27/ShishuCare",
    visibility: "public",
    repoUrl: "https://github.com/zeedan27/ShishuCare",
    stack: ["Next.js 16", "Tailwind v4", "Zustand", "Groq Llama-3.3"],
    pages: [
      {
        pageNumber: 1,
        chapterLabel: "CHAPTER I · THE CLINIC GAP",
        heading: "Worried parents need clear Bangla answers in minutes",
        body: "When a toddler runs a fever late at night in a rural town, most medical apps are written in heavy English that adds panic instead of clarity. Parents and community health workers also juggle national vaccine dates and basic nutrition myths without a simple pocket guide.",
        callout: {
          label: "WHO THIS SERVES",
          items: [
            "Mothers checking warning signs on modest smartphones.",
            "Community workers tracking Bangladesh EPI vaccine timelines.",
            "Families sorting safe nutrition facts from common myths."
          ]
        },
        footnote: "Goal: calm, bilingual Bangla and English pediatric guidance."
      },
      {
        pageNumber: 2,
        chapterLabel: "CHAPTER II · THE DANGER",
        heading: "A free-form chatbot must never decide emergency risk alone",
        body: "Dropping an open-ended AI chat box inside a health app is dangerous. A creative model can miss a classic danger sign like fast breathing or sound overly reassuring when a child needs immediate hospital care.",
        callout: {
          label: "RED LINE",
          items: [
            "Clinical risk levels cannot depend on model mood or wording.",
            "Danger signs must trigger escalation consistently every time.",
            "AI should explain decisions clearly, never invent medical rules."
          ]
        },
        footnote: "Safety first: separate medical rules from conversational phrasing."
      },
      {
        pageNumber: 3,
        chapterLabel: "CHAPTER III · THE ARCHITECTURE",
        heading: "Hard WHO rules decide urgency; AI translates with empathy",
        body: "We placed deterministic WHO IMCI triage rules (the international checklist for sick children) in front of the language model. Software rules assign Level 1 to Level 4 urgency first. Only after the rule engine sets the risk level does Groq Llama-3.3 explain next steps warmly in Bangla or English.",
        callout: {
          label: "TURNING POINT",
          items: [
            "Fixed checklist computes danger level before calling any LLM.",
            "Emergency results surface one-tap WhatsApp clinic alerts.",
            "Language model handles plain wording and local context only."
          ]
        },
        footnote: "Pattern: rules own the decision; AI owns the explanation."
      },
      {
        pageNumber: 4,
        chapterLabel: "CHAPTER IV · THE BUILD",
        heading: "Triage, vaccine calendar, MUAC bands, and a myth checker",
        body: "We shipped four focused mobile-friendly tools inside NurtureAI: symptom triage with clear color-coded urgency, an interactive Bangladesh EPI vaccine schedule, MUAC arm-circumference nutrition bands, and a fast fact-checker covering over 30 common local feeding myths.",
        callout: {
          label: "WHAT WE BUILT",
          items: [
            "Instant Level 1-4 triage cards with calm step-by-step advice.",
            "Age-band nutrition tips based on everyday local foods.",
            "Offline-friendly local state using Zustand so menus feel snappy."
          ]
        },
        footnote: "Built with Next.js 16, Tailwind v4, Zustand, and Groq Llama-3.3."
      },
      {
        pageNumber: 5,
        chapterLabel: "CHAPTER V · DESIGNING FOR STRESS",
        heading: "Stressed caregivers tap big clear buttons, not tiny menus",
        body: "People holding a crying child cannot hunt through nested settings. We simplified screens down to clear age bands, high-contrast color strips matching real MUAC measuring tapes, and instant cached answers for common myths so nothing waits on a slow connection.",
        callout: {
          label: "TRADE-OFF",
          items: [
            "Kept medical scope strictly to triage guidance, not diagnosis.",
            "Cached myth answers locally for speed on patchy rural data.",
            "Limited copy length so urgent warnings stay above the fold."
          ]
        },
        footnote: "Rule: clarity under stress is a real engineering requirement."
      },
      {
        pageNumber: 6,
        chapterLabel: "CHAPTER VI · TAKEAWAY",
        heading: "Knowing where NOT to use AI is just as important",
        body: "NurtureAI sharpened my instinct for safe AI design. Wrapping reliable public-health rules around a fast bilingual model let us give families genuinely helpful answers without ever asking a probabilistic system to gamble on a child's warning signs.",
        callout: {
          label: "KEY LESSON",
          items: [
            "Never delegate high-stakes rules to free-form generation.",
            "Bilingual UX means local warmth, not literal word swaps.",
            "Simple color-coded guidance saves critical minutes."
          ]
        },
        footnote: "Repository: github.com/zeedan27/ShishuCare."
      }
    ]
  },
  {
    id: "bedlam",
    volumeCode: "VOL. 04",
    shelfRow: 1,
    category: "v1 -> v2 Rebuild",
    coverTone: "ochre",
    emblem: "alarm-wave",
    scenarioTitle: "Why Nobody Wakes Up to a Polite Alarm",
    projectImprint: "CrewClock → Bedlam · Web + Android",
    year: "2026",
    attribution: "Solo rebuild (Bedlam) evolved from team prototype CrewClock",
    visibility: "public",
    repoUrl: "https://github.com/zeedan27/bedlam",
    liveUrl: "https://bedlam-blond.vercel.app",
    stack: ["Next.js", "Expo", "Kotlin", "Supabase RLS"],
    pages: [
      {
        pageNumber: 1,
        chapterLabel: "CHAPTER I · THE MORNING PROBLEM",
        heading: "Muscle memory kills standard phone alarms in two seconds",
        body: "Almost everyone has silenced a gentle phone chime while still half asleep and woken up an hour late. A standard alarm only fights against you. It has no social friction, no surprise, and nothing forcing your brain to actually turn on.",
        callout: {
          label: "STARTING INSIGHT",
          items: [
            "Repeating the same ringtone teaches your brain to ignore it.",
            "Tapping a giant snooze bar requires zero conscious thought.",
            "Hearing a friend's real voice snaps attention awake faster."
          ]
        },
        footnote: "Idea evolved from early team prototype CrewClock into solo Bedlam."
      },
      {
        pageNumber: 2,
        chapterLabel: "CHAPTER II · FROM PROTOTYPE TO REAL APP",
        heading: "A web demo cannot ring reliably when Android goes to sleep",
        body: "Our first prototype proved the social alarm concept was fun, yet mobile operating systems aggressively kill background timers to save battery. If an alarm app misses a single 7:00 AM wakeup because the phone slept, users uninstall it immediately.",
        callout: {
          label: "THE REAL-WORLD GAP",
          items: [
            "Browser tabs cannot force an alarm through locked screens.",
            "Friends should not be able to secretly listen to each other's clips.",
            "Every missed wakeup ruins trust permanently."
          ]
        },
        footnote: "Hard reality: alarm clocks are reliability software first, fun second."
      },
      {
        pageNumber: 3,
        chapterLabel: "CHAPTER III · THE SOCIAL TWIST",
        heading: "Audio-blind friend voice drops plus proof missions",
        body: "In Bedlam, friends record surprise wakeup clips that stay locked until the alarm rings. You cannot preview the audio ahead of time, which creates genuine curiosity. To silence the ring, you complete a quick proof mission, and hitting Traitor Snooze alerts the crew.",
        callout: {
          label: "TURNING POINT",
          items: [
            "Audio-blind drops keep clips hidden until wakeup time.",
            "Traitor Snooze adds friendly social accountability.",
            "Real Android Kotlin AlarmManager schedules exact wakeups."
          ]
        },
        footnote: "Built to work on both live web studio and Android beta."
      },
      {
        pageNumber: 4,
        chapterLabel: "CHAPTER IV · THE BUILD",
        heading: "Next.js studio, Expo mobile client, and Kotlin exact alarms",
        body: "I rebuilt the entire stack with Next.js for the live web experience, Expo and React Native for mobile, and a native Kotlin AlarmManager bridge so Android actually rings on time. Behind the scenes, Supabase stores clips and crew rules cleanly.",
        callout: {
          label: "WHAT WE BUILT",
          items: [
            "Live web studio deployed at bedlam-blond.vercel.app.",
            "Android v0.1.0-beta.1 release with native Kotlin alarm timing.",
            "Deny-first (Block > Allow) database privacy rules protecting hidden audio."
          ]
        },
        footnote: "Stack: Next.js, Expo, Kotlin AlarmManager, and Supabase."
      },
      {
        pageNumber: 5,
        chapterLabel: "CHAPTER V · PRIVACY & SECURITY",
        heading: "Making sure curious friends cannot peek before 7:00 AM",
        body: "Hiding a voice clip only in the button UI is weak because anyone can inspect a network request and grab the audio early. I locked access down inside Supabase row-level security using a strict deny-first (Block > Allow) policy so blocked or unready clips never leave the database.",
        callout: {
          label: "TRADE-OFF",
          items: [
            "Moved audio lock rules to the database instead of trusting UI.",
            "Kept web and mobile sharing one clean data contract.",
            "Shipped beta builds honestly while tuning battery edge cases."
          ]
        },
        footnote: "Security lesson: if the UI hides it, the API must block it too."
      },
      {
        pageNumber: 6,
        chapterLabel: "CHAPTER VI · TAKEAWAY",
        heading: "Playful apps still deserve serious engineering underneath",
        body: "Bedlam sounds playful on the surface, yet building it taught me native Android alarm scheduling, strict database privacy policies, and how to turn a rough team hackathon prototype into a live product people can actually install and wake up with.",
        callout: {
          label: "KEY LESSON",
          items: [
            "Playful products fail fast without rock-solid reliability.",
            "Server-side privacy beats front-end hiding every time.",
            "Rebuilding v1 into v2 reveals every assumption you missed."
          ]
        },
        footnote: "Live: bedlam-blond.vercel.app · Repo: github.com/zeedan27/bedlam."
      }
    ]
  },
  {
    id: "nudge-win",
    volumeCode: "VOL. 05",
    shelfRow: 1,
    category: "Systems Build",
    coverTone: "slate",
    emblem: "multi-monitor",
    scenarioTitle: "Seeing Every Monitor Without Mirroring Yourself",
    projectImprint: "Nudge for Windows · Private · v0.2.0",
    year: "2026",
    attribution: "Solo build · Private repo (91 commits, Windows v0.2.0)",
    visibility: "private",
    repoUrl: null,
    stack: ["Rust", "Tauri v2", "Win32 UIA", "faster-whisper"],
    pages: [
      {
        pageNumber: 1,
        chapterLabel: "CHAPTER I · THE DESKTOP FRICTION",
        heading: "Alt-tabbing to ask an AI loses the exact window you are reading",
        body: "Most desktop AI tools sit in a separate browser tab. You have to stop working, take a screenshot, switch windows, paste the picture, and type out context. I wanted a calm helper that floats quietly at the top of Windows like a small pill and already understands what is on screen.",
        callout: {
          label: "DAILY PAIN",
          items: [
            "Constant window switching breaks focus during deep work.",
            "Manual screenshot pasting feels clunky and slow.",
            "Laptop and external monitors rarely share the same zoom scale."
          ]
        },
        footnote: "Goal: a quiet, screen-aware Windows companion with zero tab clutter."
      },
      {
        pageNumber: 2,
        chapterLabel: "CHAPTER II · THE HALL-OF-MIRRORS BUG",
        heading: "When an overlay takes a screenshot, it accidentally captures itself",
        body: "Two surprising operating-system quirks show up the moment you build a floating AI bar on Windows. First, the app ends up reading its own chat box inside screenshots, creating a weird feedback loop. Second, dragging it between a 150% laptop screen and a 100% monitor throws off coordinates.",
        callout: {
          label: "SYSTEMS PUZZLES",
          items: [
            "Capture loops make the assistant reply to its own previous text.",
            "Mixed-DPI scaling shifts bounding boxes off target.",
            "Orphan voice processes keep holding the microphone after exit."
          ]
        },
        footnote: "Web tutorials rarely warn you about real desktop window physics."
      },
      {
        pageNumber: 3,
        chapterLabel: "CHAPTER III · THE WINDOWS FIX",
        heading: "Hide the overlay from capture and respect every screen's scale",
        body: "I used the native Windows flag WDA_EXCLUDEFROMCAPTURE so Nudge stays completely visible to your eyes while remaining invisible to screenshots. For reading text cleanly, I combined Windows UI Automation trees with optical text reading (OCR) mapped per monitor scale.",
        callout: {
          label: "TURNING POINT",
          items: [
            "WDA_EXCLUDEFROMCAPTURE stops the hall-of-mirrors loop cleanly.",
            "UI Automation reads crisp text directly from app controls first.",
            "OCR fills in the gaps for images, slides, and custom canvases."
          ]
        },
        footnote: "Rule: fix desktop bugs with native OS primitives, not CSS guesses."
      },
      {
        pageNumber: 4,
        chapterLabel: "CHAPTER IV · THE BUILD",
        heading: "A compact Rust + Tauri v2 Dynamic Island with local voice",
        body: "Built across 91 commits as a lightweight Rust and Tauri v2 desktop app, Nudge expands gently from a slim top pill into a full assistant when summoned. For voice input, a local faster-whisper worker runs inside a Windows Job Object so closing Nudge tears down audio cleanly.",
        callout: {
          label: "WHAT WE BUILT",
          items: [
            "Dynamic Island floating pill tuned for mixed-DPI displays.",
            "Win32 screen reader blending UI Automation and OCR.",
            "Job-Object managed faster-whisper worker with clean shutdown."
          ]
        },
        footnote: "Stack: Rust, Tauri v2, Win32 APIs, and local faster-whisper."
      },
      {
        pageNumber: 5,
        chapterLabel: "CHAPTER V · REAL HARDWARE TESTS",
        heading: "Mocked web previews cannot test real microphones or hotkeys",
        body: "A browser preview looks fine even when real global hotkeys collide or a headset drops audio packets. Nudge forced me to test directly on the compiled Windows binary, verify live microphone capture, and check process teardown every single time the app closed.",
        callout: {
          label: "TRADE-OFF",
          items: [
            "Kept the repository private while polishing v0.2.0 internals.",
            "Prioritized low memory footprint over heavy bundled runtimes.",
            "Verified clean Job-Object exit so zero zombie processes linger."
          ]
        },
        footnote: "Lesson: desktop software is only verified on the real operating system."
      },
      {
        pageNumber: 6,
        chapterLabel: "CHAPTER VI · TAKEAWAY",
        heading: "Getting close to the OS teaches precision you cannot fake",
        body: "Nudge pushed me far outside normal web apps into Rust, window flags, screen scaling math, and child-process lifetimes. Every small detail feels obvious once fixed, yet getting it right takes patient measurement on real hardware.",
        callout: {
          label: "KEY LESSON",
          items: [
            "Native OS flags solve problems JavaScript hacks cannot.",
            "Always tie helper processes to a strict parent lifetime.",
            "Mixed-DPI math must be tested across real multi-monitor setups."
          ]
        },
        footnote: "Status: Private repository (91 commits · Windows v0.2.0)."
      }
    ]
  },
  {
    id: "skillverify",
    volumeCode: "VOL. 06",
    shelfRow: 2,
    category: "v1 -> v2 Rebuild",
    coverTone: "indigo",
    emblem: "credential-seal",
    scenarioTitle: "Replacing Binary Exam Rejections With Second Chances",
    projectImprint: "SkillVerify · CSE 4181 Team of 3",
    year: "2026",
    attribution: "Team of 3 · Led Backend, Auth/RBAC & Verified CV Engine",
    visibility: "public",
    repoUrl: "https://github.com/zeedan27/skillverify",
    liveUrl: "https://skillverify-iota.vercel.app",
    stack: ["NestJS 10", "React 18", "TypeScript", "MongoDB", "Puppeteer"],
    pages: [
      {
        pageNumber: 1,
        chapterLabel: "CHAPTER I · THE HIRING NOISE",
        heading: "Identical PDF resumes hide who can actually do the work",
        body: "Entry-level job posts attract hundreds of resumes claiming the exact same skills. Hiring teams spend hours guessing who is genuinely ready, while capable students with modest formatting struggle to prove their hands-on ability before an interview.",
        callout: {
          label: "TWO-SIDED PROBLEM",
          items: [
            "Recruiters drown in self-reported skill lists with no proof.",
            "Candidates need a fair way to show real competency early.",
            "Manual screening tests drain time on both sides."
          ]
        },
        footnote: "Built for UIU CSE 4181 Software Engineering course (team of 3)."
      },
      {
        pageNumber: 2,
        chapterLabel: "CHAPTER II · THE BINARY FLAW",
        heading: "Rejecting near-miss learners silently teaches them nothing",
        body: "Most testing portals are cold yes-or-no gates. Score one point below the cutoff and you get an automated rejection email with zero feedback on what to study next. We wanted an assessment flow that rewards honesty and helps near-miss learners actually improve.",
        callout: {
          label: "THE MISSING LOOP",
          items: [
            "Zero path from a close miss back to a fair retry.",
            "Public badges often leak private candidate emails or phone numbers.",
            "Early PHP prototypes got messy fast as roles grew."
          ]
        },
        footnote: "Turning a failed test into guided practice changes the whole product."
      },
      {
        pageNumber: 3,
        chapterLabel: "CHAPTER III · THE SECOND-CHANCE LOOP",
        heading: "Proctored quizzes plus a guided grooming track",
        body: "In SkillVerify, passing a role-specific quiz unlocks direct job applications and a verified skill badge. Missing the cutoff opens an employer-curated grooming track with focused lessons and checkpoint quizzes that earn candidates a real second attempt.",
        callout: {
          label: "TURNING POINT",
          items: [
            "Pass first time → verified badge + direct application unlock.",
            "Near miss → structured grooming track + earned retry.",
            "Employers see verified readiness, not just formatted PDFs."
          ]
        },
        footnote: "Goal: verify skill fairly while mentoring promising applicants."
      },
      {
        pageNumber: 4,
        chapterLabel: "CHAPTER IV · THE V2 REBUILD",
        heading: "Moving from PHP v1 into a typed NestJS + React monorepo",
        body: "We retired the early PHP version and rebuilt SkillVerify as a shared TypeScript monorepo. I led the NestJS backend, role-based access control for candidates and employers, MongoDB modeling, and the Puppeteer engine that prints clean verified PDF resumes automatically.",
        callout: {
          label: "WHAT WE BUILT",
          items: [
            "Shared TypeScript contracts keeping frontend and API in sync.",
            "Puppeteer verified CV generator producing crisp printable PDFs.",
            "Public verification links (/verify/:slug) backed by 12-character badge codes."
          ]
        },
        footnote: "Live at skillverify-iota.vercel.app (canonical repo zeedan27/skillverify)."
      },
      {
        pageNumber: 5,
        chapterLabel: "CHAPTER V · PRIVACY BALANCE",
        heading: "Proving credentials publicly without exposing personal data",
        body: "An employer clicking a verification link needs to trust immediately that a badge is real. At the same time, candidates cannot have their phone numbers, emails, or other applicants' rankings visible to strangers. We stripped every private field out of public views.",
        callout: {
          label: "TRADE-OFF",
          items: [
            "Public /verify pages show earned tier and quiz proof only.",
            "Candidates only ever see their own rank inside a company pool.",
            "Strict role guards separate recruiter and applicant endpoints."
          ]
        },
        footnote: "Trust comes from showing just enough proof and hiding everything private."
      },
      {
        pageNumber: 6,
        chapterLabel: "CHAPTER VI · TAKEAWAY",
        heading: "Shared contracts let a small student team move calmly",
        body: "Leading the backend on SkillVerify showed me how much faster a three-person team ships when both frontend and API import the exact same TypeScript shapes. Fewer misunderstandings meant we spent our energy on real user flows instead of chasing typos.",
        callout: {
          label: "KEY LESSON",
          items: [
            "One shared contract eliminates whole classes of API bugs.",
            "Separate public verification payloads from private user profiles.",
            "Software feels humane when it offers a clear path to improve."
          ]
        },
        footnote: "Live: skillverify-iota.vercel.app · Repo: github.com/zeedan27/skillverify."
      }
    ]
  },
  {
    id: "daak-v2",
    volumeCode: "VOL. 07",
    shelfRow: 2,
    category: "v1 -> v2 Rebuild",
    coverTone: "plum",
    emblem: "spatial-radar",
    scenarioTitle: "Separating Real Street Emergencies From Panic Noise",
    projectImprint: "Daak v1 → Daak v2 · Civic Dispatch",
    year: "2026",
    attribution: "Solo rebuild (Daak v2) evolved from Firestore prototype Daak v1",
    visibility: "public",
    repoUrl: "https://github.com/zeedan27/daak-app",
    liveUrl: "https://daak-v2.vercel.app",
    stack: ["Next.js 16", "Expo", "FastAPI", "PostGIS"],
    pages: [
      {
        pageNumber: 1,
        chapterLabel: "CHAPTER I · THE STREET REALITY",
        heading: "During a street incident, nobody knows which station to call",
        body: "If something frightening happens on a Dhaka road, citizens rarely know the exact local Thana police jurisdiction or how to share live location details quickly. Meanwhile, dispatchers receive scattered phone calls with little map context.",
        callout: {
          label: "CORE FRICTION",
          items: [
            "Citizens need one fast, obvious button under pressure.",
            "Police desks need map context and response timers together.",
            "Scattered tips waste crucial minutes at the start."
          ]
        },
        footnote: "Evolved from my early Firestore Daak v1 prototype into Daak v2."
      },
      {
        pageNumber: 2,
        chapterLabel: "CHAPTER II · THE FALSE-ALARM PROBLEM",
        heading: "One-tap panic buttons flood responders with accidental alerts",
        body: "An SOS button with no confirmation countdown fires constantly from pockets. Worse, if prank or duplicate reports hit a dispatcher queue with the same urgency as real emergencies, responders stop trusting the dashboard altogether.",
        callout: {
          label: "WHAT GOES WRONG",
          items: [
            "Pocket taps create noisy alerts with zero real emergency.",
            "Ten witnesses reporting the same event look like ten separate crises.",
            "High false-alarm rates cause alert fatigue for dispatchers."
          ]
        },
        footnote: "Real safety software must protect responder attention, not spam it."
      },
      {
        pageNumber: 3,
        chapterLabel: "CHAPTER III · THE TRIAGE DESIGN",
        heading: "A 5-second cancel window plus nearby witness corroboration",
        body: "I redesigned Daak v2 with two connected surfaces. Citizens get a 5-second cancelable SOS and Safe Walk timer so accidents are stopped easily. Police dispatchers get a 3-zone command desk where nearby reports inside 1 kilometer strengthen each other's credibility automatically.",
        callout: {
          label: "TURNING POINT",
          items: [
            "5-second countdown stops accidental pocket triggers.",
            "1 km PostGIS spatial checks group nearby corroborating alerts.",
            "5-factor scoring highlights likely urgent incidents first."
          ]
        },
        footnote: "Idea: combine spatial math with calm human review."
      },
      {
        pageNumber: 4,
        chapterLabel: "CHAPTER IV · THE BUILD",
        heading: "Next.js dispatch desk, Expo mobile app, and FastAPI triage",
        body: "Daak v2 connects a Next.js command desk, an Expo citizen app, a FastAPI service scoring five credibility signals, and PostGIS location queries inside Supabase. A Bangla and Banglish helper also maps natural street descriptions to the right Dhaka Metro Thana.",
        callout: {
          label: "WHAT WE BUILT",
          items: [
            "Live 3-zone simulated 999 police desk at daak-v2.vercel.app.",
            "FastAPI 5-factor triage service separating noise from urgency.",
            "PostGIS 1 km corroboration checks and live response-deadline (SLA) countdown timers."
          ]
        },
        footnote: "Stack: Next.js 16, Expo, FastAPI, Supabase PostGIS."
      },
      {
        pageNumber: 5,
        chapterLabel: "CHAPTER V · ANONYMITY VS. ABUSE",
        heading: "Protecting honest witnesses while stopping repeat pranksters",
        body: "Witnesses stay quiet if their full name appears on a public neighborhood feed. Yet moderators still need accountability if one account keeps flooding false alerts. I split the view cleanly: public feeds always show Anonymous Citizen, while staff policies guard internal abuse tracking.",
        callout: {
          label: "TRADE-OFF",
          items: [
            "Public maps show location safety trends, never reporter names.",
            "Role-locked internal logs deter coordinated prank spam.",
            "Clearly labeled live site as a simulated 999 demonstration."
          ]
        },
        footnote: "Civic software earns trust by balancing safety with privacy."
      },
      {
        pageNumber: 6,
        chapterLabel: "CHAPTER VI · TAKEAWAY",
        heading: "Maps turn raw reports into calm, actionable coordination",
        body: "Rebuilding Daak from v1 into v2 showed me how much clearer a complex problem becomes once you model real geography and responder workload. Dispatch desks work best when they surface the right signal quietly instead of shouting everything at once.",
        callout: {
          label: "KEY LESSON",
          items: [
            "Location-aware queries solve duplicate panic noise cleanly.",
            "Give citizens an easy cancel window before escalating.",
            "Design dual-surface apps around each side's real stress level."
          ]
        },
        footnote: "Live: daak-v2.vercel.app · Repo: github.com/zeedan27/daak-app."
      }
    ]
  },
  {
    id: "graft-suite",
    volumeCode: "VOL. 08",
    shelfRow: 2,
    category: "Agent Infra",
    coverTone: "teal",
    emblem: "graft-dag",
    scenarioTitle: "Teaching Agents to Heal Broken Web Integrations",
    projectImprint: "The Graft Suite · apigraft / shotgraft",
    year: "2026",
    attribution: "Solo tooling suite (apigraft & shotgraft public; clientgraft private)",
    visibility: "public",
    repoUrl: "https://github.com/zeedan27/apigraft",
    stack: ["TypeScript", "MCP SDK", "CDP", "GraftSpec v1.0"],
    pages: [
      {
        pageNumber: 1,
        chapterLabel: "CHAPTER I · FRAGILE INTEGRATIONS",
        heading: "AI agents break silently the day an API changes one field",
        body: "Connecting an AI agent to real web APIs usually starts as brittle glue code copied from outdated docs. When an endpoint renames a field, shifts a pagination token, or tightens auth, the agent guesses blindly and fails mid-task.",
        callout: {
          label: "DEVELOPER PAIN",
          items: [
            "Hand-written tool wrappers rot quickly as APIs evolve.",
            "Undocumented edge cases only appear in live traffic.",
            "Agents need clear, typed tools instead of raw curl guesswork."
          ]
        },
        footnote: "Motivation behind the Graft family: deterministic tool generation."
      },
      {
        pageNumber: 2,
        chapterLabel: "CHAPTER II · WHY HAND-CODING FAILS",
        heading: "Without a repeatable grader, every generated wrapper drifts",
        body: "Asking an AI to generate an entire MCP server in one prompt produces code that looks clean at a glance but forgets error handling, input bounds, or schema checks. You need a shared blueprint and strict automated grading rules before shipping any tool.",
        callout: {
          label: "QUALITY GAP",
          items: [
            "Looks-right wrappers fail on real pagination and 429 limits.",
            "Visual docs go stale whenever screenshots are taken by hand.",
            "No common spec connects probing, compiling, and showcase renders."
          ]
        },
        footnote: "Core insight: compile tools from a verified spec, then grade every rule."
      },
      {
        pageNumber: 3,
        chapterLabel: "CHAPTER III · THE GRAFT SPEC",
        heading: "One clean specification checked by 16 automated rules",
        body: "I designed GraftSpec v1.0.0 as a single structured description of an API's real endpoints, auth shapes, and outputs. ApiGraft compiles that spec into typed SDKs and MCP servers, then runs a 16-rule grader (G01 to G16) so broken wrappers never pass quietly.",
        callout: {
          label: "TURNING POINT",
          items: [
            "Single typed spec drives both SDK code and MCP tool schemas.",
            "16 deterministic grader rules catch missing validation early.",
            "Self-healing loop flags drifted endpoints explicitly."
          ]
        },
        footnote: "Rule: make the quality bar a script, never a polite suggestion."
      },
      {
        pageNumber: 4,
        chapterLabel: "CHAPTER IV · THE SUITE",
        heading: "ApiGraft for compilers, ShotGraft for clean showcase plates",
        body: "Alongside ApiGraft, I built ShotGraft as an offline mockup engine that renders crisp, repeatable product showcase plates with perceptually balanced (OKLCH) colors. Together with my private client-seam prober ClientGraft, the suite covers probing, building, grading, and presenting integrations.",
        callout: {
          label: "WHAT WE BUILT",
          items: [
            "apigraft: GraftSpec v1.0.0 SDK and MCP compiler with G01-G16 grader.",
            "shotgraft: offline deterministic mockup and showcase renderer.",
            "Private seam prober verifying real browser API contracts safely."
          ]
        },
        footnote: "Public repos: github.com/zeedan27/apigraft & zeedan27/shotgraft."
      },
      {
        pageNumber: 5,
        chapterLabel: "CHAPTER V · KEEPING OUTPUT HONEST",
        heading: "Refusing to ship silent fallback stubs inside generated tools",
        body: "The biggest temptation when building compilers is letting empty catch blocks or placeholder strings slide so a build turns green. I tuned the G01 to G16 rules to fail loudly whenever a tool drops real error context, hides auth failures, or invents fields.",
        callout: {
          label: "TRADE-OFF",
          items: [
            "Stricter grader rules slow the first build slightly.",
            "Explicit failure messages save hours of debugging later.",
            "Kept private prober repo closed while sharing clean core tools."
          ]
        },
        footnote: "A loud error at build time beats a silent bug in front of users."
      },
      {
        pageNumber: 6,
        chapterLabel: "CHAPTER VI · TAKEAWAY",
        heading: "Great agent tooling feels boring, strict, and predictable",
        body: "Building the Graft suite convinced me that the future of AI engineering is not flashier prompts. It is crisp specifications, typed tool contracts, automated graders, and honest failure reporting that let agents work reliably inside real software.",
        callout: {
          label: "KEY LESSON",
          items: [
            "Compile from real observed contracts, not memory.",
            "Grade generated code automatically before trusting it.",
            "Deterministic local tools make visual documentation effortless."
          ]
        },
        footnote: "Repository: github.com/zeedan27/apigraft."
      }
    ]
  },
  {
    id: "ai-learning-lab",
    volumeCode: "VOL. 09",
    shelfRow: 2,
    category: "AI Learning",
    coverTone: "sage",
    emblem: "cinema-frames",
    scenarioTitle: "Turning Dense Two-Column Papers Into Visual Intuition",
    projectImprint: "Papyr · MindWeave · ML Essentials RAG",
    year: "2026",
    attribution: "Solo learning suite · zeedan27/mindweave, papyr & ml-essentials-pdf-rag",
    visibility: "public",
    repoUrl: "https://github.com/zeedan27/mindweave",
    stack: ["Next.js 16", "FastAPI", "Manim", "ELK.js", "FAISS + BM25"],
    pages: [
      {
        pageNumber: 1,
        chapterLabel: "CHAPTER I · STUDY FATIGUE",
        heading: "Reading dense papers across ten open tabs breaks intuition",
        body: "Two-column academic PDFs force your eyes to bounce constantly between equations, tiny figure captions, and distant appendices. Combine that with two-hour YouTube lectures and scattered notes, and the core mental picture gets lost fast.",
        callout: {
          label: "LEARNING BOTTLENECK",
          items: [
            "Chat summaries turn rich math intuition into flat bullet points.",
            "Unlabeled AI mind maps invent facts with zero source links.",
            "PDF columns scramble when basic text extractors read straight across."
          ]
        },
        footnote: "Three focused tools built to fix how I actually study hard CS topics."
      },
      {
        pageNumber: 2,
        chapterLabel: "CHAPTER II · THE GROUNDING RULE",
        heading: "Every visual idea should point back to the exact page or second",
        body: "Before animating a concept or drawing a node on a canvas, I wanted one non-negotiable rule: keep the original source attached. If a card summarizes an idea, clicking it should jump straight to the exact PDF page number or YouTube timestamp.",
        callout: {
          label: "TRUST REQUIREMENT",
          items: [
            "Zero orphan claims floating without a citation pill.",
            "Clean collision-free graph layouts so big topics stay readable.",
            "Safe code execution when AI generates math animations."
          ]
        },
        footnote: "Visual learning only helps when you can verify every single claim."
      },
      {
        pageNumber: 3,
        chapterLabel: "CHAPTER III · THREE COMPLEMENTARY TOOLS",
        heading: "Cinema for intuition, graphs for connections, RAG for study notes",
        body: "Instead of stuffing everything into one bloated app, I built three sharp tools. Papyr turns manuscripts into narrated 4-act Manim videos. MindWeave maps PDFs and lectures into cited spatial graphs. ML Essentials RAG pairs FAISS and BM25 search inside a split study desk.",
        callout: {
          label: "TURNING POINT",
          items: [
            "Papyr: visual step-by-step animation with Edge-TTS voiceover.",
            "MindWeave: ELK.js knowledge canvas with active recall loops.",
            "ML Essentials RAG: hybrid keyword + vector textbook lookup."
          ]
        },
        footnote: "Each tool owns one distinct stage of deep technical learning."
      },
      {
        pageNumber: 4,
        chapterLabel: "CHAPTER IV · SAFETY & LAYOUT CRAFT",
        heading: "Sandboxing AI-written Manim code and taming graph spiderwebs",
        body: "Running Python animation scripts written by a language model can easily stall or fail LaTeX compilation. In Papyr, I added a code-structure (AST) safety gate and clean fallback scenes so every paper finishes reliably. In MindWeave, ELK.js keeps boxes neatly separated with clickable citation pills.",
        callout: {
          label: "WHAT WE BUILT",
          items: [
            "PyMuPDF band barriers preserve two-column reading order.",
            "Code-structure (AST) sandbox validates generated Manim code before rendering.",
            "Local-first in-browser database (IndexedDB) demo lets visitors explore MindWeave instantly."
          ]
        },
        footnote: "Public repos: mindweave, papyr, and ml-essentials-pdf-rag."
      },
      {
        pageNumber: 5,
        chapterLabel: "CHAPTER V · ZERO-FRICTION EXPLORING",
        heading: "Let curious learners click around before asking for an API key",
        body: "Requiring sign-ups and paid keys on screen one makes people bounce immediately. MindWeave ships with a rich local demo workspace saved in browser storage (IndexedDB) plus optional bring-your-own-key settings, so anyone can feel the spatial graph workflow in seconds.",
        callout: {
          label: "TRADE-OFF",
          items: [
            "Exported clean Obsidian and Anki cards instead of locking users in.",
            "Combined BM25 keywords with FAISS vectors for crisp formula recall.",
            "Focused on clarity of explanation over flashy visual clutter."
          ]
        },
        footnote: "Good study tools help you leave smarter, not stay trapped inside them."
      },
      {
        pageNumber: 6,
        chapterLabel: "CHAPTER VI · TAKEAWAY",
        heading: "Build tools that explain the world the way your brain thinks",
        body: "Creating Papyr, MindWeave, and ML Essentials RAG turned my own study frustrations into real software engineering practice. Watching a tricky research paper become a clean 4-act animation or a tidy cited graph never gets old.",
        callout: {
          label: "KEY LESSON",
          items: [
            "Ground AI outputs with clickable page and timestamp proofs.",
            "Always sandbox generated code before running it.",
            "Hybrid search (BM25 + vector) beats pure embeddings on technical text."
          ]
        },
        footnote: "Repository: github.com/zeedan27/mindweave."
      }
    ]
  },
  {
    id: "perf-scope-research",
    volumeCode: "VOL. 10",
    shelfRow: 2,
    category: "FYDP Research",
    coverTone: "obsidian",
    emblem: "ensemble-consensus",
    scenarioTitle: "Are Gold-Standard NLP Benchmarks Actually Golden?",
    projectImprint: "PERF 5-LLM Audit · S.C.O.P.E.",
    year: "2026",
    attribution: "Collaborative FYDP (Private Repo) + Solo zeedan27/scope-skill",
    visibility: "public",
    repoUrl: "https://github.com/zeedan27/scope-skill",
    stack: ["Python", "Kaggle 2xT4", "5-LLM Ensemble", "S.C.O.P.E."],
    pages: [
      {
        pageNumber: 1,
        chapterLabel: "CHAPTER I · QUESTIONING THE RULER",
        heading: "Every AI leaderboard assumes the answer key is spotless",
        body: "In natural language processing, thousands of papers compete for half a percent on famous test sets. Working under Asst. Prof. Md. Tarek Hasan at UIU, our final-year project asked a simple, slightly rebellious question: what if many of those 'gold-standard' human labels are actually noisy or biased?",
        callout: {
          label: "RESEARCH SCOPE",
          items: [
            "9 widely used NLP benchmarks audited side by side.",
            "Covers sentiment, emotion, hate speech, fake news, sarcasm, and stance.",
            "Goal: separate clear label errors from genuinely tricky text."
          ]
        },
        footnote: "Title: Are NLP Gold Standards Truly Golden? (UIU FYDP, in progress)."
      },
      {
        pageNumber: 2,
        chapterLabel: "CHAPTER II · WHY ONE MODEL IS NOT ENOUGH",
        heading: "A single AI judge simply swaps human bias for model bias",
        body: "If you ask one large model to grade a benchmark, you only discover where that single model disagrees with annotators. To get a fair, repeatable audit without paying massive API bills, we needed multiple independent model families voting together on free research GPUs.",
        callout: {
          label: "METHODOLOGY GAP",
          items: [
            "Single-model relabeling inherits that model's blind spots.",
            "Commercial APIs get expensive fast across 9 full benchmarks.",
            "Long multi-session experiments drift without strict tracking rules."
          ]
        },
        footnote: "Answer: a frozen 5-model zero-shot committee plus repeatable process gates."
      },
      {
        pageNumber: 3,
        chapterLabel: "CHAPTER III · THE 5-LLM ENSEMBLE",
        heading: "Five distinct open models voting across Kaggle 2xT4 GPUs",
        body: "Our PERF pipeline runs a frozen committee of five diverse models: Qwen3-8B, Granite-4.2-8B, Ministral-3-8B-Instruct, Olmo-3-7B-Instruct, and Llama-3.1-8B-Instruct. We audit sst5, goemotions, hatexplain, liar2, reuters21578, clinc150, isarcasm, mnli, and p_stance with saved threshold tables.",
        callout: {
          label: "TURNING POINT",
          items: [
            "Diverse model families reduce single-vendor echo chambers.",
            "All runs execute reproducibly on Kaggle 2xT4 GPU notebooks.",
            "Saved threshold tables make disagreement easy to inspect."
          ]
        },
        footnote: "FYDP repo stays private during active research; process skill is public."
      },
      {
        pageNumber: 4,
        chapterLabel: "CHAPTER IV · THE P_STANCE FINDING",
        heading: "Systematic AGAINST-bias surfaced across all 15 chunks",
        body: "I executed all 15 chunks of the p_stance stance-detection benchmark and analyzed where the five models unanimously disagreed with the original dataset label. The numbers revealed a systematic AGAINST-label bias, showing that nuanced political phrasing gets mislabeled far more often than expected.",
        callout: {
          label: "KEY FINDING",
          items: [
            "All 15 p_stance chunks completed and logged cleanly.",
            "Committed threshold tables for liar2, p_stance, reuters21578, and sst5.",
            "Clear split between unanimous errors and genuinely ambiguous ties."
          ]
        },
        footnote: "Good research documents uncertainty honestly instead of forcing guesses."
      },
      {
        pageNumber: 5,
        chapterLabel: "CHAPTER V · STAYING ORGANIZED WITH S.C.O.P.E.",
        heading: "How I keep long AI builds and research from drifting off course",
        body: "Running multi-week experiments alongside coding assistants taught me a hard lesson: without written checkpoints, context fades and specs drift silently. That frustration led me to write S.C.O.P.E. (scope-skill), the exact five-phase framework governing this portfolio and my shipped repos.",
        callout: {
          label: "WHAT WE BUILT",
          items: [
            "Public scope-skill enforces Specification, Connections, Build, Polish, and Gate 2.",
            "Baton-pass registry locks file ownership across parallel chats.",
            "Reverse-learn helps study complex codebases safely inside git worktrees."
          ]
        },
        footnote: "Public framework repo: github.com/zeedan27/scope-skill."
      },
      {
        pageNumber: 6,
        chapterLabel: "CHAPTER VI · TAKEAWAY",
        heading: "Questioning your own ruler makes every future system sharper",
        body: "Auditing nine famous NLP benchmarks alongside building repeatable engineering gates reinforced one core habit: never trust a label, metric, or green checkmark blindly until you inspect how it was produced. Discipline scales far better than hype.",
        callout: {
          label: "KEY LESSON",
          items: [
            "Inspect the dataset before celebrating a model score.",
            "Multi-model consensus beats single-prompt opinions.",
            "Written phase gates keep solo and team work consistently shippable."
          ]
        },
        footnote: "Public companion: github.com/zeedan27/scope-skill (FYDP repo private)."
      }
    ]
  }
];

export const flagshipProjectsData = [
  {
    id: "bedlam",
    name: "Bedlam",
    tagline: "Social alarm clock with audio-blind friend voice drops",
    description:
      "Full-stack web studio and Android beta app using native Kotlin AlarmManager, proof-to-dismiss missions, Traitor Snooze alerts, and Block > Allow Supabase privacy rules.",
    previewImage: "/images/projects/bedlam.webp",
    previewAlt: "Bedlam web studio interface showing social alarm scheduling and voice drop controls",
    previewCaption: "Live web studio · paired with Android v0.1.0-beta.1 Kotlin AlarmManager",
    visibility: "public",
    roleBadge: "Solo · Web + Android Beta",
    repoUrl: "https://github.com/zeedan27/bedlam",
    liveUrl: "https://bedlam-blond.vercel.app",
    stack: ["Next.js", "Expo", "Kotlin", "Supabase RLS"]
  },
  {
    id: "skillverify",
    name: "SkillVerify Platform",
    tagline: "Proctored skill verification and second-chance hiring",
    description:
      "Typed NestJS 10 and React 18 monorepo replacing a PHP v1 prototype with proctored quizzes, remedial grooming tracks, Puppeteer verified PDF resumes, and privacy-safe /verify/:slug badges.",
    previewImage: "/images/projects/skillverify.webp",
    previewAlt: "SkillVerify platform dashboard showcasing verified hiring pipelines and badge status",
    previewCaption: "Proctored assessment pipeline & tamper-proof credential verification",
    visibility: "public",
    roleBadge: "Team of 3 · Led Backend, Auth & CV",
    repoUrl: "https://github.com/zeedan27/skillverify",
    liveUrl: "https://skillverify-iota.vercel.app",
    stack: ["NestJS 10", "React 18", "TypeScript", "MongoDB", "Puppeteer"]
  },
  {
    id: "daak-v2",
    name: "Daak v2",
    tagline: "Dual-surface civic SOS and 3-zone police dispatch desk",
    description:
      "Evolved from Firestore prototype Daak v1 into a Next.js, Expo, and FastAPI platform featuring 5-second cancelable SOS, 1 km PostGIS corroboration, and 5-factor false-report triage.",
    previewImage: "/images/projects/daak-v2.webp",
    previewAlt: "Daak v2 simulated 999 civic dispatch command desk showing alert triage zones",
    previewCaption: "Simulated 999 dispatch desk · 1 km PostGIS corroboration & live SLA timers",
    visibility: "public",
    roleBadge: "Solo · v1 → v2 Civic Rebuild",
    repoUrl: "https://github.com/zeedan27/daak-app",
    liveUrl: "https://daak-v2.vercel.app",
    stack: ["Next.js 16", "Expo", "FastAPI", "PostGIS"]
  },
  {
    id: "nudge-win",
    name: "Nudge for Windows",
    tagline: "Screen-aware Dynamic Island AI companion in Rust",
    description:
      "Lightweight Rust and Tauri v2 desktop companion featuring mixed-DPI positioning, Win32 UI Automation plus OCR reading, WDA_EXCLUDEFROMCAPTURE privacy, and Job-Object faster-whisper voice.",
    previewImage: "/images/projects/nudge.webp",
    previewAlt: "Sanitized studio preview of Nudge Dynamic Island companion across mixed-DPI monitors",
    previewCaption: "Dynamic Island studio plate · mixed-DPI Win32 UIA/OCR & local voice",
    visibility: "private",
    roleBadge: "Private Repo · 91 Commits · Win v0.2",
    repoUrl: null,
    stack: ["Rust", "Tauri v2", "Win32 UIA", "faster-whisper"]
  },
  {
    id: "apigraft",
    name: "ApiGraft & The Graft Suite",
    tagline: "Self-healing SDK and 16-rule graded MCP compiler",
    description:
      "Compiles typed GraftSpec v1.0.0 blueprints into verified SDKs and MCP servers graded by G01 to G16 deterministic checks, paired with offline mockup engine ShotGraft.",
    previewImage: "/images/projects/apigraft.webp",
    previewAlt: "ApiGraft compiler architecture diagram illustrating GraftSpec v1.0.0 and G01 to G16 grading",
    previewCaption: "GraftSpec v1.0.0 pipeline · automated G01-G16 SDK & MCP verification",
    visibility: "public",
    roleBadge: "Solo · Compiler & MCP Infra",
    repoUrl: "https://github.com/zeedan27/apigraft",
    companionLink: { label: "ShotGraft", url: "https://github.com/zeedan27/shotgraft" },
    stack: ["TypeScript", "MCP SDK", "GraftSpec v1.0", "Node.js"]
  },
  {
    id: "mindweave",
    name: "MindWeave",
    tagline: "Cited spatial knowledge canvas for papers and lectures",
    description:
      "Next.js 16 and React Flow workspace turning PDFs, YouTube timestamps, and markdown notes into collision-free ELK.js maps with clickable citations, active recall, and Obsidian/Anki exports.",
    previewImage: "/images/projects/mindweave.webp",
    previewAlt: "MindWeave offline spatial knowledge canvas linking paper concepts and citations",
    previewCaption: "Local-first ELK.js graph canvas · PDF page & YouTube timestamp pills",
    visibility: "public",
    roleBadge: "Solo · Local-First AI Canvas",
    repoUrl: "https://github.com/zeedan27/mindweave",
    companionLink: { label: "Papyr", url: "https://github.com/zeedan27/papyr" },
    stack: ["Next.js 16", "React 19", "@xyflow/react", "ELK.js", "IndexedDB"]
  }
];

export const engineeringCraftData = [
  {
    id: "craft-diff-review",
    skillLabel: "Critical Thinking & Edge-Case Review",
    cvBuzzwordReplaced: "Replaces saying 'detail-oriented problem solver' on a CV",
    headline: "Catch subtle privacy and citation bugs before merge",
    description:
      "Every pull request gets traced with real boundary inputs so hidden leaks, missing source anchors, and silent fallbacks are caught early.",
    fragmentKind: "diff-review",
    loop: true,
    interactiveSpec: {
      repo: "zeedan27/mindweave",
      file: "canvas/elkLayout.ts",
      hunk: "@@ -41,9 +41,12 @@ layoutKnowledgeMap(nodes, mode)",
      beforeLine: "return attachPlaceholder(node);",
      afterLine: "return attachCitationPill(node.youtubeTs, node.pdfPage);",
      note: "Preserve exact YouTube MM:SS and PDF page citation pills before running ELK radial layout."
    }
  },
  {
    id: "craft-terminal-run",
    skillLabel: "Systematic Debugging & Reproducible Gates",
    cvBuzzwordReplaced: "Replaces saying 'strong debugging skills' with zero proof",
    headline: "Verify fast-to-slow with deterministic CLI checks",
    description:
      "Reproduce failures directly from symptoms, run seam tests first, build the real bundle, and scan full history for leaked secrets before calling anything done.",
    fragmentKind: "terminal-run",
    loop: false,
    interactiveSpec: {
      cwd: "~/portfolio",
      command: "npm run check && gitleaks detect --redact",
      steps: [
        { cmd: "tests/portfolio.test.mjs", detail: "contracts & XSS guards", status: "pass" },
        { cmd: "tests/bookshelf.test.mjs", detail: "spreads & filters", status: "pass" },
        { cmd: "vite build", detail: "static bundle", status: "pass" },
        { cmd: "gitleaks detect", detail: "0 leaks in git history", status: "pass" }
      ]
    }
  },
  {
    id: "craft-state-board",
    skillLabel: "Systems Decomposition & Contract Modeling",
    cvBuzzwordReplaced: "Replaces saying 'scalable architect' in a summary paragraph",
    headline: "Model explicit state transitions and shared schemas",
    description:
      "Break fuzzy requirements into clear legal transitions so UI buttons, backend endpoints, and database rules agree on what is allowed.",
    fragmentKind: "state-board",
    loop: false,
    interactiveSpec: {
      title: "SkillVerify & Bedlam Transition Board",
      columns: ["Locked", "In Progress", "Verified"],
      items: [
        { id: "sv-1", label: "Proctored quiz", stage: 0, guard: "Must pass cutoff" },
        { id: "sv-2", label: "Grooming track", stage: 1, guard: "Unlocks second try" },
        { id: "sv-3", label: "Public /verify badge", stage: 2, guard: "Strips private PII" },
        { id: "bd-1", label: "Audio-blind voice clip", stage: 0, guard: "Block > Allow RLS" }
      ]
    }
  },
  {
    id: "craft-ship-gates",
    skillLabel: "Execution Discipline & Ship Readiness",
    cvBuzzwordReplaced: "Replaces saying 'fast learner who delivers on time'",
    headline: "Ship in small vertical slices with honest release gates",
    description:
      "Lock specs first, keep every slice under 5 code files, verify rendered desktop and mobile views, and isolate previews before touching production.",
    fragmentKind: "ship-gates",
    loop: false,
    interactiveSpec: {
      title: "Cycle 03 Release Gate",
      gates: [
        { id: "g1", label: "Data schemas & plain-English copy locked", done: true },
        { id: "g2", label: "Slice scope kept at <= 5 src/ files", done: true },
        { id: "g3", label: "Fresh adversarial review completed", done: true },
        { id: "g4", label: "Desktop & mobile preview verified", done: false },
        { id: "g5", label: "Gate 2 passed before main merge", done: false }
      ]
    }
  }
];

export const workflowsSection = {
  repoUrl: "https://github.com/zeedan27/n8n-automations",
  items: [
    {
      id: "hf-paper-digest",
      name: "Hugging Face papers to Notion",
      category: "AI Research & RAG",
      tag: "Schedule + OpenAI",
      summary:
        "Runs daily to fetch trending Hugging Face papers, deduplicate against Notion, extract abstracts, summarize with OpenAI, and store clean reading rows.",
      workflowPath: "workflows/ai-research-and-rag/hf-paper-digest-to-notion.json",
      nodes: [
        {
          id: "hf-trigger",
          label: "Schedule Trigger",
          sub: "Daily 08:00",
          kind: "trigger",
          icon: "/assets/icons/n8n.svg",
          col: 0,
          row: 0,
          inspectorNote: "Starts the daily paper digest pipeline automatically on a fixed morning cron schedule."
        },
        {
          id: "hf-fetch",
          label: "Request HF Papers",
          sub: "HTTP GET",
          kind: "tool",
          icon: "/assets/icons/hugging-face.svg",
          col: 1,
          row: 0,
          inspectorNote: "Fetches the public Hugging Face Daily Papers HTML feed with zero private credentials."
        },
        {
          id: "hf-extract",
          label: "Extract & Split",
          sub: "Loop items",
          kind: "data",
          icon: "/assets/icons/python.svg",
          col: 2,
          row: -1,
          inspectorNote: "Parses paper cards, splits out individual entries, and processes each paper safely in sequence."
        },
        {
          id: "hf-check",
          label: "Check Notion",
          sub: "Deduplicate",
          kind: "data",
          icon: "/assets/icons/notion.svg",
          col: 2,
          row: 1,
          inspectorNote: "Queries the existing Notion database so already-saved papers are skipped instead of duplicated."
        },
        {
          id: "hf-llm",
          label: "OpenAI Analysis",
          sub: "Summarize",
          kind: "ai",
          icon: "/assets/icons/openai.svg",
          col: 3,
          row: 0,
          inspectorNote: "Reads the fetched paper abstract and produces a concise structured digest for fast scanning."
        },
        {
          id: "hf-store",
          label: "Store in Notion",
          sub: "Create row",
          kind: "action",
          icon: "/assets/icons/notion.svg",
          col: 4,
          row: 0,
          inspectorNote: "Writes the summarized title, tags, abstract takeaway, and paper link into the Notion reading log."
        }
      ],
      edges: [
        { from: "hf-trigger", to: "hf-fetch" },
        { from: "hf-fetch", to: "hf-extract" },
        { from: "hf-extract", to: "hf-check" },
        { from: "hf-check", to: "hf-llm", branchLabel: "New paper" },
        { from: "hf-llm", to: "hf-store" }
      ]
    },
    {
      id: "notion-supabase-rag",
      name: "Notion pages to Supabase RAG",
      category: "AI Research & RAG",
      tag: "Notion + pgvector",
      summary:
        "Watches newly added Notion pages, filters out non-text blocks, splits token chunks, computes OpenAI embeddings, and upserts vectors into Supabase pgvector.",
      workflowPath: "workflows/ai-research-and-rag/notion-supabase-vector-rag.json",
      nodes: [
        {
          id: "rag-trigger",
          label: "Notion Page Added",
          sub: "Trigger",
          kind: "trigger",
          icon: "/assets/icons/notion.svg",
          col: 0,
          row: 0,
          inspectorNote: "Fires whenever a new research note or documentation page appears inside the watched Notion database."
        },
        {
          id: "rag-retrieve",
          label: "Retrieve & Filter",
          sub: "Text blocks",
          kind: "data",
          icon: "/assets/icons/n8n.svg",
          col: 1,
          row: 0,
          inspectorNote: "Pulls child page blocks and strips non-text elements so vector chunks stay clean and searchable."
        },
        {
          id: "rag-split",
          label: "Token Splitter",
          sub: "Doc Loader",
          kind: "tool",
          icon: "/assets/icons/langchain.svg",
          col: 2,
          row: -1,
          inspectorNote: "Chunks concatenated markdown text with overlap so context is never cut awkwardly mid-sentence."
        },
        {
          id: "rag-embed",
          label: "OpenAI Embeddings",
          sub: "Vectorize",
          kind: "ai",
          icon: "/assets/icons/openai.svg",
          col: 2,
          row: 1,
          inspectorNote: "Turns each text chunk into dense numeric vectors for semantic similarity retrieval."
        },
        {
          id: "rag-store",
          label: "Supabase Vector",
          sub: "Upsert pgvec",
          kind: "action",
          icon: "/assets/icons/supabase.svg",
          col: 3,
          row: 0,
          inspectorNote: "Stores embedded chunks and metadata inside Supabase pgvector tables ready for downstream RAG answers."
        },
        {
          id: "rag-index",
          label: "Postgres Index",
          sub: "SQL ready",
          kind: "data",
          icon: "/assets/icons/postgres.svg",
          col: 4,
          row: 0,
          inspectorNote: "Makes updated notes immediately queryable via cosine similarity alongside structured SQL filters."
        }
      ],
      edges: [
        { from: "rag-trigger", to: "rag-retrieve" },
        { from: "rag-retrieve", to: "rag-split" },
        { from: "rag-retrieve", to: "rag-embed" },
        { from: "rag-split", to: "rag-store", branchLabel: "Chunks" },
        { from: "rag-embed", to: "rag-store", branchLabel: "Vectors" },
        { from: "rag-store", to: "rag-index" }
      ]
    },
    {
      id: "postgres-sql-agent",
      name: "PostgreSQL natural language agent",
      category: "Document & Data Ops",
      tag: "LangChain + SQL",
      summary:
        "Routes natural-language questions through an AI agent equipped with chat memory, live DB schema inspection, table definition lookup, and SQL query execution.",
      workflowPath: "workflows/document-and-data-ops/postgres-natural-language-agent.json",
      nodes: [
        {
          id: "sql-trigger",
          label: "Chat Trigger",
          sub: "User prompt",
          kind: "trigger",
          icon: "/assets/icons/n8n.svg",
          col: 0,
          row: 0,
          inspectorNote: "Accepts plain-English questions about tables, totals, or trends directly from the chat panel."
        },
        {
          id: "sql-agent",
          label: "AI SQL Agent",
          sub: "Tool router",
          kind: "ai",
          icon: "/assets/icons/langchain.svg",
          col: 2,
          row: 0,
          inspectorNote: "Plans which schema tool to call before writing SQL so table and column names stay grounded."
        },
        {
          id: "sql-model",
          label: "OpenAI Model",
          sub: "Reasoning",
          kind: "ai",
          icon: "/assets/icons/openai.svg",
          col: 1,
          row: -1,
          inspectorNote: "Translates plain-English questions into parameterized PostgreSQL queries using observed schema context."
        },
        {
          id: "sql-memory",
          label: "Chat History",
          sub: "Memory",
          kind: "memory",
          icon: "/assets/icons/n8n.svg",
          col: 1,
          row: 1,
          inspectorNote: "Keeps recent follow-up questions in scope so users can ask 'now break that down by month'."
        },
        {
          id: "sql-schema",
          label: "Get DB Schema",
          sub: "Table defs",
          kind: "tool",
          icon: "/assets/icons/postgres.svg",
          col: 3,
          row: -1,
          inspectorNote: "Inspects real database tables and column types first to eliminate hallucinated SQL fields."
        },
        {
          id: "sql-exec",
          label: "Execute SQL",
          sub: "Postgres",
          kind: "action",
          icon: "/assets/icons/postgres.svg",
          col: 4,
          row: 0,
          inspectorNote: "Runs the validated query against PostgreSQL and returns exact numeric rows back to the user."
        }
      ],
      edges: [
        { from: "sql-trigger", to: "sql-agent" },
        { from: "sql-model", to: "sql-agent", branchLabel: "Model" },
        { from: "sql-memory", to: "sql-agent", branchLabel: "Memory" },
        { from: "sql-schema", to: "sql-agent", branchLabel: "Tool" },
        { from: "sql-agent", to: "sql-exec" }
      ]
    },
    {
      id: "hitl-gmail-rag",
      name: "Human-in-the-loop Gmail RAG",
      category: "Assistant & Comms",
      tag: "IMAP + Approval",
      summary:
        "Reads inbound IMAP mail, summarizes context via DeepSeek R1 chain, drafts a reply with OpenAI + vector lookup, and waits for explicit Yes/No approval before sending.",
      workflowPath: "workflows/assistant-and-comms/hitl-gmail-triage-responder.json",
      nodes: [
        {
          id: "gm-trigger",
          label: "IMAP Trigger",
          sub: "Inbound mail",
          kind: "trigger",
          icon: "/assets/icons/gmail.svg",
          col: 0,
          row: 0,
          inspectorNote: "Detects incoming messages and converts raw email HTML into clean markdown text."
        },
        {
          id: "gm-sum",
          label: "Summarize Chain",
          sub: "DeepSeek R1",
          kind: "ai",
          icon: "/assets/icons/langchain.svg",
          col: 1,
          row: 0,
          inspectorNote: "Condenses long email threads into the core request, urgency, and required facts."
        },
        {
          id: "gm-draft",
          label: "Write Email Agent",
          sub: "OpenAI + RAG",
          kind: "ai",
          icon: "/assets/icons/openai.svg",
          col: 2,
          row: 0,
          inspectorNote: "Retrieves relevant knowledge base snippets via vector search and drafts a grounded reply."
        },
        {
          id: "gm-send-draft",
          label: "Send Draft",
          sub: "Ask human",
          kind: "tool",
          icon: "/assets/icons/telegram.svg",
          col: 3,
          row: -1,
          inspectorNote: "Delivers the proposed reply preview to a human reviewer so nothing sends silently."
        },
        {
          id: "gm-approve",
          label: "Approve? If",
          sub: "Yes / No gate",
          kind: "memory",
          icon: "/assets/icons/n8n.svg",
          col: 3,
          row: 1,
          inspectorNote: "Branches strictly on human approval: sends on Yes or loops back for revision on No."
        },
        {
          id: "gm-send",
          label: "Send Gmail Reply",
          sub: "Action",
          kind: "action",
          icon: "/assets/icons/gmail.svg",
          col: 4,
          row: 0,
          inspectorNote: "Dispatches the approved response back into the original email thread cleanly."
        }
      ],
      edges: [
        { from: "gm-trigger", to: "gm-sum" },
        { from: "gm-sum", to: "gm-draft" },
        { from: "gm-draft", to: "gm-send-draft" },
        { from: "gm-send-draft", to: "gm-approve" },
        { from: "gm-approve", to: "gm-send", branchLabel: "Approved" }
      ]
    }
  ]
};

export const skillsData = [
  {
    category: "Languages",
    items: "Python, TypeScript, JavaScript, Rust, Kotlin, C/C++, Java, SQL, HTML, CSS",
    icons: [
      { name: "Python", icon: "/assets/icons/python.svg" },
      { name: "TypeScript", icon: "/assets/icons/typescript.svg" },
      { name: "JavaScript", icon: "/assets/icons/javascript.svg" },
      { name: "Kotlin", icon: "/assets/icons/kotlin.svg" },
      { name: "C++", icon: "/assets/icons/c-plusplus.svg" }
    ]
  },
  {
    category: "Systems, Desktop & Mobile",
    items: "Rust, Tauri v2, Win32 UIA/OCR, Kotlin AlarmManager, Expo / React Native, WXT MV3",
    icons: [
      { name: "Kotlin", icon: "/assets/icons/kotlin.svg" },
      { name: "React", icon: "/assets/icons/react.svg" },
      { name: "Linux", icon: "/assets/icons/linux-tux.svg" }
    ]
  },
  {
    category: "Full-Stack & Databases",
    items: "Next.js 16, NestJS 10, React 18/19, FastAPI, PostgreSQL / PostGIS / pgvector, Supabase, MongoDB",
    icons: [
      { name: "React", icon: "/assets/icons/react.svg" },
      { name: "FastAPI", icon: "/assets/icons/fastapi.svg" },
      { name: "PostgreSQL", icon: "/assets/icons/postgres.svg" },
      { name: "Supabase", icon: "/assets/icons/supabase.svg" }
    ]
  },
  {
    category: "AI, RAG & LLM Evaluation",
    items: "PERF 5-LLM Ensemble, FAISS + BM25 Hybrid RAG, Manim, LangChain, MCP SDK, PyTorch",
    icons: [
      { name: "PyTorch", icon: "/assets/icons/pytorch.svg" },
      { name: "LangChain", icon: "/assets/icons/langchain.svg" },
      { name: "Hugging Face", icon: "/assets/icons/hugging-face.svg" },
      { name: "OpenAI", icon: "/assets/icons/openai.svg" }
    ]
  },
  {
    category: "Tooling & Verification",
    items: "Git, GitHub Actions, Docker, n8n, Cloudflare Pages, Vite, Playwright/CDP, Gitleaks · IBM Data Science Foundations",
    icons: [
      { name: "GitHub", icon: "/assets/icons/github.svg" },
      { name: "Docker", icon: "/assets/icons/docker.svg" },
      { name: "n8n", icon: "/assets/icons/n8n.svg" },
      { name: "Cloudflare", icon: "/assets/icons/cloudflare.svg" },
      { name: "Vite", icon: "/assets/icons/vitejs.svg" }
    ]
  }
];

export const archiveRepos = [
  {
    name: "papyr",
    summary: "Turns two-column research PDFs into narrated 4-act Manim scrollytelling videos with AST sandboxing.",
    tag: "AI Video",
    url: "https://github.com/zeedan27/papyr"
  },
  {
    name: "shotgraft",
    summary: "Offline deterministic product mockup and showcase plate renderer built with balanced OKLCH palettes.",
    tag: "Design Tooling",
    url: "https://github.com/zeedan27/shotgraft"
  },
  {
    name: "ml-essentials-pdf-rag",
    summary: "Hybrid FAISS and BM25 textbook study desk keeping mathematical formulas and citations intact.",
    tag: "RAG",
    url: "https://github.com/zeedan27/ml-essentials-pdf-rag"
  },
  {
    name: "reverse-learn",
    summary: "Citation-verified CS study and git-worktree Break & Fix lab workflow for deep codebase learning.",
    tag: "Learning Skill",
    url: "https://github.com/zeedan27/reverse-learn"
  },
  {
    name: "emailnator-extension",
    summary: "Chromium and Firefox MV3 browser extension for fast disposable inbox workflows.",
    tag: "Browser Ext",
    url: "https://github.com/zeedan27/emailnator-extension"
  },
  {
    name: "ShishuCare",
    summary: "NurtureAI bilingual Bangla/English pediatric triage app pairing WHO IMCI rules with Groq Llama-3.3.",
    tag: "Health AI",
    url: "https://github.com/zeedan27/ShishuCare"
  },
  {
    name: "scope-skill",
    summary: "Five-phase S.C.O.P.E. engineering framework with TDD slice gates and post-launch continuation tracks.",
    tag: "AI Agents",
    url: "https://github.com/zeedan27/scope-skill"
  },
  {
    name: "baton-pass-skill",
    summary: "Parallel AI chat coordinator using a shared CHATS.md registry, path ownership lanes, and handoff briefs.",
    tag: "Dev Tooling",
    url: "https://github.com/zeedan27/baton-pass-skill"
  },
  {
    name: "n8n-automations",
    summary: "Sanitized, import-ready n8n blueprints for HF digests, Supabase RAG, Postgres SQL agents, and Gmail triage.",
    tag: "Automation",
    url: "https://github.com/zeedan27/n8n-automations"
  },
  {
    name: "rea-web-skill",
    summary: "Web-first runtime DOM, bundle, and API contract analysis workflow for engineering investigations.",
    tag: "Web Systems",
    url: "https://github.com/zeedan27/rea-web-skill"
  }
];

export const contactData = {
  heading: "Seeking a software engineering internship",
  lead: "Based in Mohammadpur, Dhaka (UTC+6). Direct replies within 24 hours via ztkhan000@gmail.com.",
  email: "ztkhan000@gmail.com",
  phone: "+880 1738-262554",
  location: "Mohammadpur, Dhaka",
  githubUrl: "https://github.com/zeedan27",
  linkedinUrl: "https://linkedin.com/in/zesrabkhan",
  cvPdfUrl: "/cv/Zesrab-Tanjeel-Khan_CV.pdf"
};
