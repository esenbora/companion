import tailwindcss from '@tailwindcss/vite';
import vue from '@vitejs/plugin-vue';
import { getBlogSlugs } from './app/utils/getBlogSlugs';
import { appConfig } from './shared/config';

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    ssr: true, // Enable server-side rendering or set to false for static site generation
    compatibilityDate: '2025-07-19',
    devtools: { enabled: false },

    // 1. Runtime Config
    runtimeConfig: {
        // --- Private config (to server only) ---

        // --- Captcha ---
        turnstile: { secretKey: process.env.CAPTCHA_SECRET },

        // --- OpenRouter AI ---
        openrouterApiKey: process.env.OPENROUTER_API_KEY,

        // --- Payments ---
        stripeSecretKey: process.env.STRIPE_SECRET_KEY,
        stripeWebhookSecret: process.env.STRIPE_WEBHOOK_SECRET,

        // --- Email Service ---
        resendApiKey: process.env.RESEND_API_KEY,

        // --- Auth ---
        betterAuthSecret: process.env.BETTER_AUTH_SECRET,

        // --- OAuth ---
        oauthProviders: {
            google: {
                clientId: process.env.OAUTH_GOOGLE_CLIENT_ID,
                clientSecret: process.env.OAUTH_GOOGLE_CLIENT_SECRET,
            },
        },

        // --- Database ---
        databaseUrl: process.env.DATABASE_URL,

        // --- Storage (R2, S3, etc) ---
        storageRegion: process.env.STORAGE_REGION,
        storageBucketName: process.env.STORAGE_BUCKET_NAME,
        storageAccessKeyId: process.env.STORAGE_ACCESS_KEY_ID,
        storageSecretAccessKey: process.env.STORAGE_SECRET_ACCESS_KEY,
        storageEndpoint: process.env.STORAGE_ENDPOINT,

        // --- Rate Limit ---
        rateLimitUrl: process.env.UPSTASH_REDIS_REST_URL,
        rateLimitToken: process.env.UPSTASH_REDIS_REST_TOKEN,

        // --- Cron ---
        cronSecret: process.env.CRON_SECRET,

        // --- Nitro Preset ---
        nitroPreset: process.env.NITRO_PRESET,

        // --- Public (client + server) ---
        public: {
            // --- Site Info ---
            baseUrl: process.env.BASE_URL || 'http://localhost:3000',
            // --- Storage Public Url ---
            storagePublicUrl: process.env.STORAGE_PUBLIC_URL,
            // --- Analytics ---
            analyticIds: {
                GA: process.env.ANALYTICS_GA_ID,
                UMAMI: process.env.ANALYTICS_UMAMI_WEBSITE_ID,
                DATAFAST: process.env.ANALYTICS_DATAFAST_WEBSITE_ID,
            },
            // --- Affiliate ---
            affiliateProgramId: process.env.AFFILIATE_PROGRAM_ID,
            // --- Customer Support ---
            customerSupportId: process.env.CUSTOMER_SUPPORT_ID,
        },
    },

    // 2. Modules
    modules: [
        '@nuxt/icon',
        '@nuxt/image',
        '@nuxt/eslint',
        '@nuxtjs/google-fonts',
        '@nuxtjs/seo',
        ...(appConfig.captcha.enable ? ['@nuxtjs/turnstile'] : []),
        ...(appConfig.pwa.enable ? ['@vite-pwa/nuxt'] : []),
    ],

    // 3. Modules Config
    image: {
        provider: 'ipx',
        // tip: restrict domains in real projects instead of '*'
        // domains: ['images.example.com'],
        domains: ['*'],
    },
    googleFonts: {
        families: {
            [appConfig.fontFamily]: [400, 500, 600, 700],
        },
        display: 'swap',
        download: true,
        overwriting: true,
        inject: true,
    },
    ...(appConfig.captcha.enable
        ? {
              turnstile: {
                  siteKey: process.env.CAPTCHA_SITE_KEY,
              },
          }
        : {}),

    // 4. App (head/meta)
    app: {
        head: {
            meta: [
                { charset: 'utf-8' },
                {
                    name: 'viewport',
                    content: 'width=device-width, initial-scale=1.0, viewport-fit=cover',
                },
            ],
        },
    },

    // 5. CSS and Vite
    css: ['@/assets/styles/main.css'],
    vite: {
        plugins: [tailwindcss()],
    },

    // 6. SEO, Site, Robots, Sitemap
    site: {
        url: process.env.BASE_URL || 'http://localhost:3000',
        name: appConfig.appName,
        defaultLocale: appConfig.i18n.defaultLocale,
    },
    sitemap: {
        exclude: appConfig.privatePaths,
        urls: [...getBlogSlugs()],
    },
    seo: {
        canonicalLowercase: false,
    },
    robots: {
        disallow: appConfig.privatePaths.map((p) => p.replace('**', '*')),
    },
    ogImage: {
        enabled: false, // Disable nuxt-og-image
    },
    ignore: [], // ignore pages so that certain routes unable to accessed directly, e.g. /admin

    // 7. Conditional PWA config
    ...(appConfig.pwa.enable
        ? {
              pwa: {
                  selfDestroying: true,
                  registerType: 'autoUpdate',
                  manifest: {
                      id: '/',
                      name: appConfig.appName,
                      short_name: appConfig.appName,
                      orientation: 'natural',
                      display: 'standalone',
                      icons: [
                          {
                              src: 'images/pwa-icon-48x48.png',
                              sizes: '48x48',
                              type: 'image/png',
                              purpose: 'any',
                          },
                          {
                              src: 'images/pwa-icon-192x192.png',
                              sizes: '192x192',
                              type: 'image/png',
                              purpose: 'any',
                          },
                          {
                              src: 'images/pwa-icon-512x512.png',
                              sizes: '512x512',
                              type: 'image/png',
                              purpose: 'any',
                          },
                      ],
                  },
              },
          }
        : {}),

    // 8. Nitro (server/runtime) config
    nitro: {
        preset: process.env.NITRO_PRESET,
        rollupConfig: {
            plugins: [vue()],
            external: process.env.NITRO_PRESET == 'cloudflare_module' ? ['@react-email/render', 'pg-native'] : undefined,
        },
        routeRules: {
            '/**': {
                headers: {
                    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
                    'X-Frame-Options': 'SAMEORIGIN',
                    'X-Content-Type-Options': 'nosniff',
                    'Referrer-Policy': 'strict-origin-when-cross-origin',
                },
            },
        },
    },
});
