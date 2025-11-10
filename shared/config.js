import { enums } from './enums.js';

export const appConfig = {
    // --- Core Info ---
    appName: 'ShipAhead',
    appContactEmail: 'hello@yourdomain.com',

    // --- UI / Theme (daisyUI) ---
    theme: 'night', // daisyUI theme: https://daisyui.com/docs/themes/. Popular options: light, dark, night, forest, luxury, corporate, cupcake
    fontFamily: 'Space Grotesk', // Google Font Name: https://fonts.google.com/. Must be available on Google Fonts. Examples: Inter, Poppins, Roboto
    dockNavigation: false, // Enable floating dock navigation on mobile

    // --- Branding ---
    brandingImages: {
        logo: '/images/logo.png', // Main logo (recommended: PNG, ~200x50px)
        openGraphImage: '/images/open-graph.png', // Social sharing image (1200x630px recommended)
    },

    // --- Internationalization ---
    i18n: {
        defaultLocale: 'en',
        locales: [{ code: 'en', name: 'English' }], // Add more: { code: 'es', name: 'Spanish' }
        datetimeFormats: {
            en: {
                short: {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                },
                long: {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    weekday: 'short',
                    hour: 'numeric',
                    minute: 'numeric',
                    hour12: true,
                },
            },
            // Add more for other locales if needed
        },
        numberFormats: {
            en: {
                moneyNoCents: {
                    style: 'currency',
                    currency: 'USD', // Change to your primary currency
                    notation: 'standard',
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0,
                    currencyDisplay: 'symbol',
                },
                decimal: {
                    style: 'decimal',
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                },
                percent: {
                    style: 'percent',
                    useGrouping: false,
                },
            },
            // Add more for other locales if needed
        },
    },

    // --- Privacy/Security ---
    // Paths that are not indexed by search engines (robots.txt + meta tags)
    // Also used for redirect logic after authentication
    privatePaths: [
        '/admin/**', // Admin dashboard and sub-pages
        '/profile/**', // User profile pages
        '/tos',
        '/privacy-policy',
        '/payment-success',
        '/payment-failed',
        '/sign-in',
        '/sign-up',
        '/forgot-password',
        '/reset-password',
    ],

    // --- PWA (Progressive Web App) ---
    pwa: {
        enable: false, // Enable PWA features (install prompt, offline support, etc.)
    },

    // --- Customer Support ---
    customerSupport: {
        enable: false, // Enable built-in help widget/chat support
    },

    // --- Captcha (global flag + extra routes middleware) ---
    captcha: {
        enable: false, // Enable CAPTCHA protection on forms
        extraProtectedAPIRoutes: [], // Additional API routes to protect: ['/api/contact', '/api/newsletter']
    },

    // --- Affiliates ---
    affiliate: {
        enable: false, // Enable affiliate/referral system
        inviteUrl: '', // Base URL for affiliate links
    },

    // --- Social Links ---
    // Update with your actual social media handles
    // Set to empty string or remove lines you don't use
    socialLinks: {
        twitter: 'https://x.com/tomhan245',
        tiktok: 'https://www.tiktok.com/@your-handle',
        github: 'https://github.com/your-handle',
        threads: 'https://www.threads.net/tomhan245',
        facebook: 'https://www.facebook.com/your-handle',
        instagram: 'https://www.instagram.com/your-handle',
        linkedin: 'https://www.linkedin.com/company/your-company',
        youtube: 'https://www.youtube.com/@your-handle',
        discord: 'https://discord.gg/your-invite-code',
        reddit: 'https://www.reddit.com/user/your-handle',
        pinterest: 'https://www.pinterest.com/your-handle',
        medium: 'https://medium.com/@your-handle',
    },

    // --- Analytics ---
    analytics: {
        enableGoogleAnalytics: false, // Requires ANALYTICS_GA_ID env var
        enableUmamiAnalytics: false, // Requires ANALYTICS_UMAMI_WEBSITE_ID and UMAMI_URL env vars
        enableDatafastAnalytics: false, // Requires ANALYTICS_DATAFAST_WEBSITE_ID env var
    },

    // --- Pricing/Plans ---
    pricing: {
        successUrlPath: '/payment-success', // Redirect after successful payment
        failedUrlPath: '/payment-failed', // Redirect after failed payment
        plans: [
            // Uncomment and configure for one-time payments:
            // {
            //     tierKey: enums.paymentTier.starter,
            //     badge: '',
            //     price: {
            //         oneTime: {
            //             originalPrice: 99,
            //             price: 79,
            //             priceId: 'price_oneTimeStarter',    // Stripe Price ID
            //             promoCodeId: '',
            //             mode: 'payment', // payment for one time payment
            //         },
            //         monthly: null,
            //         yearly: null,
            //     },
            //     features: ['nuxtjs', 'oauth', 'database', 'emails'],
            //     note: 'oneTimePayment',
            // },
            {
                tierKey: enums.paymentTier.starter,
                badge: '', // Optional: 'popular', 'recommended', etc.
                price: {
                    oneTime: null,
                    monthly: {
                        originalPrice: 20, // Show crossed-out price
                        price: 10, // Current price
                        priceId: 'price_monthlyStarter', // Stripe Price ID
                        promoCodeId: '', // Optional Stripe promo code
                        mode: 'subscription',
                    },
                    yearly: {
                        originalPrice: 120,
                        price: 60, // Usually ~2 months free
                        priceId: 'price_yearlyStarter',
                        promoCodeId: '',
                        mode: 'subscription',
                    },
                },
                features: ['nuxtjs', 'oauth', 'database', 'emails'], // Feature keys (define in your features enum)
                note: 'subscriptionPayment',
            },
            {
                tierKey: enums.paymentTier.pro,
                badge: 'popular', // Highlight this plan
                price: {
                    oneTime: null,
                    monthly: {
                        originalPrice: 30,
                        price: 20,
                        priceId: 'price_monthlyPro',
                        promoCodeId: '',
                        mode: 'subscription',
                    },
                    yearly: {
                        originalPrice: 240,
                        price: 120,
                        priceId: 'price_yearlyPro',
                        promoCodeId: '',
                        mode: 'subscription',
                    },
                },
                features: ['nuxtjs', 'oauth', 'database', 'emails', 'latestUpdates', 'support247'],
                note: 'subscriptionPayment',
            },
        ],
    },

    // --- Authentication ---
    auth: {
        enableEmailPassword: true, // Allow email/password registration
        enableEmailVerification: false, // Require email verification after signup
        enableMagicLinkSignIn: false, // Allow passwordless login via email link

        // OAuth providers to enable.
        // NOTE: Each provider here MUST have matching env vars AND runtimeConfig entries (see nuxt.config.js).
        // Available: 'google', 'github', 'facebook', 'twitter', 'discord', 'apple'
        // Example env vars for Google:
        //   OAUTH_GOOGLE_CLIENT_ID
        //   OAUTH_GOOGLE_CLIENT_SECRET
        oauthProviders: ['google'],

        redirectAfterSignIn: '/', // Where to redirect after successful login
        tokenExpiresInSeconds: 60 * 60, // 1 hour - JWT token expiry
        sessionLifetimeSeconds: 60 * 60 * 24 * 7, // 7 days - how long user stays logged in
        sessionRefreshIntervalSeconds: 60 * 60 * 24, // 24 hours - when to refresh session

        password: {
            minLength: 8,
            maxLength: 128,
            pattern: /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/, // At least 1 digit, 1 lowercase, 1 uppercase
        },
    },

    // --- Email ---
    email: {
        senderName: 'Your Name',
        senderEmail: 'hello@resend.yourdomain.com',
    },

    // --- AI Integration ---
    ai: {
        model: 'openai/gpt-4o', // OpenRouter model name: https://openrouter.ai/models
        // Popular options: 'openai/gpt-4o', 'anthropic/claude-3-sonnet'
        // Requires OPENROUTER_API_KEY env var
    },

    // --- Rate Limiting ---
    rateLimit: {
        enable: false, // Enable API rate limiting
        maxRequests: 60, // Max requests per window
        windowSeconds: 10, // Time window in seconds
        interval: '1 m', // Redis format: '1 m', '30 s', '1 h'
        storage: 'memory', // 'memory' or 'redis' (redis requires REDIS_URL env var)
    },

    // --- File Storage ---
    storage: {
        maxFileSizeBytes: 20 * 1024 * 1024, // 20MB max file size
        allowedMimeTypes: [
            // Restrict file types for security
            'image/jpeg',
            'image/png',
            'image/webp',
            'application/pdf',
        ],
    },
};
