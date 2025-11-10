// Build a per-locale post list from public/blog/*/index.<locale>.md
// Writes: public/blog/list.<locale>.json

import fg from 'fast-glob';
import fs from 'node:fs/promises';
import path from 'node:path';
import fm from 'front-matter';

const BLOG_DIR = 'public/blog';

// Optional: restrict which front-matter fields you want in the list JSON
// Leave empty to include ALL front-matter fields.
const PICK_FIELDS = ['title', 'description', 'date', 'category', 'thumbnail', 'author'];

function pick(obj, keys) {
    if (!keys?.length) return obj;
    const out = {};
    for (const k of keys) if (k in obj) out[k] = obj[k];
    return out;
}

function toISO(date) {
    const ms = Date.parse(String(date ?? ''));
    return Number.isFinite(ms) ? new Date(ms).toISOString() : null;
}

async function main() {
    // Find all index.<locale>.md files one level under blog/
    const files = await fg(`${BLOG_DIR}/*/index.*.md`, { dot: false });
    if (!files.length) {
        // Ensure blog dir exists so writes don't fail later
        await fs.mkdir(BLOG_DIR, { recursive: true });
        console.log('No markdown files found. Nothing to index.');
        return;
    }

    // Map of locale -> [{ slug, ...frontMatter, date, path }]
    const byLocale = new Map();

    for (const file of files) {
        const base = path.basename(file); // index.en.md
        const dir = path.dirname(file); // public/blog/<slug>
        const slug = path.basename(dir); // <slug>

        const m = base.match(/^index\.([A-Za-z-]+)\.md$/);
        if (!m) continue;
        const locale = m[1];

        const raw = await fs.readFile(file, 'utf8');
        const { attributes: data } = fm(raw);

        // Optional: skip drafts
        if (data?.draft === true) continue;

        const item = {
            slug,
            ...pick(data, PICK_FIELDS),
            date: toISO(data?.date),
            path: `/blog/${slug}/index.${locale}.md`, // handy for fetching the MD
        };

        if (!byLocale.has(locale)) byLocale.set(locale, []);
        byLocale.get(locale).push(item);
    }

    // Write per-locale sorted lists
    for (const [locale, posts] of byLocale.entries()) {
        posts.sort((a, b) => (Date.parse(b?.date || '') || 0) - (Date.parse(a?.date || '') || 0));
        const outPath = path.join(BLOG_DIR, `list.${locale}.json`);
        await fs.writeFile(outPath, JSON.stringify(posts, null, 2), 'utf8');
        console.log(`Wrote ${outPath} (${posts.length} posts)`);
    }
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
