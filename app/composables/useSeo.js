import { appConfig } from '#shared/config';

export const useSeo = () => {
    const { currentLocale } = useNuxtApp().$language;
    const route = useRoute();
    const { public: pub } = useRuntimeConfig();
    const baseUrl = pub.baseUrl;

    const isPrivatePath = (path) =>
        appConfig.privatePaths.some((pattern) => {
            const regex = new RegExp('^' + pattern.replace(/\*\*/g, '.*').replace(/\*/g, '[^/]*') + '$');
            return regex.test(path);
        });

    const setSeo = ({ pageTitle, pageDescription, image } = {}) => {
        const canonical = `${baseUrl}${route.path}`;
        const ogImageUrl = image ? (image.startsWith('http') ? image : `${baseUrl}${image}`) : `${baseUrl}${appConfig.brandingImages.openGraphImage}`;

        const isPrivate = isPrivatePath(route.path);
        const ogLocales = { en: 'en_US' };
        const ogLocale = ogLocales[currentLocale] || 'en_US';

        const isArticlePage = route.path.startsWith('/blog/');
        const ogType = isArticlePage ? 'article' : 'website';

        useSeoMeta({
            applicationName: appConfig.appName,
            referrer: 'strict-origin-when-cross-origin',

            title: pageTitle,
            description: pageDescription,
            robots: isPrivate ? { noindex: true, nofollow: true, noimageindex: true } : { index: true, follow: true },

            ogTitle: pageTitle,
            ogDescription: pageDescription,
            ogType: ogType,
            ogUrl: canonical,
            ogSiteName: appConfig.appName,
            ogLocale,
            ogImage: { url: ogImageUrl, width: 1200, height: 630, alt: pageTitle },

            twitterCard: 'summary_large_image',
            twitterTitle: pageTitle,
            twitterDescription: pageDescription,
            twitterImage: ogImageUrl,
        });

        useHead({
            htmlAttrs: { lang: currentLocale.value, dir: 'ltr', style: `--app-font:${appConfig.fontFamily}` },
            meta: [
                { name: 'Content-Language', content: currentLocale.value },
                { name: 'author', content: appConfig.appName },
                { name: 'google', content: 'notranslate' },
                { name: 'format-detection', content: 'telephone=no' },
                { name: 'apple-mobile-web-app-title', content: appConfig.appName },
            ],
            link: [
                ...(!isPrivate ? [{ rel: 'canonical', href: canonical }] : []),
                { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
                { rel: 'apple-touch-icon', href: '/images/apple-touch-icon.png' },
            ],
        });
    };

    return { setSeo };
};
