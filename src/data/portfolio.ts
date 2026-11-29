export type PaletteId = 'emerald' | 'violet' | 'blue' | 'amber';
export type ThemeMode = 'dark' | 'light';
export type ProjectFilter = 'all' | 'ai' | 'db' | 'data';

export interface PaletteConfig {
    id: PaletteId;
    name: string;
    desc: string;
    isDefault?: boolean;
    dark: {
        accent: string;
        strong: string;
        cool: string;
    };
    light: {
        accent: string;
        strong: string;
        cool: string;
    };
}

export interface ProjectItem {
    id: 'abot' | 'linkly' | 'price-trail' | 'house-price' | 'ngelo' | 'covercraft';
    name: string;
    shortTitle: string;
    label: string;
    categoryLabel: string;
    period: string;
    categories: Array<'ai' | 'db' | 'data' | 'web'>;
    featured: boolean;
    summary: string;
    description: string;
    focus: string;
    metrics: string[];
    tags: string[];
    liveUrl?: string;
    repoUrl?: string;
    primaryLink: string;
    domainBadge: string;
    livePillLabel: string;
    imageWebp: string;
    imagePng: string;
    imageAlt: string;
    hasEstimator?: boolean;
    isPrivateRepo?: boolean;
}

export interface SqlPreset {
    id: 'role' | 'stack' | 'apps';
    label: string;
    db: string;
    lines: string[];
    columns: string[];
    rows: Array<Array<{ text: string; tone: 'role' | 'accuracy' | 'impact' }>>;
}

export interface SkillCard {
    id: string;
    index: string;
    domain: string;
    title: string;
    pill: string;
    summary: string;
    tools: string[];
}

export interface TimelineEntry {
    id: string;
    period: string;
    current?: boolean;
    title: string;
    location: string;
    description: string;
}

export const OWNER = {
    name: 'Basith AbuSyed',
    monogram: 'BAS',
    roleTitle: 'Data & Analytics Engineer',
    currentRole: 'ML Data Associate II · Amazon',
    location: 'Madurai, Tamil Nadu, India',
    availability: 'Open to Remote & Hybrid Roles',
    targetLocations: 'Remote & Hybrid (Madurai, Coimbatore, Chennai)',
    email: 'bas.abu0802@gmail.com',
    githubUrl: 'https://github.com/abustark',
    linkedinUrl: 'https://www.linkedin.com/in/bas-abu/',
    resumePdf: '/assets/Basith_AbuSyed_Resume.pdf',
    formspreeUrl: 'https://formspree.io/f/xqaebqgb',
    siteUrl: 'https://abufolio.vercel.app/',
} as const;

export const HERO_ROLES = [
    'AI applications',
    'analyst insights',
    'SQL databases',
    'predictive models',
    'clean datasets',
    'AI workflows',
] as const;

export const HERO_METRICS = [
    { value: '3+', label: 'Years enterprise' },
    { value: '98%+', label: 'Data accuracy' },
    { value: '6', label: 'Live deployments' },
] as const;

export const PALETTES: PaletteConfig[] = [
    {
        id: 'emerald',
        name: 'Cyber Emerald',
        desc: 'Mint & Emerald dual-tone',
        isDefault: true,
        dark: { accent: '#10b981', strong: '#059669', cool: '#34d399' },
        light: { accent: '#047857', strong: '#065f46', cool: '#0f766e' },
    },
    {
        id: 'violet',
        name: 'Electric Violet',
        desc: 'Neon Purple & Indigo dual-tone',
        dark: { accent: '#c084fc', strong: '#a855f7', cool: '#818cf8' },
        light: { accent: '#7e22ce', strong: '#6b21a8', cool: '#4338ca' },
    },
    {
        id: 'blue',
        name: 'Electric Blue',
        desc: 'Cobalt & Sapphire dual-tone',
        dark: { accent: '#38bdf8', strong: '#0284c7', cool: '#60a5fa' },
        light: { accent: '#0369a1', strong: '#075985', cool: '#2563eb' },
    },
    {
        id: 'amber',
        name: 'Sunset Amber',
        desc: 'Amber Gold & Rose Coral dual-tone',
        dark: { accent: '#fbbf24', strong: '#f59e0b', cool: '#fb7185' },
        light: { accent: '#b45309', strong: '#92400e', cool: '#be123c' },
    },
];

// Documented ranking order (best project first) — enforced by scripts/check-site.mjs
export const PROJECTS: ProjectItem[] = [
    {
        id: 'abot',
        name: 'ABot — Multi-Model AI Chat Hub',
        shortTitle: 'ABot',
        label: 'Full-Stack AI Application · Jul 2025 – Present',
        categoryLabel: 'Full-Stack AI Application',
        period: 'Jul 2025 – Present',
        categories: ['ai', 'web'],
        featured: true,
        summary:
            'Architected a zero-framework vanilla ES modules AI chat hub routing 31 models across Google Gemini, Groq, NVIDIA NIM, and OpenRouter with real-time SSE streaming. Built a dual Express dev / Vercel serverless proxy with rate limiting, email-verified Firebase Auth, and Cloud Firestore chat storage with guest migration.',
        description:
            'A multi-model AI chat hub built with 13 vanilla ES modules and compiled Tailwind CSS, routing 31 configured models across Google Gemini, Groq, NVIDIA NIM, and OpenRouter with 100ms throttled SSE streaming and installable PWA support.',
        focus:
            'Designed a dual Express dev / Vercel serverless proxy (api/chat.js) with Firebase JWT verification, email-verified gates, per-uid and hashed-IP rate limits, 40/8k/200k payload caps, and a 55s upstream abort inside a 60s serverless limit.',
        metrics: ['31 models / 4 providers', '9 prompt presets', '4 test suites', 'Strict CSP PWA'],
        tags: ['Vanilla JavaScript', 'Node.js / Express', 'Vercel Serverless', 'SSE Streaming', 'Firebase Auth & Firestore', 'PWA'],
        liveUrl: 'https://abot-ai.vercel.app/',
        primaryLink: 'https://abot-ai.vercel.app/',
        domainBadge: 'abot-ai.vercel.app',
        livePillLabel: 'Live · Vercel',
        imageWebp: '/pics/projects/abot.webp',
        imagePng: '/pics/projects/abot.png',
        imageAlt: 'ABot multi-model AI chat hub screenshot',
        isPrivateRepo: true,
    },
    {
        id: 'linkly',
        name: 'Linkly — Link Management & Analytics Platform',
        shortTitle: 'Linkly',
        label: 'Database & Serverless Service · Aug 2025 – Present',
        categoryLabel: 'Database & Serverless Service',
        period: 'Aug 2025 – Present',
        categories: ['db', 'web'],
        featured: true,
        summary:
            'Engineered a link management platform and public REST API with dual Express dev and Vercel serverless production runtimes on MongoDB Atlas. Features atomic 302 click tracking with a single-query $facet aggregation pipeline for 30-day analytics, privacy-preserving rotating HMAC visitor tracking, SHA-256 hashed API keys, and GIS Google sign-in.',
        description:
            'A link management platform and public REST API built on Node.js/Express and MongoDB Atlas (Mongoose 7), pairing atomic 302 redirects and pre-aggregated daily click buckets with Firebase Google sign-in and a seeded 12-link live demo.',
        focus:
            'Engineered a single $facet aggregation pipeline for 30-day charts alongside referrer/device/country/UTM breakdowns, SHA-256 hashed revocable API keys (120 req/min limit), CSV export with formula-injection guards, and 36 automated tests.',
        metrics: ['17 API operations', '36 automated tests', 'Single-$facet analytics', 'OpenAPI 3.1'],
        tags: ['Node.js / Express', 'MongoDB Atlas', 'Mongoose ODM', 'Vercel Serverless', 'REST API (OpenAPI)', 'Firebase Auth'],
        liveUrl: 'https://linkly-link.vercel.app/',
        repoUrl: 'https://github.com/abustark/linkly',
        primaryLink: 'https://linkly-link.vercel.app/',
        domainBadge: 'linkly-link.vercel.app',
        livePillLabel: 'Live · Serverless',
        imageWebp: '/pics/projects/linkly.webp',
        imagePng: '/pics/projects/linkly.png',
        imageAlt: 'Linkly link management platform screenshot',
    },
    {
        id: 'price-trail',
        name: 'PriceTracked — Ecommerce Price Tracker',
        shortTitle: 'PriceTracked',
        label: 'Full-Stack Next.js 15 App · May 2026 – Present',
        categoryLabel: 'Full-Stack Next.js 15 App',
        period: 'May 2026 – Present',
        categories: ['ai', 'db', 'web'],
        featured: true,
        summary:
            'Engineered an automated ecommerce price tracker using Next.js 15 App Router, React 19, and MongoDB Atlas. Features dedicated scraping adapters for Amazon India, Flipkart, Myntra, and AJIO with SSRF protection, interactive SVG price-history charts, BUY/WAIT deal scoring, in-app target alerts, and Google sign-in with guest-watchlist migration.',
        description:
            'A full-stack Next.js 15 App Router + React 19 price tracker backed by the raw MongoDB 6.16 driver. Scrapes Amazon India, Flipkart, Myntra, and AJIO with JSON-LD/OG/regex adapters, SSRF guards, Auth.js Google OAuth, and guest-to-account watchlist claiming.',
        focus:
            'Built a hand-rolled 720x300 SVG PriceChart with 220-point downsampling, MRP overlay, crosshair + keyboard inspection, BUY NOW / FAIR PRICE / WAIT deal scoring, and daily cron rescans across 7 API paths.',
        metrics: ['Next.js 15 + React 19', '4 store adapters + fallback', '220-pt SVG chart', 'Daily Vercel Cron'],
        tags: ['Next.js 15', 'React 19', 'TypeScript', 'MongoDB Atlas', 'Auth.js', 'Vercel Cron'],
        liveUrl: 'https://pricetracked.vercel.app/',
        repoUrl: 'https://github.com/abustark/price-trail',
        primaryLink: 'https://pricetracked.vercel.app/',
        domainBadge: 'pricetracked.vercel.app',
        livePillLabel: 'Live · Next.js',
        imageWebp: '/pics/projects/price-trail.webp',
        imagePng: '/pics/projects/price-trail.png',
        imageAlt: 'PriceTracked ecommerce price tracker application screenshot',
    },
    {
        id: 'house-price',
        name: 'House Price Prediction — ML & Analytics (Bengaluru)',
        shortTitle: 'House Price ML',
        label: 'Machine Learning & Data Analysis · MCA Thesis',
        categoryLabel: 'Machine Learning & Data Analysis',
        period: 'MCA Thesis · 2024',
        categories: ['data'],
        featured: false,
        summary:
            'Final-year MCA thesis at The American College. Analyzed 13,320 Bengaluru housing records, engineered an 8-feature preprocessing pipeline with unit normalization and frequency encoding in src/encoding.py, and benchmarked Linear and Ridge baselines (R² = 0.644) against a tuned Random Forest Regressor (R² = 0.787). Deployed via a 4-page interactive Streamlit app and containerized FastAPI REST service.',
        description:
            'End-to-end regression pipeline trained on 13,320 Kaggle Bengaluru housing records comparing Linear Regression, Ridge (alpha=0.1 via 5-fold CV), and Random Forest (200 trees, min_samples_leaf=3), deployed via a 4-page Streamlit app and containerized FastAPI REST API.',
        focus:
            'Engineered sqft unit conversion (acres, sq.yards, guntha/ground to sqft) + range midpoints, train-only frequency encoding across ~1,305 locations and ~2,688 societies without data leakage, and log1p target transformation, achieving R² (log) 0.787 (CV 0.776) with 7 pytest tests.',
        metrics: ['13,320 records', 'R² 0.787 (CV 0.776)', '8-feature pipeline', 'FastAPI + Streamlit + Docker'],
        tags: ['Python 3.11', 'Scikit-learn', 'Pandas', 'FastAPI', 'Streamlit', 'Docker'],
        liveUrl: 'https://house-price-prediction-using-machine-learning-algorithms-9qccn.streamlit.app/',
        repoUrl: 'https://github.com/abustark/HOUSE-PRICE-PREDICTION-USING-MACHINE-LEARNING-ALGORITHMS',
        primaryLink: 'https://house-price-prediction-using-machine-learning-algorithms-9qccn.streamlit.app/',
        domainBadge: 'streamlit.app',
        livePillLabel: 'Live · Streamlit',
        imageWebp: '/pics/projects/house-price.webp',
        imagePng: '/pics/projects/house-price.png',
        imageAlt: 'House Price Prediction ML dashboard screenshot',
        hasEstimator: true,
    },
    {
        id: 'ngelo',
        name: 'N-GELO — Digital Marketplace for Developers',
        shortTitle: 'N-GELO',
        label: 'Developer Marketplace · Vue 3 & Next.js 16',
        categoryLabel: 'Developer Marketplace',
        period: 'Vue 3 & Next.js 16',
        categories: ['db', 'web'],
        featured: false,
        summary:
            'Rebuilt a BCA major project into a developer digital marketplace shipping from a unified spec across dual pixel-identical stacks: Vue 3 + Pinia + shadcn-vue and Next.js 16 + React 19 + Zustand. Features 14 developer products across 7 categories, faceted search, interactive code previews, coupon-supported cart, mock checkout with order generation, and buyer/seller/admin dashboards.',
        description:
            'Dual-stack digital marketplace for developer UI components and templates rebuilt from a Thiagarajar College BCA project into pixel-identical Vue 3 + Vite and Next.js 16 + React 19 apps driven by a unified 158-line spec.',
        focus:
            'Implemented 14 products across 7 developer categories with URL-synced search (?cat=&q=), code-first Preview/Code/Info product tabs, WELCOME20/NGELO10 coupon cart drawer, mock NG-XXXXXX checkout, and buyer/seller/admin dashboards.',
        metrics: ['Vue 3 + Next.js 16 twins', '14 developer products', '8 routes × 2 stacks', '3 live targets'],
        tags: ['Vue 3 / Next.js 16', 'Pinia / Zustand', 'shadcn UI', 'Tailwind CSS', 'TypeScript', 'Vercel'],
        liveUrl: 'https://ecom-seven-sand.vercel.app/',
        repoUrl: 'https://github.com/abustark/project_bmw',
        primaryLink: 'https://ecom-seven-sand.vercel.app/',
        domainBadge: 'ecom-seven-sand.vercel.app',
        livePillLabel: 'Live · Marketplace',
        imageWebp: '/pics/projects/ngelo.webp',
        imagePng: '/pics/projects/ngelo.png',
        imageAlt: 'N-GELO digital marketplace screenshot',
    },
    {
        id: 'covercraft',
        name: 'CoverCraft — AI Cover Letter Builder',
        shortTitle: 'CoverCraft',
        label: 'Applied AI · React 19 & Vercel Functions',
        categoryLabel: 'Applied AI',
        period: 'React 19 & Vercel Functions',
        categories: ['ai', 'web'],
        featured: false,
        summary:
            'Built an applied AI cover-letter generator with React 19, Vite, TypeScript, and Tailwind CSS v4. Features two Vercel serverless proxy functions that isolate OpenRouter keys and scrape job postings server-side to bypass CORS. Includes lazy-loaded PDF/DOCX resume parsing with optional AI reformatting, 16 mode-and-tone model routing paths, Google sign-in gating, and one-click PDF/DOCX export.',
        description:
            'A React 19 + Vite 6 + Tailwind CSS v4 AI cover-letter builder that tailors letters from uploaded PDF/DOCX resumes and pasted descriptions or posting URLs using OpenRouter free models (Nemotron 3 Ultra/Super & Gemma 4).',
        focus:
            'Engineered api/openrouter.ts and api/fetch-url.ts serverless proxies, lazy-loaded pdfjs-dist & mammoth parsing, jsPDF & docx export, a 4-mode × 4-tone prompt matrix (16 routing paths), Google OAuth gating, and localStorage draft history.',
        metrics: ['16 mode × tone paths', 'Lazy PDF/DOCX parse & export', '2 Vercel proxies', '34 commits'],
        tags: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Vercel Functions', 'OpenRouter', 'Google OAuth'],
        liveUrl: 'https://coverltr.vercel.app/',
        repoUrl: 'https://github.com/abustark/cover_letter_gen',
        primaryLink: 'https://github.com/abustark/cover_letter_gen',
        domainBadge: 'coverltr.vercel.app',
        livePillLabel: 'GitHub · Source',
        imageWebp: '/pics/projects/covercraft.webp',
        imagePng: '/pics/projects/covercraft.png',
        imageAlt: 'CoverCraft AI cover letter builder screenshot',
    },
];

export const TECH_STACK_MARQUEE = [
    'SQL',
    'Python',
    'Pandas',
    'Scikit-learn',
    'Power BI',
    'PostgreSQL',
    'MySQL',
    'MongoDB Atlas',
    'Streamlit',
    'Node.js',
    'Data Pipelines',
] as const;

export const SQL_PRESETS: Record<'role' | 'stack' | 'apps', SqlPreset> = {
    role: {
        id: 'role',
        label: '01 · Role',
        db: 'PostgreSQL',
        lines: [
            "SELECT role, accuracy, impact",
            "FROM amazon_enterprise_data",
            "WHERE candidate = 'Basith AbuSyed'",
            "  AND status = 'READY_TO_HIRE';",
        ],
        columns: ['ROLE', 'ACCURACY', 'IMPACT'],
        rows: [
            [
                { text: 'ML Data Assoc II', tone: 'role' },
                { text: '98.4%', tone: 'accuracy' },
                { text: '+16% team speed', tone: 'impact' },
            ],
        ],
    },
    stack: {
        id: 'stack',
        label: '02 · Stack',
        db: 'DuckDB',
        lines: [
            "SELECT tool, domain, benchmark",
            "FROM core_capabilities",
            "ORDER BY impact_score DESC",
            "LIMIT 2;",
        ],
        columns: ['TOOL', 'DOMAIN', 'BENCHMARK'],
        rows: [
            [
                { text: 'SQL & Python', tone: 'role' },
                { text: 'ETL / Audits', tone: 'accuracy' },
                { text: '3+ yrs @ Amazon', tone: 'impact' },
            ],
            [
                { text: 'Scikit-learn', tone: 'role' },
                { text: 'Random Forest', tone: 'accuracy' },
                { text: 'R² 0.787 (log)', tone: 'impact' },
            ],
        ],
    },
    apps: {
        id: 'apps',
        label: '03 · Deployments',
        db: 'Vercel Edge',
        lines: [
            "SELECT app, architecture, status",
            "FROM live_deployments",
            "WHERE production = true",
            "LIMIT 2;",
        ],
        columns: ['APP', 'ARCHITECTURE', 'STATUS'],
        rows: [
            [
                { text: 'ABot Hub', tone: 'role' },
                { text: '31 Models · SSE', tone: 'accuracy' },
                { text: '● Live', tone: 'impact' },
            ],
            [
                { text: 'PriceTracked', tone: 'role' },
                { text: 'Next.js 15 · Cron', tone: 'accuracy' },
                { text: '● Live', tone: 'impact' },
            ],
        ],
    },
};

export const PROFILE_JSON_LINES = [
    '{',
    '  "name": "Basith AbuSyed",',
    '  "role": "Data & Analytics",',
    '  "exp": "3+ yrs @ Amazon",',
    '  "status": "READY_TO_HIRE"',
    '}',
] as const;

export const SKILL_CARDS: SkillCard[] = [
    {
        id: 'analytics',
        index: '01 / Analytics',
        domain: 'Structured Querying & Business Intelligence',
        title: 'Data Analysis & SQL Querying',
        pill: 'Structured Querying & Business Intelligence',
        summary:
            'Extracting operational insights from large-scale multi-modal data, authoring optimized relational queries (MySQL & PostgreSQL), building automated Python data pipelines, and delivering executive dashboards via Power BI and MS Excel.',
        tools: ['SQL (MySQL & Postgres)', 'Python', 'Pandas', 'Power BI', 'MS Excel', 'Feature Engineering', 'ETL Pipelines'],
    },
    {
        id: 'ml',
        index: '02 / Modeling',
        domain: 'Supervised Learning & Benchmarking',
        title: 'Predictive ML & Modeling',
        pill: 'Supervised Learning & Benchmarking',
        summary:
            'End-to-end predictive modeling workflows: exploratory data analysis, data transformations, Random Forest and regression baseline benchmarking, and real-time interactive deployment on Streamlit.',
        tools: ['Scikit-learn', 'Pandas', 'NumPy', 'Random Forest', 'Regression Baselines', 'Jupyter Notebooks', 'Streamlit', 'Model Evaluation'],
    },
    {
        id: 'db',
        index: '03 / Databases',
        domain: 'Relational Schemas & Serverless Caching',
        title: 'Database Architecture & Backend Systems',
        pill: 'Relational Schemas & Serverless Caching',
        summary:
            'Designing normalized relational schemas and high-throughput document stores, engineering cached connection utilities in MongoDB Atlas to eliminate serverless query latency, and building secure REST APIs.',
        tools: ['PostgreSQL', 'MySQL', 'MongoDB Atlas', 'Firebase Firestore', 'Schema Design', 'Node.js & Express', 'REST APIs', 'Vercel Functions'],
    },
    {
        id: 'quality',
        index: '04 / Enterprise Rigor',
        domain: 'Amazon Enterprise Experience · 98%+ Accuracy',
        title: 'ML Data Operations & Pipeline Rigor',
        pill: 'Amazon Enterprise Experience · 98%+ Accuracy',
        summary:
            'Auditing enterprise multimodal training datasets (text, image, audio, video) at Amazon, authoring SQL & Python verification scripts, diagnosing throughput bottlenecks, and proposing workflow UX improvements that boosted team efficiency by 16%.',
        tools: ['Data Quality Audits', 'Dataset Reliability', 'Multimodal ML Datasets', 'SQL & Python Scripts', 'Throughput Escalation', '+16% Team Efficiency'],
    },
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
    {
        id: 'job',
        period: 'Aug 2023 — Present',
        current: true,
        title: 'ML Data Associate II · Amazon',
        location: 'Chennai, Tamil Nadu, India',
        description:
            'Maintained 98%+ data accuracy and integrity across large-scale multimodal ML datasets (text, image, audio, video) while exceeding productivity targets, reaching up to 240% of monthly goals. Authored SQL queries and operational Python scripts to validate data records, correct inconsistencies, and strengthen input quality for downstream model training pipelines. Evaluated internal tools via structured test workflows, delivering UI/UX enhancements that drove a 16% increase in team efficiency, and escalated critical throughput bottlenecks to technical engineering teams for rapid resolution.',
    },
    {
        id: 'mca',
        period: '2021 — 2023',
        title: 'Master of Computer Applications (MCA)',
        location: 'The American College · Madurai, Tamil Nadu, India',
        description:
            'Specialized in Advanced Database Management Systems, Machine Learning, Cloud Architectures, and Object-Oriented Software Design.',
    },
    {
        id: 'bca',
        period: '2018 — 2021',
        title: 'Bachelor of Computer Applications (BCA)',
        location: 'Thiagarajar College · Madurai, Tamil Nadu, India',
        description:
            'Foundations in Core Computer Science, Relational Database Normalization, Data Structures & Algorithms, and Web Development.',
    },
];

export const RESUME_PLAINTEXT = [
    'Basith AbuSyed — Data & Analytics Engineer',
    'bas.abu0802@gmail.com · linkedin.com/in/bas-abu · github.com/abustark · Madurai, India (Remote & Hybrid)',
    '',
    'SUMMARY',
    'Data & Analytics Engineer with 3+ years of enterprise experience at Amazon validating large-scale ML datasets with 98%+ accuracy. SQL & Python validation scripting, predictive modeling, and deployed AI applications.',
    '',
    'EXPERIENCE',
    'ML Data Associate II, Amazon — Chennai (Aug 2023 to Present). 98%+ data accuracy across multimodal datasets; productivity up to 240% of goals; SQL/Python validation tooling; workflow UX work driving +16% team efficiency.',
    '',
    'EDUCATION',
    'MCA, The American College, Madurai (2021-2023). BCA, Thiagarajar College, Madurai (2018-2021).',
    '',
    'SKILLS',
    'SQL, Python, Pandas, Scikit-learn, Power BI, PostgreSQL, MySQL, MongoDB Atlas, FastAPI, Streamlit, Node.js, React, TypeScript',
].join('\n');

export const ESTIMATOR_PRESETS = [
    { id: 'whitefield', label: '2 BHK Whitefield', sqft: 1150, bhk: 2, tier: 'metro' as const, amen: 'standard' as const },
    { id: 'indiranagar', label: '3 BHK Indiranagar', sqft: 1900, bhk: 3, tier: 'metro' as const, amen: 'luxury' as const },
    { id: 'koramangala', label: '4 BHK Koramangala', sqft: 2800, bhk: 4, tier: 'metro' as const, amen: 'luxury' as const },
] as const;

export const ESTIMATOR_RATES = { metro: 7500, suburban: 5200, developing: 3400 } as const;
export const ESTIMATOR_AMEN = { basic: 1, standard: 1.06, luxury: 1.15 } as const;
