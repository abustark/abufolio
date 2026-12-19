const projectDetails = {
    abot: {
        label: 'Full-Stack AI Application · Jul 2025 – Present',
        title: 'ABot — Multi-Model AI Chat Hub',
        description: 'A full-stack AI chat hub built with vanilla ES modules (zero UI frameworks) and compiled Tailwind CSS, routing 31 configured models across Google Gemini, Groq, NVIDIA NIM, and OpenRouter with real-time SSE streaming.',
        focus: 'Architected a dual Express dev / Vercel serverless proxy that isolates API keys, enforces per-IP rate limiting, and gates access. Implemented Firebase Auth (email verification, Google OAuth, 5-message guest mode) with Cloud Firestore rules and client-side chat history migration.',
        tags: ['Vanilla ES Modules', 'Node.js / Express', 'Vercel Serverless', 'SSE Streaming', 'Cloud Firestore', 'Firebase Auth', 'PWA', 'Tailwind CSS'],
        link: 'https://abot-ai.vercel.app/'
    },
    linkly: {
        label: 'Database & Serverless Service · Aug 2025 – Present',
        title: 'Linkly — Link Management & Analytics Platform',
        description: 'A full-stack link management platform and public REST API with dual local Express and Vercel serverless deployment, MongoDB Atlas with Mongoose 7, and zero-build vanilla ES2022 frontend.',
        focus: 'Engineered atomic 302 click tracking with pre-aggregated daily buckets powering 30-day analytics in a single $facet aggregation query. Built a public REST API (OpenAPI 3.1) with SHA-256 hashed revocable keys, rate limiting, privacy-conscious rotating HMAC visitor tracking, and Firebase Google sign-in.',
        tags: ['Node.js / Express', 'MongoDB Atlas', 'Mongoose ODM', 'Vercel Serverless', 'REST API (OpenAPI)', 'Firebase Auth', 'PWA'],
        link: 'https://linkly-link.vercel.app/'
    },
    'price-trail': {
        label: 'Full-Stack Next.js 15 App · May 2026 – Present',
        title: 'PriceTracked — Ecommerce Price Tracker',
        description: 'A full-stack ecommerce price tracking platform built with Next.js 15 App Router, React 19, TypeScript, and raw MongoDB driver. Monitors prices across Amazon India, Flipkart, Myntra, and AJIO with daily scheduled rescans, genuine observed price history, and coverage-qualified buy advice.',
        focus: 'Engineered multi-store scraping pipelines with identity-bound JSON-LD/OG/regex parsing, SSRF/DNS guards, retry/backoff, and proxy fallbacks. Built an atomic claim-scan-release scheduler with stale-lock recovery, hand-rolled timestamp-scaled SVG charts with 220-point downsampling, minimum-evidence BUY/FAIR/WAIT scoring, in-app target alerts, explicit idempotent guest-to-account watchlist claims, per-IP write rate limiting, and Vitest + Playwright CI gates.',
        tags: ['Next.js 15', 'React 19', 'TypeScript', 'MongoDB Atlas', 'Auth.js (Google OAuth)', 'Vercel Cron', 'SVG Charts', 'Vitest', 'Playwright'],
        link: 'https://pricetracked.vercel.app/'
    },
    'house-price': {
        label: 'Machine Learning & Data Analysis · MCA Thesis',
        title: 'House Price Prediction — ML & Analytics (Bengaluru)',
        description: 'Final Year MCA machine-learning research project at The American College. Built an end-to-end regression pipeline trained on 13,320 Bengaluru real-estate records, comparing Linear, Ridge, and Random Forest models.',
        focus: 'Engineered an 8-feature pipeline with unit conversions (acres/sq.yards to sqft), frequency encoding for ~1,305 locations and ~2,688 societies, and log1p target transformation without data leakage. Tuned Random Forest to best R² (log) 0.787 (CV 0.776) vs Linear/Ridge 0.644. Deployed with dual serving: 4-page Streamlit dashboard and FastAPI REST API with Docker and 7 pytest tests.',
        tags: ['Python 3.11', 'Scikit-learn', 'Pandas', 'FastAPI', 'Streamlit', 'Docker', 'pytest', 'NumPy'],
        link: 'https://house-price-prediction-using-machine-learning-algorithms-9qccn.streamlit.app/'
    },
    ngelo: {
        label: 'Developer Marketplace · Vue 3 & Next.js 16',
        title: 'N-GELO — Digital Marketplace for Developers',
        description: 'A dual-stack digital marketplace for developer UI components and templates, rebuilt from a college major project into pixel-identical Vue 3 (Pinia + shadcn-vue) and Next.js 16 (React 19 + Zustand + shadcn/ui) applications.',
        focus: 'Engineered code-first product pages with live interactive component previews, copyable code snippets, faceted shop filtering with URL synchronization, coupon-enabled cart drawers, mock checkout with NG-XXXXXX order generation, and role-based buyer/seller/admin dashboards.',
        tags: ['Vue 3', 'Next.js 16', 'React 19', 'Pinia & Zustand', 'shadcn UI', 'Tailwind CSS', 'Vite', 'TypeScript'],
        link: 'https://ecom-seven-sand.vercel.app/'
    },
    covercraft: {
        label: 'Applied AI · React 19 & Vercel Functions',
        title: 'CoverCraft — AI Cover Letter Builder',
        description: 'A full-stack AI productivity application built with React 19, Vite 6, Tailwind CSS v4, and TypeScript that drafts tailored, professional cover letters from resumes and job postings via OpenRouter free models.',
        focus: 'Engineered two Vercel serverless functions to secure OpenRouter keys and fetch job descriptions server-side past browser CORS restrictions. Implemented lazy-loaded client parsing for PDF and DOCX resumes with optional AI reformatting, a 4-mode × 4-tone routing matrix across Nemotron 3 and Gemma 4 models, and instant client export to PDF and DOCX.',
        tags: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS v4', 'Vercel Functions', 'OpenRouter', 'Google OAuth', 'PDF / DOCX Export'],
        link: 'https://github.com/abustark/cover_letter_gen'
    }};

const EMAIL_ADDRESS = 'bas.abu0802@gmail.com';

const PALETTES = [
    { id: 'emerald', name: 'Cyber Emerald', desc: 'Mint & Electric Cyan dual-tone', isDefault: true },
    { id: 'violet', name: 'Electric Violet', desc: 'Orchid Violet & Electric Sky dual-tone' },
    { id: 'blue', name: 'Electric Blue', desc: 'Electric Sky & Cobalt Indigo dual-tone' },
    { id: 'amber', name: 'Sunset Amber', desc: 'Amber Gold & Rose Coral dual-tone' }
];

const COMMAND_ACTIONS = [
    { type: 'nav', title: 'Home / Hero', subtitle: 'Data & Analytics Engineer Portfolio', target: '#home', badge: 'Section' },
    { type: 'nav', title: 'Role Fit & Pipeline', subtitle: 'Target roles: Data & Analytics, Data Analyst, AI Data, SQL', target: '#about', badge: 'Section' },
    { type: 'nav', title: 'Projects & Work', subtitle: 'ABot, Linkly, PriceTracked, House Price ML, N-GELO, CoverCraft', target: '#work', badge: 'Section' },
    { type: 'nav', title: 'Technical Skills', subtitle: 'SQL, Python, JavaScript, Scikit-learn, FastAPI, Power BI, Docker', target: '#skills', badge: 'Section' },
    { type: 'nav', title: 'Experience (Amazon)', subtitle: 'Amazon ML Data Associate II (Promoted Feb 2026)', target: '#experience', badge: 'Section' },
    { type: 'nav', title: 'Contact', subtitle: 'Open to Remote & Hybrid (Madurai, Coimbatore, Chennai)', target: '#contact', badge: 'Section' },
    
    // Palettes
    { type: 'palette', title: 'Theme: Cyber Emerald [Default]', subtitle: 'Mint & Electric Cyan dual-tone', palette: 'emerald', badge: 'Default' },
    { type: 'palette', title: 'Theme: Electric Violet', subtitle: 'Orchid Violet & Electric Sky dual-tone', palette: 'violet', badge: 'Color' },
    { type: 'palette', title: 'Theme: Electric Blue', subtitle: 'Electric Sky & Cobalt Indigo dual-tone', palette: 'blue', badge: 'Color' },
    { type: 'palette', title: 'Theme: Sunset Amber', subtitle: 'Amber Gold & Rose Coral dual-tone', palette: 'amber', badge: 'Color' },

    // Actions
    { type: 'action', title: 'Copy Email Address', subtitle: 'Copy bas.abu0802@gmail.com', action: 'copy-email', badge: 'Action' },
    { type: 'action', title: 'Toggle Dark / Light Theme', subtitle: 'Switch color theme', action: 'toggle-theme', badge: 'Action' },
    { type: 'action', title: 'Toggle Project View (Grid / List)', subtitle: 'Switch between visual grid and row list (Key: V)', action: 'toggle-view', badge: 'Action', keywords: 'view grid list' },
    { type: 'action', title: 'Keyboard Shortcuts Cheat Sheet', subtitle: 'View all keyboard navigation shortcuts (Key: ?)', action: 'open-shortcuts', badge: 'Action', keywords: 'shortcuts keys help' },
    { type: 'action', title: 'Open Resume (PDF)', subtitle: 'Quick look, download or copy plaintext', action: 'open-resume', badge: 'Action', keywords: '/resume resume cv' },
    { type: 'action', title: 'Copy Portfolio Link', subtitle: 'Share this website link', action: 'copy-link', badge: 'Action' },

    // Projects (ranked best-first matching PROJECT-INFO.md)
    { type: 'project', title: 'ABot — Multi-Model AI Chat Hub', subtitle: '31 Models across Gemini, Groq, NIM & OpenRouter', target: 'https://abot-ai.vercel.app/', badge: 'Live App' },
    { type: 'project', title: 'Linkly — Link Management Platform', subtitle: 'Serverless Vercel, MongoDB Atlas & REST API', target: 'https://linkly-link.vercel.app/', badge: 'Live Utility' },
    { type: 'project', title: 'PriceTracked — Ecommerce Price Tracker', subtitle: 'Next.js 15, React 19, MongoDB Atlas & Vercel Cron', target: 'https://pricetracked.vercel.app/', badge: 'Live App' },
    { type: 'project', title: 'House Price Prediction', subtitle: 'Streamlit Random Forest ML App (R² = 0.787)', target: 'https://house-price-prediction-using-machine-learning-algorithms-9qccn.streamlit.app/', badge: 'Live ML' },
    { type: 'project', title: 'N-GELO — Digital Marketplace', subtitle: 'Vue 3 & Next.js 16 Dual-Stack Storefront', target: 'https://ecom-seven-sand.vercel.app/', badge: 'Live App' },
    { type: 'project', title: 'CoverCraft — AI Cover Letter Builder', subtitle: 'React 19 + Vercel Functions (Live + Source)', target: 'https://coverltr.vercel.app/', badge: 'Live App' },

    // Shortcut queries (/amazon, /skills)
    { type: 'nav', title: '/amazon — Amazon Experience', subtitle: 'ML Data Associate II, validation highlights', target: '#experience', badge: 'Shortcut', keywords: '/amazon amazon' },
    { type: 'nav', title: '/skills — Technical Skills', subtitle: 'SQL, Python, JavaScript, Scikit-learn, Power BI, FastAPI, Docker', target: '#skills', badge: 'Shortcut', keywords: '/skills skills' },
    { type: 'nav', title: '/model — Price estimator', subtitle: 'Try the in-page ML estimate', target: '#price-estimator', badge: 'Shortcut', keywords: '/model model estimator' }
];

document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;
    const body = document.body;
    const header = document.getElementById('site-header');
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const navPanel = document.getElementById('nav-links');
    const menuToggle = document.getElementById('menu-toggle');
    const mobileScrim = document.getElementById('mobile-scrim');
    const themeToggle = document.getElementById('theme-toggle');
    const dynamicRole = document.getElementById('dynamic-role');
    const toast = document.getElementById('toast');
    const toastText = document.getElementById('toast-text');
    const commandMenu = document.getElementById('command-menu');
    const commandSearchInput = document.getElementById('command-search-input');
    const commandResults = document.getElementById('command-results');
    const cmdKeycap = document.getElementById('cmd-keycap');
    const projectDialog = document.getElementById('project-dialog');
    const resumeDialog = document.getElementById('resume-dialog');
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');

    // Shared reduced-motion flag (mirrors the CSS media query).
    const prefersReducedMotion = () =>
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const smoothScrollBehavior = () => (prefersReducedMotion() ? 'auto' : 'smooth');

    // Haptic taps — device vibration on touch screens (the physical half of
    // the CSS :active press feedback). Desktop pointers never vibrate.
    const canVibrate = () =>
        'vibrate' in navigator && window.matchMedia('(pointer: coarse)').matches;
    const tapHaptic = (pattern = 10) => {
        try {
            if (canVibrate()) navigator.vibrate(pattern);
        } catch {
            /* vibration unsupported — CSS press feedback still applies */
        }
    };

    document.addEventListener('click', (event) => {
        const target = event.target.closest('button, a, summary, input[type="checkbox"], input[type="range"], select');
        if (!target) return;
        tapHaptic(target.classList.contains('primary-button') ? [12, 30, 12] : 10);
    });

    // -------------------------------------------------------------
    // Living Bento Clock (Indian Standard Time + Foreign Visitor Support)
    // -------------------------------------------------------------
    const liveClockEl = document.getElementById('live-clock');
    const updateLiveClock = () => {
        if (!liveClockEl) return;
        try {
            const now = new Date();
            const istTime = new Intl.DateTimeFormat('en-GB', {
                timeZone: 'Asia/Kolkata',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: false
            }).format(now);

            // Detect visitor's local timezone
            let userTz = '';
            try {
                userTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
            } catch {}

            const isIndia = !userTz || userTz === 'Asia/Kolkata' || userTz === 'Asia/Calcutta';
            if (isIndia) {
                liveClockEl.textContent = `${istTime} IST`;
            } else {
                // Show both visitor's local time and IST
                const localTime = new Intl.DateTimeFormat('en-US', {
                    hour: 'numeric',
                    minute: '2-digit',
                    hour12: true
                }).format(now);

                let localAbbr = '';
                try {
                    const parts = new Intl.DateTimeFormat('en-US', { timeZoneName: 'short' }).formatToParts(now);
                    const tzPart = parts.find(p => p.type === 'timeZoneName');
                    if (tzPart) localAbbr = tzPart.value;
                } catch {}

                liveClockEl.textContent = `${istTime} IST · ${localTime}${localAbbr ? ' ' + localAbbr : ''}`;
            }
        } catch {
            liveClockEl.textContent = 'IST (UTC+5:30)';
        }
    };
    updateLiveClock();
    setInterval(updateLiveClock, 1000);

    // -------------------------------------------------------------
    // 1. Toast Notifications
    // -------------------------------------------------------------
    let toastTimer = null;
    const showToast = (message, isHtml = false) => {
        if (!toast || !toastText) return;
        if (isHtml) {
            toastText.innerHTML = message;
        } else {
            toastText.textContent = message;
        }
        toast.classList.add('show');
        window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(() => {
            toast.classList.remove('show');
        }, 2500);
    };

    // -------------------------------------------------------------
    // 2. Dynamic Theme Mouse Cursor (Desktop)
    // -------------------------------------------------------------
    function updateDynamicCursor() {
        // Native OS cursors retained for crisp zero-overhead pointer feedback
    }

    // -------------------------------------------------------------
    // 3. Interactive Dual-Tone Color Palette Switcher
    // -------------------------------------------------------------
    const paletteTrigger = document.getElementById('palette-trigger');
    let currentPaletteIndex = 0;

    const setPalette = (paletteName, notify = false) => {
        const foundIdx = PALETTES.findIndex(p => p.id === paletteName);
        currentPaletteIndex = foundIdx >= 0 ? foundIdx : 0;
        const activePal = PALETTES[currentPaletteIndex];

        root.setAttribute('data-palette', activePal.id);
        body.setAttribute('data-palette', activePal.id);

        try {
            localStorage.setItem('portfolio-palette', activePal.id);
        } catch {}

        const nextPal = PALETTES[(currentPaletteIndex + 1) % PALETTES.length];
        paletteTrigger?.setAttribute('aria-label', `Color palette: ${activePal.name}. Switch to ${nextPal.name}`);
        paletteTrigger?.setAttribute('title', `${activePal.name} palette — click for ${nextPal.name}`);

        updateDynamicCursor();

        if (notify) {
            if (activePal.isDefault) {
                showToast(`Theme: ${activePal.name} · ${activePal.desc} <span class="toast-default-badge">DEFAULT</span>`, true);
            } else {
                showToast(`Theme: ${activePal.name} · ${activePal.desc}`);
            }
        }
    };

    try {
        const savedPalette = localStorage.getItem('portfolio-palette') || 'emerald';
        setPalette(savedPalette, false);
    } catch {
        setPalette('emerald', false);
    }

    // Instant cycle on click
    paletteTrigger?.addEventListener('click', (e) => {
        e.preventDefault();
        const nextIndex = (currentPaletteIndex + 1) % PALETTES.length;
        setPalette(PALETTES[nextIndex].id, true);
    });

    // -------------------------------------------------------------
    // 4. Dynamic Headline Typewriter (Persists Active Role Across Refreshes)
    // -------------------------------------------------------------
    const initDynamicRole = () => {
        if (!dynamicRole) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const roles = (dynamicRole.dataset.roles || '')
            .split(',')
            .map((role) => role.trim())
            .filter(Boolean);
        if (!roles.length) return;

        const STORAGE_KEY = 'abufolio_hero_role_index';
        let roleIndex = 0;
        try {
            const saved = sessionStorage.getItem(STORAGE_KEY);
            if (saved !== null) {
                const parsed = parseInt(saved, 10);
                if (!isNaN(parsed) && parsed >= 0 && parsed < roles.length) {
                    roleIndex = parsed;
                }
            }
        } catch {}

        dynamicRole.textContent = roles[roleIndex];
        let letterIndex = roles[roleIndex].length;
        let deleting = true;

        const tick = () => {
            const word = roles[roleIndex];
            const currentSlice = word.slice(0, letterIndex);
            dynamicRole.textContent = currentSlice || '\u00A0';

            if (deleting) {
                letterIndex -= 1;
                if (letterIndex <= 0) {
                    deleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                    try {
                        sessionStorage.setItem(STORAGE_KEY, String(roleIndex));
                    } catch {}
                }
            } else {
                letterIndex += 1;
                if (letterIndex >= roles[roleIndex].length) {
                    deleting = true;
                    try {
                        sessionStorage.setItem(STORAGE_KEY, String(roleIndex));
                    } catch {}
                    window.setTimeout(tick, 1600);
                    return;
                }
            }

            window.setTimeout(tick, deleting ? 45 : 85);
        };

        window.setTimeout(tick, 1000);
    };

    initDynamicRole();

    // -------------------------------------------------------------
    // 4b. Hero SQL & Data Signal Console (Interactive Execution)
    // -------------------------------------------------------------
    const tabBtnSql = document.getElementById('tab-btn-sql');
    const tabBtnProfile = document.getElementById('tab-btn-profile');
    const paneSql = document.getElementById('pane-sql');
    const paneProfile = document.getElementById('pane-profile');
    const sqlRunBtn = document.getElementById('sql-run-trigger');
    const sqlStatus = document.getElementById('sql-status');
    const sqlResults = document.getElementById('sql-results');

    const terminalLangBadge = document.querySelector('.terminal-lang-badge');

    const switchTerminalTab = (tab) => {
        if (tab === 'sql') {
            tabBtnSql?.classList.add('active');
            tabBtnSql?.setAttribute('aria-selected', 'true');
            tabBtnProfile?.classList.remove('active');
            tabBtnProfile?.setAttribute('aria-selected', 'false');
            if (terminalLangBadge) terminalLangBadge.textContent = 'SQL v2.4';
            if (paneSql) {
                paneSql.hidden = false;
                paneSql.classList.add('active');
            }
            if (paneProfile) {
                paneProfile.hidden = true;
                paneProfile.classList.remove('active');
            }
        } else {
            tabBtnProfile?.classList.add('active');
            tabBtnProfile?.setAttribute('aria-selected', 'true');
            tabBtnSql?.classList.remove('active');
            tabBtnSql?.setAttribute('aria-selected', 'false');
            if (terminalLangBadge) terminalLangBadge.textContent = 'JSON';
            if (paneProfile) {
                paneProfile.hidden = false;
                paneProfile.classList.add('active');
            }
            if (paneSql) {
                paneSql.hidden = true;
                paneSql.classList.remove('active');
            }
        }
    };

    tabBtnSql?.addEventListener('click', () => switchTerminalTab('sql'));
    tabBtnProfile?.addEventListener('click', () => switchTerminalTab('profile'));

    const sqlQueryDisplay = document.getElementById('sql-query-display');
    const sqlLineNumbers = document.querySelector('#pane-sql .sql-line-numbers');
    const sqlPresetBtns = Array.from(document.querySelectorAll('[data-sql-preset]'));

    const SQL_PRESETS = {
        role: {
            sqlHtml: `<span class="sql-keyword">SELECT</span> role, accuracy, impact
<span class="sql-keyword">FROM</span> amazon_enterprise_data
<span class="sql-keyword">WHERE</span> candidate = <span class="sql-string">'Basith AbuSyed'</span>
  <span class="sql-keyword">AND</span> status = <span class="sql-string">'READY_TO_HIRE'</span>;`,
            lines: 4,
            db: 'PostgreSQL',
            columns: ['ROLE', 'ACCURACY', 'IMPACT'],
            rows: [
                [
                    '<span class="sql-badge-role">ML Data Assoc II</span>',
                    '<span class="sql-badge-accuracy">98%+</span>',
                    '<span class="sql-badge-impact">Up to 240% goal</span>'
                ]
            ]
        },
        stack: {
            sqlHtml: `<span class="sql-keyword">SELECT</span> tool, domain, exp
<span class="sql-keyword">FROM</span> core_capabilities
<span class="sql-keyword">ORDER BY</span> proficiency <span class="sql-keyword">DESC</span>
<span class="sql-keyword">LIMIT</span> <span class="sql-string">2</span>;`,
            lines: 4,
            db: 'DuckDB',
            columns: ['TOOL', 'DOMAIN', 'EXP'],
            rows: [
                [
                    '<span class="sql-badge-role">SQL &amp; Python</span>',
                    '<span class="sql-badge-accuracy">ETL / ML</span>',
                    '<span class="sql-badge-impact">3+ yrs</span>'
                ],
                [
                    '<span class="sql-badge-role">Scikit-learn</span>',
                    '<span class="sql-badge-accuracy">R² 0.787</span>',
                    '<span class="sql-badge-impact">Production</span>'
                ]
            ]
        },
        apps: {
            sqlHtml: `<span class="sql-keyword">SELECT</span> app, stack, status
<span class="sql-keyword">FROM</span> live_deployments
<span class="sql-keyword">WHERE</span> production = <span class="sql-string">true</span>
<span class="sql-keyword">LIMIT</span> <span class="sql-string">2</span>;`,
            lines: 4,
            db: 'Vercel Edge',
            columns: ['APP', 'STACK', 'STATUS'],
            rows: [
                [
                    '<span class="sql-badge-role">ABot Hub</span>',
                    '<span class="sql-badge-accuracy">31 Models</span>',
                    '<span class="sql-badge-impact">● Live</span>'
                ],
                [
                    '<span class="sql-badge-role">PriceTracked</span>',
                    '<span class="sql-badge-accuracy">Next.js 15</span>',
                    '<span class="sql-badge-impact">● Live</span>'
                ]
            ]
        }
    };

    let currentSqlPreset = 'role';
    let sqlExecutionTimer = null;

    const renderSqlTable = (preset) => {
        if (!sqlResults || !preset) return;
        const dbPill = sqlResults.querySelector('.sql-db-pill');
        if (dbPill) dbPill.textContent = preset.db;
        const thead = sqlResults.querySelector('thead');
        const tbody = sqlResults.querySelector('tbody');
        if (thead) {
            thead.innerHTML = `<tr>${preset.columns.map((c) => `<th>${c}</th>`).join('')}</tr>`;
        }
        if (tbody) {
            tbody.innerHTML = preset.rows.map((r) => `<tr>${r.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('');
        }
    };

    const runMockSqlQuery = () => {
        if (!sqlRunBtn || !sqlStatus) return;
        if (sqlExecutionTimer) {
            clearTimeout(sqlExecutionTimer);
            sqlExecutionTimer = null;
        }
        const preset = SQL_PRESETS[currentSqlPreset] || SQL_PRESETS.role;
        const rowCount = preset.rows.length;
        sqlRunBtn.setAttribute('disabled', 'true');
        sqlRunBtn.classList.add('is-running');
        sqlStatus.textContent = 'Executing query on replica...';
        sqlStatus.classList.add('executing');

        if (sqlResults && !sqlResults.hidden) {
            sqlResults.style.opacity = '0.5';
        }

        sqlExecutionTimer = setTimeout(() => {
            const execMs = Math.floor(Math.random() * 8 + 11);
            renderSqlTable(preset);
            if (sqlResults) {
                sqlResults.hidden = false;
                sqlResults.style.opacity = '1';
                const headerSpan = sqlResults.querySelector('.sql-result-header span');
                if (headerSpan) headerSpan.textContent = `RESULT SET (${rowCount} ${rowCount === 1 ? 'row' : 'rows'} · ${execMs}ms)`;
            }
            sqlStatus.textContent = `✓ ${rowCount} ${rowCount === 1 ? 'row' : 'rows'} returned in ${execMs}ms`;
            sqlStatus.classList.remove('executing');
            sqlRunBtn.removeAttribute('disabled');
            sqlRunBtn.classList.remove('is-running');
            sqlExecutionTimer = null;
        }, 280);
    };

    sqlPresetBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const key = btn.dataset.sqlPreset;
            const preset = SQL_PRESETS[key];
            if (!preset) return;
            currentSqlPreset = key;
            sqlPresetBtns.forEach((b) => {
                const active = b === btn;
                b.classList.toggle('active', active);
                b.setAttribute('aria-pressed', String(active));
            });
            if (sqlQueryDisplay) sqlQueryDisplay.innerHTML = preset.sqlHtml;
            if (sqlLineNumbers) {
                sqlLineNumbers.innerHTML = Array.from({ length: preset.lines }, (_, i) => `<span>${i + 1}</span>`).join('');
            }
            // Reset query results and status so user clicks "Run Query" to execute
            if (sqlExecutionTimer) {
                clearTimeout(sqlExecutionTimer);
                sqlExecutionTimer = null;
            }
            if (sqlResults) {
                sqlResults.hidden = true;
            }
            if (sqlStatus) {
                sqlStatus.textContent = 'Ready to execute';
                sqlStatus.classList.remove('executing');
            }
            if (sqlRunBtn) {
                sqlRunBtn.removeAttribute('disabled');
                sqlRunBtn.classList.remove('is-running');
            }
        });
    });

    sqlRunBtn?.addEventListener('click', runMockSqlQuery);

    // -------------------------------------------------------------
    // 5. Theme Toggle & State
    // -------------------------------------------------------------
    const applyTheme = (theme) => {
        const light = theme === 'light';
        body.classList.toggle('light-mode', light);
        body.classList.toggle('dark-mode', !light);
        root.classList.toggle('light-mode', light);
        root.classList.toggle('dark-mode', !light);
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#f8fafc' : '#090e14');
        const themeAction = light ? 'Switch to dark theme' : 'Switch to light theme';
        themeToggle?.setAttribute('aria-label', themeAction);
        themeToggle?.setAttribute('title', themeAction);
        updateDynamicCursor();
    };

    try {
        const savedTheme = localStorage.getItem('portfolio-theme');
        if (savedTheme) {
            applyTheme(savedTheme);
        } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
            applyTheme('light');
        } else {
            applyTheme('dark');
        }
    } catch {
        applyTheme('dark');
    }

    const toggleTheme = () => {
        const nextTheme = body.classList.contains('light-mode') ? 'dark' : 'light';
        applyTheme(nextTheme);
        try {
            localStorage.setItem('portfolio-theme', nextTheme);
        } catch {}
        showToast(`Switched to ${nextTheme} mode`);
    };

    themeToggle?.addEventListener('click', toggleTheme);

    // -------------------------------------------------------------
    // 6. Mobile Navigation Drawer & Scrim
    // -------------------------------------------------------------
    const closeMobileMenu = () => {
        navPanel?.classList.remove('open');
        mobileScrim?.classList.remove('open');
        body.classList.remove('menu-open');
        menuToggle?.setAttribute('aria-expanded', 'false');
        menuToggle?.setAttribute('aria-label', 'Open mobile navigation menu');
    };

    menuToggle?.addEventListener('click', () => {
        const isOpen = navPanel?.classList.toggle('open');
        mobileScrim?.classList.toggle('open', Boolean(isOpen));
        body.classList.toggle('menu-open', Boolean(isOpen));
        menuToggle.setAttribute('aria-expanded', String(Boolean(isOpen)));
        menuToggle.setAttribute('aria-label', isOpen ? 'Close mobile navigation menu' : 'Open mobile navigation menu');
    });

    mobileScrim?.addEventListener('click', closeMobileMenu);
    mobileScrim?.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && body.classList.contains('menu-open')) {
            closeMobileMenu();
            menuToggle?.focus();
        }
    });

    // -------------------------------------------------------------
    // 7. Smooth Scroll & Active Nav Pill Sliding Indicator
    // -------------------------------------------------------------
    const navIndicator = document.getElementById('nav-indicator');

    const updateNavIndicator = () => {
        if (!navIndicator || window.innerWidth <= 960) {
            if (navIndicator) navIndicator.style.opacity = '0';
            return;
        }
        const activeLink = navLinks.find((link) => link.classList.contains('active'));
        if (activeLink && activeLink.offsetParent !== null) {
            navIndicator.style.transform = `translateX(${activeLink.offsetLeft}px)`;
            navIndicator.style.width = `${activeLink.offsetWidth}px`;
            navIndicator.style.opacity = '1';
        } else {
            navIndicator.style.opacity = '0';
        }
    };

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (event) => {
            const targetId = anchor.getAttribute('href');
            if (!targetId || targetId === '#') return;

            const target = document.querySelector(targetId);
            if (!target) return;

            event.preventDefault();
            closeMobileMenu();
            target.scrollIntoView({ behavior: smoothScrollBehavior(), block: 'start' });

            if (anchor.classList.contains('nav-link')) {
                navLinks.forEach((link) => link.classList.toggle('active', link === anchor));
                updateNavIndicator();
            }
        });
    });

    const updateScrollState = () => {
        header?.classList.toggle('is-scrolled', window.scrollY > 20);
    };

    // -------------------------------------------------------------
    // Career Trace Branch Energy Pulse (Bottom-to-Top Once On Scroll)
    // -------------------------------------------------------------
    const traceLayout = document.querySelector('.trace-layout');
    const tracePulse = document.getElementById('trace-branch-pulse');
    let lastScrollPos = window.scrollY || document.documentElement.scrollTop;
    let tracePulseFired = false;

    const checkTracePulse = () => {
        if (!traceLayout || !tracePulse) return;
        if (prefersReducedMotion()) return;

        const currentScrollPos = window.scrollY || document.documentElement.scrollTop;
        const scrollingUp = currentScrollPos < lastScrollPos;
        const rect = traceLayout.getBoundingClientRect();
        const vh = window.innerHeight || document.documentElement.clientHeight;

        const inViewport = rect.top < vh * 0.85 && rect.bottom > vh * 0.15;

        if ((scrollingUp || !tracePulseFired) && inViewport && !tracePulseFired) {
            tracePulseFired = true;
            tracePulse.classList.remove('is-pulsing');
            void tracePulse.offsetWidth; // Force reflow
            tracePulse.classList.add('is-pulsing');
        } else if (rect.bottom < 0 || rect.top > vh) {
            tracePulseFired = false;
            tracePulse.classList.remove('is-pulsing');
        }

        lastScrollPos = currentScrollPos <= 0 ? 0 : currentScrollPos;
    };

    const scrollProgressEl = document.querySelector('.scroll-progress');
    const updateScrollProgress = () => {
        if (!scrollProgressEl) return;
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = totalHeight > 0 ? (window.scrollY / totalHeight) : 0;
        scrollProgressEl.style.transform = `scaleX(${progress})`;
    };

    let scrollTicking = false;
    const onScroll = () => {
        if (!scrollTicking) {
            window.requestAnimationFrame(() => {
                updateScrollState();
                updateScrollProgress();
                checkTracePulse();
                scrollTicking = false;
            });
            scrollTicking = true;
        }
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    let resizeTicking = false;
    window.addEventListener('resize', () => {
        if (!resizeTicking) {
            window.requestAnimationFrame(() => {
                if (window.innerWidth > 960 && body.classList.contains('menu-open')) {
                    closeMobileMenu();
                }
                updateNavIndicator();
                drawPipelineWires();
                resizeTicking = false;
            });
            resizeTicking = true;
        }
    }, { passive: true });
    updateScrollState();

    let lastActiveSectionId = null;
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
                link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
            updateNavIndicator();
            // Haptic tick on every section transition (scroll-driven only —
            // skip the initial observation fire).
            if (lastActiveSectionId !== null && lastActiveSectionId !== id) {
                tapHaptic([15, 40, 15]);
            }
            lastActiveSectionId = id;
        });
    }, {
        rootMargin: '-30% 0px -50% 0px',
        threshold: 0
    });

    document.querySelectorAll('main section[id]').forEach((section) => {
        sectionObserver.observe(section);
    });

    // Scroll-reactive section-end separators: fill + glow track visibility.
    const endFillObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            const bar = entry.target.firstElementChild;
            if (!bar) return;
            const fill = prefersReducedMotion()
                ? 100
                : Math.round(15 + entry.intersectionRatio * 85);
            bar.style.setProperty('--fill', `${fill}%`);
        });
    }, {
        threshold: Array.from({ length: 11 }, (_, i) => i / 10)
    });

    document.querySelectorAll('.section-end').forEach((el) => {
        endFillObserver.observe(el);
    });

    // Initial positioning
    setTimeout(updateNavIndicator, 200);

    // -------------------------------------------------------------
    // 8. Scroll Reveal Animations
    // -------------------------------------------------------------
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        });
    }, {
        rootMargin: '0px 0px -8% 0px',
        threshold: 0.08
    });

    document.querySelectorAll('.reveal').forEach((item) => {
        // Stagger siblings so rows cascade instead of mounting at once.
        const siblings = Array.from(item.parentElement?.querySelectorAll(':scope > .reveal') || []);
        const cascade = Math.min(Math.max(siblings.indexOf(item), 0), 6) * 60;
        item.style.transitionDelay = `${cascade}ms`;
        revealObserver.observe(item);
    });

    // -------------------------------------------------------------
    // 9. Clipboard Actions (Email & Links)
    // -------------------------------------------------------------
    document.querySelectorAll('[data-copy-email]').forEach((button) => {
        const labelSpan = button.querySelector('span:last-child');
        const iconWrap = button.querySelector('.btn-icon-lead');
        const originalText = labelSpan ? labelSpan.textContent : '';
        const originalIcon = iconWrap ? iconWrap.innerHTML : '';
        let resetTimer = null;

        button.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(EMAIL_ADDRESS);
                showToast(`Copied ${EMAIL_ADDRESS} to clipboard`);
                if (labelSpan && iconWrap) {
                    button.classList.add('is-copied');
                    labelSpan.textContent = 'Copied!';
                    iconWrap.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>';
                    if (resetTimer) clearTimeout(resetTimer);
                    resetTimer = setTimeout(() => {
                        button.classList.remove('is-copied');
                        labelSpan.textContent = originalText;
                        iconWrap.innerHTML = originalIcon;
                    }, 1600);
                }
            } catch {
                showToast(`Email: ${EMAIL_ADDRESS}`);
            }
        });
    });

    document.querySelectorAll('[data-copy-link]').forEach((button) => {
        button.addEventListener('click', async () => {
            const url = window.location.href.split('#')[0];
            try {
                await navigator.clipboard.writeText(url);
                showToast('Portfolio link copied to clipboard');
            } catch {
                showToast('Could not copy link');
            }
        });
    });

    // -------------------------------------------------------------
    //  "More projects" disclosure (phones only)
    // -------------------------------------------------------------
    const moreDetails = document.querySelector('.project-more');
    const narrowQuery = window.matchMedia('(max-width: 640px)');

    // Desktop keeps the list expanded; phones start collapsed so the Work
    // section reads as three featured projects plus a single control.
    const syncMoreDisclosure = () => {
        if (!moreDetails) return;
        const isNarrow = narrowQuery.matches;
        moreDetails.open = !isNarrow;

        // The divider is inert above the phone breakpoint, so keep it out of
        // the tab order as well - pointer-events alone only stops the mouse.
        const summary = moreDetails.querySelector('.project-more-title');
        if (summary) summary.tabIndex = isNarrow ? 0 : -1;
    };

    if (moreDetails) {
        syncMoreDisclosure();

        if (narrowQuery.addEventListener) {
            narrowQuery.addEventListener('change', syncMoreDisclosure);
        } else if (narrowQuery.addListener) {
            narrowQuery.addListener(syncMoreDisclosure);
        }

        // Cards inside a closed <details> have no layout box, so the reveal
        // observer never fires for them. Mark them visible when it opens.
        moreDetails.addEventListener('toggle', () => {
            if (!moreDetails.open) return;
            moreDetails.querySelectorAll('.reveal').forEach((item) => {
                item.classList.add('visible');
            });
        });
    }

    // -------------------------------------------------------------
    // 10. Fluid Project Filter with Animation
    // -------------------------------------------------------------
    const filterButtons = Array.from(document.querySelectorAll('[data-filter]'));
    const projectCards = Array.from(document.querySelectorAll('.project-card[data-category]'));
    const projectGroups = Array.from(document.querySelectorAll('[data-project-group]'));

    const applyProjectFilter = (filter) => {
        filterButtons.forEach((item) => {
            const isActive = (item.dataset.filter || 'all') === filter;
            item.classList.toggle('active', isActive);
            item.setAttribute('aria-pressed', String(isActive));
        });

        projectCards.forEach((card) => {
            const categories = card.dataset.category?.split(' ') || [];
            const match = filter === 'all' || categories.includes(filter);
            card.classList.toggle('is-hidden', !match);
        });

        // A group with no matching card collapses, so the featured grid and
        // the "More projects" list never leave an empty shell behind.
        projectGroups.forEach((group) => {
            const hasVisible = group.querySelector('.project-card:not(.is-hidden)');
            group.classList.toggle('is-empty', !hasVisible);
        });

        // A match can live inside the collapsed list, so open it instead of
        // leaving the result hidden behind the control.
        if (
            moreDetails &&
            narrowQuery.matches &&
            filter !== 'all' &&
            !moreDetails.classList.contains('is-empty')
        ) {
            moreDetails.open = true;
        }
    };

    filterButtons.forEach((button) => {
        button.addEventListener('click', () => {
            applyProjectFilter(button.dataset.filter || 'all');
        });
    });

    // -------------------------------------------------------------
    // 10b. Project Presentation View Mode Switcher (Grid vs. List)
    // -------------------------------------------------------------
    const workSection = document.getElementById('work');
    const viewModeBtns = Array.from(document.querySelectorAll('[data-view-mode]'));

    const setProjectView = (mode, notify = false) => {
        const isList = mode === 'list';
        viewModeBtns.forEach((btn) => {
            const active = btn.dataset.viewMode === mode;
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-checked', String(active));
        });

        if (workSection) {
            workSection.classList.toggle('is-list-view', isList);
        }

        try {
            localStorage.setItem('portfolio-view-mode', mode);
        } catch {}

        if (notify) {
            showToast(isList ? 'Switched to List view' : 'Switched to Grid view');
        }
    };

    const toggleProjectView = () => {
        const current = localStorage.getItem('portfolio-view-mode') || 'grid';
        setProjectView(current === 'grid' ? 'list' : 'grid', true);
    };

    viewModeBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            setProjectView(btn.dataset.viewMode, true);
        });
    });

    try {
        const savedView = localStorage.getItem('portfolio-view-mode') || 'grid';
        setProjectView(savedView, false);
    } catch {
        setProjectView('grid', false);
    }

    // -------------------------------------------------------------
    // 11. Project Case Notes Modal (<dialog>)
    // -------------------------------------------------------------
    const setDialogText = (id, value) => {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
    };

    let lastDialogFocus = null;

    const openProjectDialog = (projectId) => {
        const project = projectDetails[projectId];
        if (!project || !projectDialog) return;

        lastDialogFocus = document.activeElement;
        setDialogText('dialog-label', project.label);
        setDialogText('dialog-title', project.title);
        setDialogText('dialog-description', project.description);
        setDialogText('dialog-focus', project.focus);

        const tagContainer = document.getElementById('dialog-tags');
        if (tagContainer) {
            tagContainer.innerHTML = '';
            project.tags.forEach((tag) => {
                const pill = document.createElement('span');
                pill.textContent = tag;
                tagContainer.appendChild(pill);
            });
        }

        const link = document.getElementById('dialog-link');
        if (link) {
            link.href = project.link;
            link.querySelector('span').textContent = project.link.includes('github.com') ? 'Open repository' : 'Open live project';
        }

        projectDialog.showModal();
        body.classList.add('modal-open');
    };

    const closeProjectDialog = () => {
        if (!projectDialog) return;
        projectDialog.close();
        body.classList.remove('modal-open');
        if (lastDialogFocus && typeof lastDialogFocus.focus === 'function') {
            lastDialogFocus.focus();
        }
    };

    document.querySelectorAll('[data-open-project]').forEach((button) => {
        button.addEventListener('click', () => {
            openProjectDialog(button.dataset.openProject);
        });
    });

    document.querySelector('[data-close-dialog]')?.addEventListener('click', closeProjectDialog);

    projectDialog?.addEventListener('click', (event) => {
        const rect = projectDialog.getBoundingClientRect();
        const clickedOutside = event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom;
        if (clickedOutside) closeProjectDialog();
    });

    // -------------------------------------------------------------
    // 11b. Resume Quick-Look Modal (<dialog>)
    // -------------------------------------------------------------
    const RESUME_PLAINTEXT = [
        'Basith AbuSyed — Data & Analytics Engineer · Data Analyst',
        'bas.abu0802@gmail.com · linkedin.com/in/bas-abu · github.com/abustark · abufolio.vercel.app · Madurai, India (Remote & Hybrid)',
        '',
        'SUMMARY',
        'Data analyst with 3 years at Amazon validating large-scale ML datasets at 98%+ accuracy, evaluating AI model outputs, and using SQL on structured JSON data. Built a Random Forest price-prediction model (R² 0.787) and full-stack AI applications that integrate multiple AI providers with real data pipelines.',
        '',
        'EXPERIENCE',
        'ML Data Associate II (promoted from ML Data Associate, Feb 2026), Amazon — Chennai, India (Aug 2023 to Present).',
        '- Validated large-scale text, image, audio, and video datasets for ML training at 98%+ accuracy while reaching up to 240% of monthly productivity targets.',
        '- Evaluated AI model outputs and wrote prompts and chain-of-thought responses; used SQL to query structured JSON annotation outputs and ran routine database operations.',
        '- Traced tool-side annotation misplacements with engineering, proposed video-frame UI/UX workflow fixes bringing AHT to/below target, co-created a pilot SOP used by 100+ associates globally, and delivered recurring Excel and dashboard quality reports.',
        '',
        'EDUCATION',
        'Master of Computer Applications (MCA), The American College (2021-2023).',
        'Bachelor of Computer Applications (BCA), Thiagarajar College (2018-2021).',
        '',
        'SKILLS',
        'Data Analysis, Data Quality Validation, Data Cleaning, Feature Engineering, MS Excel, Power BI, SQL, Python, JavaScript, Scikit-learn, Pandas, NumPy, Predictive Modeling, Regression Analysis, Model/Data Evaluation, Prompt & LLM Output Evaluation, Streamlit, Jupyter Notebook, MySQL, PostgreSQL, MongoDB Atlas, Firebase Firestore, Multi-Provider AI Integration, Node.js, Express.js, FastAPI, REST APIs, JSON, Authentication, Vercel, Firebase, Docker, Git, GitHub, CI/CD'
    ].join('\n');

    let lastResumeFocus = null;

    const openResumeDialog = () => {
        if (!resumeDialog) return;
        lastResumeFocus = document.activeElement;
        resumeDialog.showModal();
        body.classList.add('modal-open');
    };

    const closeResumeDialog = () => {
        if (!resumeDialog) return;
        resumeDialog.close();
        body.classList.remove('modal-open');
        if (lastResumeFocus && typeof lastResumeFocus.focus === 'function') {
            lastResumeFocus.focus();
        }
    };

    document.querySelectorAll('[data-open-resume]').forEach((trigger) => {
        trigger.addEventListener('click', (event) => {
            event.preventDefault();
            closeMobileMenu();
            openResumeDialog();
        });
    });

    document.querySelector('[data-close-resume]')?.addEventListener('click', closeResumeDialog);

    resumeDialog?.addEventListener('click', (event) => {
        const rect = resumeDialog.getBoundingClientRect();
        const clickedOutside = event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom;
        if (clickedOutside) closeResumeDialog();
    });

    document.querySelector('[data-copy-resume]')?.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(RESUME_PLAINTEXT);
            showToast('Resume summary copied to clipboard');
        } catch (error) {
            showToast('Copy failed — download the PDF instead');
        }
    });

    // -------------------------------------------------------------
    // 12. Spotlight Command Palette (Ctrl+K / Cmd+K)
    // -------------------------------------------------------------
    const isMac = navigator.platform.toUpperCase().includes('MAC');
    if (cmdKeycap) {
        cmdKeycap.textContent = isMac ? '⌘K' : 'Ctrl K';
    }

    let selectedCommandIndex = 0;
    let currentFilteredCommands = [...COMMAND_ACTIONS];

    const renderCommandResults = (items) => {
        if (!commandResults) return;
        currentFilteredCommands = items;
        selectedCommandIndex = 0;

        if (!items.length) {
            commandResults.innerHTML = '<div style="padding: 1.5rem; text-align: center; color: var(--muted);">No matching actions found</div>';
            return;
        }

        commandResults.innerHTML = items.map((item, index) => `
            <div class="command-item ${index === 0 ? 'is-selected' : ''}" data-command-index="${index}" role="option" aria-selected="${index === 0 ? 'true' : 'false'}">
                <div class="command-item-left">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                    <div>
                        <div style="color: var(--text); font-weight: 700;">${item.title}</div>
                        <div style="font-size: 0.78rem; color: var(--muted); font-weight: 500;">${item.subtitle}</div>
                    </div>
                </div>
                <span class="command-item-badge">${item.badge}</span>
            </div>
        `).join('');
    };

    commandResults?.addEventListener('click', (e) => {
        const itemEl = e.target.closest('.command-item');
        if (!itemEl) return;
        const idx = parseInt(itemEl.dataset.commandIndex, 10);
        if (!isNaN(idx) && currentFilteredCommands[idx]) {
            executeCommand(currentFilteredCommands[idx]);
        }
    });

    const updateCommandSelection = () => {
        const items = commandResults?.querySelectorAll('.command-item');
        if (!items) return;
        items.forEach((item, index) => {
            const selected = index === selectedCommandIndex;
            item.classList.toggle('is-selected', selected);
            item.setAttribute('aria-selected', String(selected));
            if (selected) {
                item.scrollIntoView({ block: 'nearest' });
            }
        });
    };

    const executeCommand = (item) => {
        if (!item) return;
        closeCommandPalette();

        if (item.type === 'nav' && item.target) {
            // The estimator lives inside a filterable card and a collapsed
            // disclosure — reveal and open it first.
            if (item.target === '#price-estimator') {
                applyProjectFilter('all');
                const disclosure = document.getElementById('price-estimator');
                if (disclosure && 'open' in disclosure) disclosure.open = true;
            }
            const el = document.querySelector(item.target);
            el?.scrollIntoView({ behavior: smoothScrollBehavior(), block: 'start' });
        } else if (item.type === 'palette' && item.palette) {
            setPalette(item.palette, true);
        } else if (item.type === 'project' && item.target) {
            window.open(item.target, '_blank', 'noopener,noreferrer');
        } else if (item.action === 'copy-email') {
            navigator.clipboard.writeText(EMAIL_ADDRESS);
            showToast(`Copied ${EMAIL_ADDRESS} to clipboard`);
        } else if (item.action === 'toggle-theme') {
            toggleTheme();
        } else if (item.action === 'toggle-view') {
            toggleProjectView();
        } else if (item.action === 'open-shortcuts') {
            openShortcutsDialog();
        } else if (item.action === 'open-resume') {
            openResumeDialog();
        } else if (item.action === 'copy-link') {
            navigator.clipboard.writeText(window.location.href.split('#')[0]);
            showToast('Portfolio link copied');
        }
    };

    let lastCommandFocus = null;
    const openCommandPalette = () => {
        if (!commandMenu) return;
        lastCommandFocus = document.activeElement;
        renderCommandResults(COMMAND_ACTIONS);
        if (commandSearchInput) commandSearchInput.value = '';
        commandMenu.showModal();
        body.classList.add('modal-open');
        commandSearchInput?.focus();
    };

    const closeCommandPalette = () => {
        if (!commandMenu) return;
        commandMenu.close();
        body.classList.remove('modal-open');
        if (lastCommandFocus && typeof lastCommandFocus.focus === 'function') {
            lastCommandFocus.focus();
        }
    };

    document.querySelectorAll('[data-open-command]').forEach((btn) => {
        btn.addEventListener('click', openCommandPalette);
    });

    document.querySelector('[data-close-command]')?.addEventListener('click', closeCommandPalette);

    commandMenu?.addEventListener('click', (event) => {
        const rect = commandMenu.getBoundingClientRect();
        const clickedOutside = event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom;
        if (clickedOutside) closeCommandPalette();
    });

    commandSearchInput?.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (!query) {
            renderCommandResults(COMMAND_ACTIONS);
            return;
        }
        const filtered = COMMAND_ACTIONS.filter((item) =>
            item.title.toLowerCase().includes(query) ||
            item.subtitle.toLowerCase().includes(query) ||
            item.badge.toLowerCase().includes(query) ||
            (item.keywords || '').toLowerCase().includes(query)
        );
        renderCommandResults(filtered);
    });

    commandMenu?.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            selectedCommandIndex = (selectedCommandIndex + 1) % currentFilteredCommands.length;
            updateCommandSelection();
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            selectedCommandIndex = (selectedCommandIndex - 1 + currentFilteredCommands.length) % currentFilteredCommands.length;
            updateCommandSelection();
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (currentFilteredCommands[selectedCommandIndex]) {
                executeCommand(currentFilteredCommands[selectedCommandIndex]);
            }
        }
    });

    // -------------------------------------------------------------
    // 12b. Keyboard Shortcuts Cheat Sheet Dialog
    // -------------------------------------------------------------
    const shortcutsDialog = document.getElementById('shortcuts-dialog');
    let lastShortcutsFocus = null;

    const openShortcutsDialog = () => {
        if (!shortcutsDialog) return;
        lastShortcutsFocus = document.activeElement;
        shortcutsDialog.showModal();
        body.classList.add('modal-open');
    };

    const closeShortcutsDialog = () => {
        if (!shortcutsDialog) return;
        shortcutsDialog.close();
        body.classList.remove('modal-open');
        if (lastShortcutsFocus && typeof lastShortcutsFocus.focus === 'function') {
            lastShortcutsFocus.focus();
        }
    };

    document.querySelectorAll('[data-open-shortcuts]').forEach((btn) => {
        btn.addEventListener('click', openShortcutsDialog);
    });

    document.querySelector('[data-close-shortcuts]')?.addEventListener('click', closeShortcutsDialog);

    shortcutsDialog?.addEventListener('click', (event) => {
        const rect = shortcutsDialog.getBoundingClientRect();
        const clickedOutside = event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom;
        if (clickedOutside) closeShortcutsDialog();
    });

    // -------------------------------------------------------------
    // 13. Global Keyboard Shortcuts
    // -------------------------------------------------------------
    const isTyping = () => {
        const el = document.activeElement;
        if (!el) return false;
        const tag = el.tagName.toLowerCase();
        return tag === 'input' || tag === 'textarea' || tag === 'select' || el.isContentEditable;
    };

    document.addEventListener('keydown', (event) => {
        const commandPressed = isMac ? event.metaKey : event.ctrlKey;
        if (commandPressed && event.key.toLowerCase() === 'k') {
            event.preventDefault();
            if (commandMenu?.open) {
                closeCommandPalette();
            } else {
                openCommandPalette();
            }
            return;
        }

        if (event.key === 'Escape') {
            closeMobileMenu();
            if (commandMenu?.open) closeCommandPalette();
            if (projectDialog?.open) closeProjectDialog();
            if (resumeDialog?.open) closeResumeDialog();
            if (shortcutsDialog?.open) closeShortcutsDialog();
            return;
        }

        // Single-key navigation shortcuts (ignored while typing or holding meta keys)
        if (isTyping() || event.metaKey || event.ctrlKey || event.altKey) return;

        const navigateTo = (targetId) => {
            const targetEl = document.getElementById(targetId);
            if (targetEl) targetEl.scrollIntoView({ behavior: smoothScrollBehavior(), block: 'start' });
        };

        // Two-key chord navigation: G followed by P/E/S/C
        if (window._gChordTimer && ['p', 'e', 's', 'c'].includes(event.key.toLowerCase())) {
            event.preventDefault();
            clearTimeout(window._gChordTimer);
            window._gChordTimer = null;
            const map = { p: 'work', e: 'experience', s: 'skills', c: 'contact' };
            navigateTo(map[event.key.toLowerCase()]);
            return;
        }
        if (event.key.toLowerCase() === 'g') {
            if (window._gChordTimer) clearTimeout(window._gChordTimer);
            window._gChordTimer = setTimeout(() => { window._gChordTimer = null; }, 800);
            return;
        }

        if (event.key === '1') {
            navigateTo('home');
        } else if (event.key === '2') {
            navigateTo('about');
        } else if (event.key === '3') {
            navigateTo('work');
        } else if (event.key === '4') {
            navigateTo('skills');
        } else if (event.key === '5') {
            navigateTo('contact');
        } else if (event.key === 't' || event.key === 'T') {
            event.preventDefault();
            const nextIndex = (currentPaletteIndex + 1) % PALETTES.length;
            setPalette(PALETTES[nextIndex].id, true);
        } else if (event.key === 'v' || event.key === 'V') {
            event.preventDefault();
            toggleProjectView();
        } else if (event.key === 'r' || event.key === 'R') {
            event.preventDefault();
            if (resumeDialog?.open) {
                closeResumeDialog();
            } else {
                openResumeDialog();
            }
        } else if (event.key === '?') {
            event.preventDefault();
            if (shortcutsDialog?.open) {
                closeShortcutsDialog();
            } else {
                openShortcutsDialog();
            }
        }
    });

    // -------------------------------------------------------------
    // 13b. Interactive Simulators (A1 validation + A2 price estimate)
    // -------------------------------------------------------------
    const formatInt = (n) => Math.round(n).toLocaleString('en-IN');

    // --- A2: house price estimator (simplified in-browser model) ---
    const estSqft = document.getElementById('est-sqft');
    const estSqftVal = document.getElementById('est-sqft-val');
    const estTier = document.getElementById('est-tier');
    const estAmen = document.getElementById('est-amen');
    const EST_RATES = { metro: 7500, suburban: 5200, developing: 3400 };
    const EST_AMEN = { basic: 1, standard: 1.06, luxury: 1.15 };
    let estBhk = 2;

    const renderEst = () => {
        if (!estSqft) return;
        const sqft = Number(estSqft.value);
        const rate = EST_RATES[estTier?.value] || EST_RATES.metro;
        const amen = EST_AMEN[estAmen?.value] || 1;
        const price = sqft * rate * (1 + 0.05 * (estBhk - 2)) * amen;
        const lakh = price / 100000;
        if (estSqftVal) estSqftVal.textContent = `${formatInt(sqft)} sq ft`;
        const priceEl = document.getElementById('est-price');
        const ciEl = document.getElementById('est-ci');
        const miniEl = document.getElementById('est-price-mini');
        if (priceEl) priceEl.textContent = `₹${lakh.toFixed(1)} L`;
        if (ciEl) ciEl.textContent = '±4.2%';
        if (miniEl) miniEl.textContent = `₹${lakh.toFixed(1)} L`;
    };

    estSqft?.addEventListener('input', renderEst);
    estTier?.addEventListener('change', renderEst);
    estAmen?.addEventListener('change', renderEst);
    document.querySelectorAll('[data-est-bhk]').forEach((button) => {
        button.addEventListener('click', () => {
            estBhk = Number(button.dataset.estBhk);
            document.querySelectorAll('[data-est-bhk]').forEach((b) =>
                b.setAttribute('aria-pressed', String(b === button)));
            renderEst();
        });
    });

    const EST_PRESETS = {
        whitefield: { sqft: 1150, bhk: 2, tier: 'metro', amen: 'standard' },
        indiranagar: { sqft: 1900, bhk: 3, tier: 'metro', amen: 'luxury' },
        koramangala: { sqft: 2800, bhk: 4, tier: 'metro', amen: 'luxury' }
    };

    document.querySelectorAll('[data-est-preset]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const p = EST_PRESETS[btn.dataset.estPreset];
            if (!p) return;
            if (estSqft) estSqft.value = String(p.sqft);
            if (estTier) estTier.value = p.tier;
            if (estAmen) estAmen.value = p.amen;
            estBhk = p.bhk;
            document.querySelectorAll('[data-est-bhk]').forEach((b) =>
                b.setAttribute('aria-pressed', String(Number(b.dataset.estBhk) === p.bhk)));
            document.querySelectorAll('[data-est-preset]').forEach((b) =>
                b.classList.toggle('active', b === btn));
            renderEst();
        });
    });

    renderEst();

    // -------------------------------------------------------------
    // 13c. Hover Prefetch & Skill-to-Project Matrix Glow
    // -------------------------------------------------------------
    const prefetchedUrls = new Set();
    document.querySelectorAll('a[href^="https://"]').forEach((anchor) => {
        const prefetch = () => {
            const url = anchor.href;
            if (!url || prefetchedUrls.has(url) || url.includes('github.com')) return;
            prefetchedUrls.add(url);
            const link = document.createElement('link');
            link.rel = 'dns-prefetch';
            link.href = url;
            document.head.appendChild(link);
        };
        anchor.addEventListener('pointerenter', prefetch, { once: true, passive: true });
    });

    const normalizeSkillKey = (text) =>
        text.toLowerCase().replace(/\(.*?\)/g, '').replace(/[^a-z0-9]/g, '').trim();

    const highlightMatchingProjects = (rawSkill) => {
        const key = normalizeSkillKey(rawSkill);
        if (!key) return 0;
        let matchCount = 0;
        projectCards.forEach((card) => {
            const tags = Array.from(card.querySelectorAll('.tag-row span')).map((s) => normalizeSkillKey(s.textContent));
            const matches = tags.some((t) => t.includes(key) || key.includes(t));
            if (matches) matchCount += 1;
            card.classList.toggle('skill-match-glow', matches);
        });
        return matchCount;
    };

    let pinnedSkillTile = null;
    const matrixHintText = document.querySelector('.bento-matrix-hint span:last-child');
    const DEFAULT_MATRIX_HINT = matrixHintText ? matrixHintText.textContent : '';

    const clearProjectHighlights = (force = false) => {
        if (!force && pinnedSkillTile) {
            highlightMatchingProjects(pinnedSkillTile.dataset.skill || pinnedSkillTile.textContent);
            return;
        }
        if (pinnedSkillTile) {
            pinnedSkillTile.classList.remove('is-pinned');
            pinnedSkillTile = null;
        }
        if (matrixHintText) matrixHintText.textContent = DEFAULT_MATRIX_HINT;
        projectCards.forEach((card) => card.classList.remove('skill-match-glow'));
    };

    const skillPills = Array.from(document.querySelectorAll('.bento-tile[data-skill], .bento-chip[data-skill], .bento-cloud-item[data-skill], .project-card .tag-row span'));
    skillPills.forEach((pill) => {
        const skillLabel = pill.dataset.skill || pill.textContent;
        pill.addEventListener('pointerenter', () => {
            highlightMatchingProjects(skillLabel);
        });
        pill.addEventListener('pointerleave', () => {
            clearProjectHighlights(false);
        });

        if (pill.classList.contains('bento-tile')) {
            pill.addEventListener('click', () => {
                if (pinnedSkillTile === pill) {
                    clearProjectHighlights(true);
                    return;
                }
                clearProjectHighlights(true);
                pinnedSkillTile = pill;
                pill.classList.add('is-pinned');
                const count = highlightMatchingProjects(skillLabel);
                if (matrixHintText) {
                    matrixHintText.textContent = count > 0
                        ? `${count} matching ${count === 1 ? 'project' : 'projects'} highlighted in Featured Projects`
                        : `${skillLabel.trim()} — enterprise / core stack competency`;
                }
            });
        }
    });

    // Bento Core Stack Matrix Category Tabs
    const skillTabs = Array.from(document.querySelectorAll('[data-skill-tab]'));
    const skillPanes = Array.from(document.querySelectorAll('[data-skill-pane]'));

    const switchSkillTab = (tabKey) => {
        clearProjectHighlights(true);
        skillTabs.forEach((btn) => {
            const active = btn.dataset.skillTab === tabKey;
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-selected', String(active));
        });
        skillPanes.forEach((pane) => {
            const active = pane.dataset.skillPane === tabKey;
            pane.classList.toggle('active', active);
            pane.hidden = !active;
        });
    };

    skillTabs.forEach((btn, idx) => {
        btn.addEventListener('click', () => switchSkillTab(btn.dataset.skillTab));
        btn.addEventListener('keydown', (event) => {
            if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
            event.preventDefault();
            const dir = event.key === 'ArrowRight' ? 1 : -1;
            const nextBtn = skillTabs[(idx + dir + skillTabs.length) % skillTabs.length];
            nextBtn?.focus();
            switchSkillTab(nextBtn?.dataset.skillTab);
        });
    });

    // Section 01: Hybrid Role Fit & Pipeline (Interactive SVG Wire Routing)
    const roleTabs = Array.from(document.querySelectorAll('[data-role-tab]'));
    const rolePanes = Array.from(document.querySelectorAll('[data-role-pane]'));
    const pipelineTopWrap = document.querySelector('.pipeline-wires-top');
    const pipelineTopSvg = document.getElementById('pipeline-wires-top-svg');
    const pipelineBotWrap = document.querySelector('.pipeline-wires-bottom');
    const pipelineBotSvg = document.getElementById('pipeline-wires-bottom-svg');
    const pipelineFoundations = Array.from(document.querySelectorAll('.pipeline-foundation-node'));
    let activeRoleKey = roleTabs.find((btn) => btn.classList.contains('active'))?.dataset.roleTab || 'engineer';

    const drawPipelineWires = () => {
        if (window.innerWidth <= 960) return;

        if (pipelineTopWrap && pipelineTopSvg && roleTabs.length) {
            const wr = pipelineTopWrap.getBoundingClientRect();
            const w = wr.width;
            const h = wr.height;
            if (w > 0 && h > 0) {
                pipelineTopSvg.setAttribute('viewBox', `0 0 ${w} ${h}`);
                const centerX = w / 2;
                roleTabs.forEach((btn) => {
                    const key = btn.dataset.roleTab;
                    const path = pipelineTopSvg.querySelector(`[data-wire-role="${key}"]`);
                    if (!path) return;
                    const br = btn.getBoundingClientRect();
                    const x = br.left + br.width / 2 - wr.left;
                    path.setAttribute('d', `M ${x.toFixed(1)} 0 C ${x.toFixed(1)} ${(h * 0.62).toFixed(1)}, ${centerX.toFixed(1)} ${(h * 0.36).toFixed(1)}, ${centerX.toFixed(1)} ${h.toFixed(1)}`);
                    path.classList.toggle('is-active', key === activeRoleKey);
                });
            }
        }

        if (pipelineBotWrap && pipelineBotSvg && pipelineFoundations.length) {
            const wr = pipelineBotWrap.getBoundingClientRect();
            const w = wr.width;
            const h = wr.height;
            if (w > 0 && h > 0) {
                pipelineBotSvg.setAttribute('viewBox', `0 0 ${w} ${h}`);
                const centerX = w / 2;
                pipelineFoundations.forEach((node, idx) => {
                    const path = pipelineBotSvg.querySelector(`[data-wire-found="${idx}"]`);
                    if (!path) return;
                    const nr = node.getBoundingClientRect();
                    const x = nr.left + nr.width / 2 - wr.left;
                    path.setAttribute('d', `M ${centerX.toFixed(1)} 0 C ${centerX.toFixed(1)} ${(h * 0.56).toFixed(1)}, ${x.toFixed(1)} ${(h * 0.36).toFixed(1)}, ${x.toFixed(1)} ${h.toFixed(1)}`);
                });
            }
        }
    };

    const selectRoleTab = (roleKey) => {
        if (!roleKey) return;
        activeRoleKey = roleKey;
        roleTabs.forEach((btn) => {
            const active = btn.dataset.roleTab === roleKey;
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-selected', String(active));
        });
        rolePanes.forEach((pane) => {
            const active = pane.dataset.rolePane === roleKey;
            pane.classList.toggle('active', active);
            pane.hidden = !active;
        });
        if (pipelineTopSvg) {
            pipelineTopSvg.querySelectorAll('[data-wire-role]').forEach((path) => {
                const isMatch = path.dataset.wireRole === roleKey;
                path.classList.toggle('is-active', isMatch);
                if (isMatch && !prefersReducedMotion()) {
                    path.classList.remove('is-pulsing');
                    void path.getBoundingClientRect();
                    path.classList.add('is-pulsing');
                } else {
                    path.classList.remove('is-pulsing');
                }
            });
        }
        tapHaptic(8);
    };

    roleTabs.forEach((btn, idx) => {
        btn.addEventListener('click', () => selectRoleTab(btn.dataset.roleTab));
        btn.addEventListener('keydown', (event) => {
            if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
            event.preventDefault();
            const dir = event.key === 'ArrowRight' ? 1 : -1;
            const nextBtn = roleTabs[(idx + dir + roleTabs.length) % roleTabs.length];
            nextBtn?.focus();
            selectRoleTab(nextBtn?.dataset.roleTab);
        });
    });

    document.querySelectorAll('[data-jump-work]').forEach((link) => {
        link.addEventListener('click', () => {
            const filter = link.dataset.jumpWork || 'all';
            if (typeof applyProjectFilter === 'function') applyProjectFilter(filter);
        });
    });

    drawPipelineWires();
    window.addEventListener('load', drawPipelineWires, { once: true });
    document.fonts?.ready?.then(drawPipelineWires).catch(() => {});

    // Career Trace & Commit Graph Milestone & Sub-Tab Inspector
    const traceNodes = Array.from(document.querySelectorAll('[data-trace-node]'));
    const tracePanes = Array.from(document.querySelectorAll('[data-trace-pane]'));
    const traceEduJumps = Array.from(document.querySelectorAll('[data-jump-trace]'));
    const traceSubTabs = Array.from(document.querySelectorAll('[data-trace-subtab]'));
    const traceSubPanes = Array.from(document.querySelectorAll('[data-trace-subpane]'));
    const traceInspector = document.getElementById('trace-inspector');

    const selectTraceMilestone = (key) => {
        if (!key) return;
        traceNodes.forEach((node) => {
            const active = node.dataset.traceNode === key;
            node.classList.toggle('active', active);
            node.setAttribute('aria-pressed', String(active));
        });
        tracePanes.forEach((pane) => {
            const active = pane.dataset.tracePane === key;
            pane.classList.toggle('active', active);
            pane.hidden = !active;
        });
        traceEduJumps.forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.jumpTrace === key);
        });
        tapHaptic(8);
    };

    const selectTraceSubTab = (subKey) => {
        if (!subKey) return;
        traceSubTabs.forEach((btn) => {
            const active = btn.dataset.traceSubtab === subKey;
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-selected', String(active));
        });
        traceSubPanes.forEach((pane) => {
            const active = pane.dataset.traceSubpane === subKey;
            pane.classList.toggle('active', active);
            pane.hidden = !active;
        });
    };

    traceNodes.forEach((node) => {
        node.addEventListener('click', () => selectTraceMilestone(node.dataset.traceNode));
    });

    traceEduJumps.forEach((btn) => {
        btn.addEventListener('click', () => {
            selectTraceMilestone(btn.dataset.jumpTrace);
            traceInspector?.scrollIntoView({ behavior: smoothScrollBehavior(), block: 'nearest' });
        });
    });

    traceSubTabs.forEach((btn, idx) => {
        btn.addEventListener('click', () => selectTraceSubTab(btn.dataset.traceSubtab));
        btn.addEventListener('keydown', (event) => {
            if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
            event.preventDefault();
            const dir = event.key === 'ArrowRight' ? 1 : -1;
            const nextBtn = traceSubTabs[(idx + dir + traceSubTabs.length) % traceSubTabs.length];
            nextBtn?.focus();
            selectTraceSubTab(nextBtn?.dataset.traceSubtab);
        });
    });

    // -------------------------------------------------------------
    // 14. Contact Form Submission
    // -------------------------------------------------------------
    const setFormMessage = (message, type = '') => {
        if (!formMessage) return;
        formMessage.textContent = message;
        formMessage.className = `form-message ${type}`.trim();
    };

    contactForm?.addEventListener('submit', async (event) => {
        event.preventDefault();
        const submitButton = document.getElementById('contact-submit');
        const action = contactForm.getAttribute('action');

        if (!action) {
            setFormMessage('Contact form is not configured yet.', 'error');
            return;
        }

        setFormMessage('Sending message...');
        submitButton?.setAttribute('disabled', 'true');

        try {
            const response = await fetch(action, {
                method: 'POST',
                body: new FormData(contactForm),
                headers: {
                    Accept: 'application/json'
                }
            });

            if (!response.ok) throw new Error('Submission failed');

            contactForm.reset();
            setFormMessage('Message sent successfully. I will get back to you soon!', 'success');
            showToast('Message delivered successfully');
        } catch (error) {
            console.error('Contact form submission error:', error);
            setFormMessage('Message could not be sent. Please connect on LinkedIn or email bas.abu0802@gmail.com', 'error');
        } finally {
            submitButton?.removeAttribute('disabled');
        }
    });
});
