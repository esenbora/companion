import fs from 'fs';
import path from 'path';

/**
 * Reads all `list.<locale>.json` files from /public/blog,
 * extracts `slug` values, and returns route paths like `/blog/slug`.
 *
 * ⚠️ IMPORTANT: This should ONLY be called at build time (in nuxt.config.ts)
 * because Cloudflare Workers don't have filesystem access at runtime.
 */
export function getBlogSlugs() {
    try {
        // Check if we're in a build-time environment
        if (typeof fs.readdirSync !== 'function') {
            console.warn('⚠️ getBlogSlugs(): Filesystem not available (runtime environment).');
            return [];
        }

        // Try multiple possible blog directory locations
        const possiblePaths = [
            path.resolve(process.cwd(), 'public/blog'),
            path.resolve(process.cwd(), 'app/public/blog'),
            path.resolve(process.cwd(), '.output/public/blog'),
            path.resolve(process.cwd(), '.vercel/output/static/blog'),
            path.resolve(process.cwd(), 'dist/public/blog'),
        ];

        let blogDir = null;
        for (const testPath of possiblePaths) {
            try {
                fs.accessSync(testPath);
                blogDir = testPath;
                console.log(`✅ Found blog directory at: ${testPath}`);
                break;
            } catch {
                // Path doesn't exist, try next
            }
        }

        if (!blogDir) {
            console.error('❌ Blog directory not found in any of these locations:');
            possiblePaths.forEach((p) => console.error(`   - ${p}`));
            return [];
        }

        const files = fs.readdirSync(blogDir);

        // Only pick files matching list.<locale>.json
        const listFiles = files.filter((file) => /^list\..*\.json$/.test(file));

        if (listFiles.length === 0) {
            console.warn('⚠️ No list.*.json files found in', blogDir);
            return [];
        }

        const slugs = [];

        for (const file of listFiles) {
            const filePath = path.join(blogDir, file);
            const content = fs.readFileSync(filePath, 'utf8');
            const data = JSON.parse(content);

            if (Array.isArray(data)) {
                for (const post of data) {
                    if (post.slug && typeof post.slug === 'string') {
                        slugs.push(`/blog/${post.slug}`);
                    }
                }
            }
        }

        console.log(`✅ Loaded ${slugs.length} blog slugs from ${listFiles.length} files`);
        return [...new Set(slugs)];
    } catch (error) {
        console.error('❌ getBlogSlugs() error:', error?.message);
        return [];
    }
}
