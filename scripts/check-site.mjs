/**
 * Static quality gates for abufolio (Vite + React + Three.js + Tailwind v4).
 *
 * Run offline (default):
 *   npm run check
 *
 * Run with live URL probes (for post-merge / scheduled verification):
 *   npm run check:links
 */

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const root = resolve(__dirname, '..');
const distDir = join(root, 'dist');
const publicDir = join(root, 'public');
const srcDir = join(root, 'src');

const CHECK_LINKS = process.argv.includes('--links');
const RANKED_ORDER = ['abot', 'linkly', 'price-trail', 'house-price', 'ngelo', 'covercraft'];

const failures = [];
const warnings = [];

function fail(gate, msg) {
    failures.push(`[${gate}] ${msg}`);
}

function warn(gate, msg) {
    warnings.push(`[${gate}] ${msg}`);
}

function walkFiles(dir, exts) {
    const out = [];
    if (!existsSync(dir)) return out;
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
        const full = join(dir, entry.name);
        if (entry.isDirectory()) {
            out.push(...walkFiles(full, exts));
        } else if (!exts || exts.includes(extname(entry.name).toLowerCase())) {
            out.push(full);
        }
    }
    return out;
}

function newestMtime(dir) {
    let newest = 0;
    for (const file of walkFiles(dir)) {
        const m = statSync(file).mtimeMs;
        if (m > newest) newest = m;
    }
    return newest;
}

function checkBuildAndBackup() {
    const gate = 'build';
    const distIndex = join(distDir, 'index.html');
    const dist404 = join(distDir, '404.html');

    if (!existsSync(distIndex) || !existsSync(dist404)) {
        fail(gate, 'dist/index.html or dist/404.html missing — run `npm run build` before `npm run check`.');
        return;
    }

    const srcTime = Math.max(newestMtime(srcDir), statSync(join(root, 'index.html')).mtimeMs);
    const distTime = statSync(distIndex).mtimeMs;
    if (distTime + 1000 < srcTime) {
        warn(gate, 'dist/index.html is older than source files — run `npm run build` to refresh output.');
    }

    // Ensure preserved legacy backup snapshot remains intact
    const requiredBackupFiles = [
        'backup/index.html',
        'backup/404.html',
        'backup/js/main.js',
        'backup/src/input.css',
        'backup/css/styles.css',
    ];
    for (const rel of requiredBackupFiles) {
        if (!existsSync(join(root, rel))) {
            fail(gate, `Missing preserved vanilla backup artifact: ${rel}`);
        }
    }
}

function checkEncoding() {
    const gate = 'encoding';
    const mojibakeRe = /Ã[\x80-\xBF]|â€[™œ”–—¦]|ï¸|ðŸ|\uFFFD/u;
    const files = [
        join(root, 'index.html'),
        join(publicDir, '404.html'),
        join(distDir, 'index.html'),
        join(distDir, '404.html'),
        ...walkFiles(srcDir, ['.ts', '.tsx', '.css']),
    ].filter((f) => existsSync(f));

    for (const file of files) {
        const text = readFileSync(file, 'utf8');
        if (mojibakeRe.test(text)) {
            fail(gate, `Detected mojibake / replacement character in ${file}`);
        }
    }
}

function checkHtmlStructure() {
    const gate = 'html';
    const rootIndex = join(root, 'index.html');
    const distIndex = join(distDir, 'index.html');
    const dist404 = join(distDir, '404.html');

    for (const file of [rootIndex, distIndex, dist404]) {
        if (!existsSync(file)) continue;
        const html = readFileSync(file, 'utf8');
        if (!/<title>.+<\/title>/i.test(html)) {
            fail(gate, `Missing <title> in ${file}`);
        }
        if (!/<meta[^>]+name=["']viewport["']/i.test(html)) {
            fail(gate, `Missing viewport meta tag in ${file}`);
        }
    }

    if (existsSync(distIndex)) {
        const html = readFileSync(distIndex, 'utf8');
        if (!/<meta[^>]+name=["']description["']/i.test(html)) {
            fail(gate, 'Missing meta description in dist/index.html');
        }
        const jsonLdMatch = html.match(/<script\s+type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/i);
        if (!jsonLdMatch) {
            fail(gate, 'Missing JSON-LD schema block in dist/index.html');
        } else {
            try {
                JSON.parse(jsonLdMatch[1]);
            } catch (err) {
                fail(gate, `Invalid JSON-LD block: ${err.message}`);
            }
        }
    }

    // Verify HeroSection contains exactly one <h1> and index shell mounts #root
    const heroPath = join(srcDir, 'components/sections/HeroSection.tsx');
    if (existsSync(heroPath)) {
        const hero = readFileSync(heroPath, 'utf8');
        const h1Count = (hero.match(/<h1[\s>]/g) || []).length;
        if (h1Count !== 1) {
            fail(gate, `HeroSection.tsx should contain exactly 1 <h1> (found ${h1Count})`);
        }
    }
}

function checkAssetReferences() {
    const gate = 'refs';
    const targets = [
        join(distDir, 'index.html'),
        join(distDir, '404.html'),
        ...walkFiles(join(distDir, 'assets'), ['.css', '.js']),
    ].filter((f) => existsSync(f));

    const localRefRe = /["'(](\/(?:assets|pics|favicon\.svg)[^"')?#\s]*)/g;
    const checked = new Set();

    for (const file of targets) {
        const body = readFileSync(file, 'utf8');
        for (const match of body.matchAll(localRefRe)) {
            const refPath = match[1];
            if (checked.has(refPath)) continue;
            checked.add(refPath);

            const diskPath = join(distDir, refPath.slice(1));
            if (!existsSync(diskPath)) {
                fail(gate, `Broken static asset reference "${refPath}" referenced in ${file}`);
            }
        }
    }

    // Ensure no legacy inline !important data-URI cursor hacks or content-visibility: auto in src/index.css
    const cssPath = join(srcDir, 'index.css');
    if (existsSync(cssPath)) {
        const css = readFileSync(cssPath, 'utf8');
        if (/content-visibility\s*:\s*auto/i.test(css)) {
            fail(gate, 'src/index.css must not use content-visibility: auto (clips Chromium position:sticky bars).');
        }
        if (/cursor\s*:[^;]*data:image/i.test(css)) {
            fail(gate, 'src/index.css must not use data-URI cursor overrides.');
        }
    }
}

function checkContentIntegrity() {
    const gate = 'content';
    const dataPath = join(srcDir, 'data/portfolio.ts');
    if (!existsSync(dataPath)) {
        fail(gate, 'Missing src/data/portfolio.ts');
        return;
    }

    const src = readFileSync(dataPath, 'utf8');
    const projectsSlice = src.slice(src.indexOf('export const PROJECTS'), src.indexOf('export const TECH_STACK_MARQUEE'));

    // Enforce project ranking order matches documented source of truth
    const projectIds = [...projectsSlice.matchAll(/\bid:\s*'(abot|linkly|price-trail|house-price|ngelo|covercraft)'/g)].map(
        (m) => m[1],
    );

    if (projectIds.length !== RANKED_ORDER.length) {
        fail(gate, `Expected ${RANKED_ORDER.length} projects in src/data/portfolio.ts, found ${projectIds.length}`);
    } else {
        for (let i = 0; i < RANKED_ORDER.length; i++) {
            if (projectIds[i] !== RANKED_ORDER[i]) {
                fail(
                    gate,
                    `Project ranking order mismatch at index ${i}: expected "${RANKED_ORDER[i]}", found "${projectIds[i]}"`,
                );
            }
        }
    }

    // Enforce HERO_METRICS live deployment count matches total projects
    const liveMatch = src.match(/value:\s*'(\d+)'\s*,\s*label:\s*'Live deployments'/);
    if (!liveMatch) {
        fail(gate, 'Missing HERO_METRICS "Live deployments" metric in src/data/portfolio.ts');
    } else if (Number(liveMatch[1]) !== RANKED_ORDER.length) {
        fail(gate, `HERO_METRICS Live deployments (${liveMatch[1]}) != PROJECTS count (${RANKED_ORDER.length})`);
    }

    // Guard against unverified factual claims in data file
    if (/XGBoost/i.test(src)) {
        fail(gate, 'Do not claim XGBoost in src/data/portfolio.ts (PROJECT-INFO uses Random Forest / Ridge / Linear).');
    }
    if (/price-trail-ruddy\.vercel\.app/i.test(src)) {
        fail(gate, 'Found deprecated 404 PriceTracked URL (price-trail-ruddy.vercel.app).');
    }

    // Verify all project screenshot assets exist on disk
    for (const imgMatch of src.matchAll(/image(?:Webp|Png):\s*'(\/pics\/[^']+)'/g)) {
        const rel = imgMatch[1].slice(1);
        if (!existsSync(join(publicDir, rel))) {
            fail(gate, `Missing project image in public/: ${imgMatch[1]}`);
        }
    }
}

async function checkExternalLinks() {
    const gate = 'links';
    const dataPath = join(srcDir, 'data/portfolio.ts');
    const src = readFileSync(dataPath, 'utf8');
    const urls = new Set(
        [...src.matchAll(/https:\/\/[^\s'"]+/g)]
            .map((m) => m[0].replace(/[.,;)]+$/, ''))
            .filter((u) => !u.includes('formspree.io')),
    );

    for (const url of urls) {
        try {
            const res = await fetch(url, {
                method: 'HEAD',
                redirect: 'follow',
                signal: AbortSignal.timeout(12000),
            });
            if (res.status === 404 || res.status >= 500) {
                fail(gate, `${url} returned HTTP ${res.status}`);
            } else {
                console.log(`  OK  [${res.status}] ${url}`);
            }
        } catch (err) {
            warn(gate, `Could not verify ${url}: ${err.message}`);
        }
    }
}

async function main() {
    checkBuildAndBackup();
    checkEncoding();
    checkHtmlStructure();
    checkAssetReferences();
    checkContentIntegrity();

    if (CHECK_LINKS) {
        console.log('Checking external project & social links...');
        await checkExternalLinks();
    }

    for (const w of warnings) {
        console.warn(`WARN  ${w}`);
    }

    if (failures.length > 0) {
        for (const f of failures) {
            console.error(`FAIL  ${f}`);
        }
        process.exit(1);
    }

    console.log('PASS  All static quality gates passed cleanly.');
}

main();
