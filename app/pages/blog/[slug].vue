<template>
    <div class="flex w-full justify-center px-2">
        <div class="mx-auto w-full max-w-5xl px-4 py-8">
            <div v-if="pending" class="mx-auto w-full px-4 py-8">
                <Skeleton />
            </div>
            <div v-else-if="pageData" class="mx-auto w-full px-4">
                <Breadcrumbs :items="[{ label: t('pages.blog.title'), to: '/blog' }, { label: pageData.title || t('pages.blog.title') }]" />

                <div class="py-8">
                    <h1 class="mb-4 text-center text-4xl leading-tight font-extrabold text-gray-800 dark:text-gray-100">
                        {{ pageData.title }}
                    </h1>
                    <div class="mt-1 mb-2 text-center text-sm text-gray-500 dark:text-gray-400">
                        <template v-if="pageData?.category">
                            <span>{{ pageData.date ? d(pageData.date) : '-' }}</span>
                            <span class="mx-2">•</span>
                            <span class="font-semibold">{{ pageData.category }}</span>
                        </template>
                    </div>
                    <div class="mt-1 mb-6 text-center text-sm text-gray-500 dark:text-gray-400">
                        <span v-if="pageData.author" class="ml-2">{{ pageData.author }}</span>
                    </div>
                    <figure v-show="pageData.thumbnail" class="card mb-8 overflow-hidden shadow-lg">
                        <Image
                            :src="pageData.thumbnail"
                            width="1080"
                            class="h-64 w-full object-cover md:h-84 lg:h-108"
                            :alt="pageData.title"
                            placeholder="https://placehold.co/1080x600?text=..." />
                    </figure>
                    <div class="prose dark:prose-invert prose-md mx-auto mt-6 max-w-none" v-html="pageData.html" />
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { appConfig } from '#shared/config';
import fm from 'front-matter';
import { marked } from 'marked';

const { currentLocale, d, t } = useNuxtApp().$language;
const { setSeo } = useSeo();
const route = useRoute();

// Custom renderer for marked to customize code blocks
const renderer = new marked.Renderer();
let codeBlockIndex = 0;

renderer.code = (token, infostring) => {
    const code = typeof token === 'object' && token.text ? token.text : String(token || '');
    const lang = typeof token === 'object' && token.lang ? token.lang : infostring || '';
    const [language = '', meta = ''] = lang.split(' ');
    const titleMatch = meta.match(/{title="([^"]+)"}/);
    const title = titleMatch ? titleMatch[1] : language || 'Code';
    const escapedCode = code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    const id = `code-${route.params.slug}-${codeBlockIndex++}`;
    return `
        <div class="text-sm bg-base-100 rounded-lg overflow-hidden border border-base-content/20">
            <div class="px-4 py-2 flex justify-between items-center border-b border-base-content/20">
                <span>${title}</span>
                <button class="copy-button text-gray-300 hover:text-white focus:outline-none cursor-pointer" data-clipboard-target="#${id}" aria-label="Copy code">
                    <svg class="copy-icon h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect>
                        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path>
                    </svg>
                    <svg class="check-icon h-5 w-5 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                </button>
            </div>
            <pre class="p-4 mt-0! mb-0! overflow-auto"><code id="${id}" class="${language ? `language-${language}` : ''}">${escapedCode}</code></pre>
        </div>
    `;
};

renderer.checkbox = () => '<input type="checkbox" class="checkbox" />';

// Configure marked to use the custom renderer
marked.setOptions({
    renderer,
    highlight: (code) => code,
});

const config = useRuntimeConfig();
const pub = config.public;

// Fetch and process the markdown content
const {
    data: pageData,
    pending,
    error,
} = await useAsyncData(
    () => `blog-post-${route.params.slug}-${currentLocale.value}`,
    async () => {
        const isServer = import.meta.server;
        const filePath = `/blog/${route.params.slug}/index.${currentLocale.value}.md`;
        let md;

        if (isServer) {
            const preset = config.nitroPreset;
            const isDev = process.env.NODE_ENV === 'development';

            if (isDev) {
                // Dev SSR: Local FS from source public/
                const fs = await import('node:fs/promises');
                const path = await import('node:path');
                const assetPath = path.join(process.cwd(), 'public', filePath);
                try {
                    md = await fs.readFile(assetPath, 'utf-8');
                } catch (fsErr) {
                    console.error('Dev FS Error:', { message: fsErr.message, path: assetPath });
                    throw createError({ statusCode: 404, statusMessage: 'Dev asset missing' });
                }
            } else if (preset === 'cloudflare_module') {
                // Prod SSR Workers: ASSETS binding (in-memory)
                const event = useRequestEvent();
                const assetUrl = new URL(filePath, pub.baseUrl).href;
                const assetReq = new Request(assetUrl, { headers: { Accept: 'text/plain' } });
                try {
                    const assetResponse = await event.context.cloudflare?.env?.ASSETS.fetch(assetReq);
                    if (!assetResponse || assetResponse.status !== 200) {
                        throw new Error(`Asset fetch failed: ${assetResponse?.status || 'no response'}`);
                    }
                    md = await assetResponse.text();
                } catch (assetErr) {
                    console.error('Workers Asset Error:', { message: assetErr.message, url: assetUrl });
                    throw createError({ statusCode: 404, statusMessage: 'Workers asset missing' });
                }
            } else {
                // Prod SSR Node/Vercel/Netlify/others: FS on bundled .output/public/
                const fs = await import('node:fs/promises');
                const path = await import('node:path');
                const assetPath = path.join(process.cwd(), '.output/public', filePath);
                try {
                    md = await fs.readFile(assetPath, 'utf-8');
                } catch (fsErr) {
                    console.error('Node FS Error:', { message: fsErr.message, path: assetPath });
                    throw createError({ statusCode: 404, statusMessage: 'Node asset missing' });
                }
            }

            if (!md || md.trim() === '') {
                throw createError({ statusCode: 404, statusMessage: 'Empty content' });
            }
        } else {
            // Client-side: Universal CDN fetch
            md = await $fetch(filePath, {
                baseURL: pub.baseUrl,
                parseResponse: (res) => res,
            });
            if (!md) {
                throw createError({ statusCode: 404, statusMessage: 'Client fetch failed' });
            }
        }

        try {
            const { attributes, body } = fm(md);
            if (!Object.keys(attributes).length) {
                throw createError({ statusCode: 404, statusMessage: 'No front-matter' });
            }
            return {
                ...attributes,
                html: marked.parse(body || ''),
            };
        } catch (parseErr) {
            console.error('Parse Error:', parseErr.message);
            throw createError({ statusCode: 404, statusMessage: 'Parse failed' });
        }
    }
);

// Auto-handle errors
if (error.value) {
    await showError({
        statusCode: error.value.statusCode || 404,
        statusMessage: error.value.statusMessage || 'Page not found',
        fatal: false,
    });
}

if (pageData.value) {
    setSeo({
        pageTitle: pageData.value.title || t('pages.blog.title'),
        pageDescription: pageData.value.description || '',
    });

    useSchemaOrg([
        defineArticle({
            headline: () => pageData.value?.title,
            description: () => pageData.value?.description,
            author: {
                type: 'Person',
                name: () => pageData.value?.author,
            },
            datePublished: () => pageData.value?.date,
            dateModified: () => new Date().toISOString(),
            image: () =>
                pageData.value?.thumbnail
                    ? [
                          {
                              type: 'ImageObject',
                              url: pageData.value.thumbnail.startsWith('http')
                                  ? pageData.value.thumbnail
                                  : `${pub.baseUrl}${pageData.value.thumbnail}`,
                          },
                      ]
                    : [],
            publisher: {
                type: 'Organization',
                name: () => appConfig.appName,
                logo: { type: 'ImageObject', url: () => `${pub.baseUrl}/favicon.ico` },
            },
            mainEntityOfPage: { type: 'WebPage', '@id': () => `${pub.baseUrl}${route.path}` },
            isAccessibleForFree: true,
            articleSection: () => pageData.value?.category,
            wordCount: () => Math.floor((pageData.value?.html?.length || 0) / 5),
        }),

        defineBreadcrumb({
            itemListElement: [
                {
                    type: 'ListItem',
                    position: 1,
                    name: () => t('pages.blog.title'),
                    item: `${pub.baseUrl}/blog`,
                },
                {
                    type: 'ListItem',
                    position: 2,
                    name: () => pageData.value?.title || t('pages.blog.title'),
                    item: `${pub.baseUrl}${route.path}`,
                },
            ],
        }),
    ]);
}

// Client-side script to handle copy functionality
onMounted(() => {
    setTimeout(() => {
        document.querySelectorAll('.copy-button').forEach((btn) => {
            btn.addEventListener('click', async () => {
                const id = btn.getAttribute('data-clipboard-target');
                const code = document.querySelector(id);
                if (code) {
                    try {
                        await navigator.clipboard.writeText(code.textContent || '');
                        const copyIcon = btn.querySelector('.copy-icon');
                        const checkIcon = btn.querySelector('.check-icon');
                        if (copyIcon) copyIcon.classList.add('hidden');
                        if (checkIcon) checkIcon.classList.remove('hidden');
                        setTimeout(() => {
                            if (copyIcon) copyIcon.classList.remove('hidden');
                            if (checkIcon) checkIcon.classList.add('hidden');
                        }, 2000);
                    } catch (e) {
                        console.error('Copy failed', e);
                    }
                }
            });
        });
    }, 100);

    const style = document.createElement('style');
    style.textContent =
        '.checklist{list-style:none;margin-left:0;padding-left:0}.checklist li{display:flex;align-items:center;margin-bottom:8px}.checkbox{margin-right:8px}';
    document.head.appendChild(style);
});
</script>
