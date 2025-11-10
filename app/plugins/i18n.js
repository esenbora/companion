import { appConfig } from '#shared/config';
import { createI18n } from 'vue-i18n';
import { messages } from '~~/locales/messages';

export default defineNuxtPlugin(() => {
    const cookie = useCookie('lang');
    const rawAvailable = appConfig.i18n.locales.map((l) => l.code); // e.g., ['en', 'zh-CN', 'zh-HK', 'zh-TW']
    const available = rawAvailable.map((code) => code.toLowerCase()); // Normalize to lowercase: ['en', 'zh-cn', 'zh-hk', 'zh-tw']
    const fallback = appConfig.i18n.defaultLocale.toLowerCase(); // Ensure lowercase

    const detectInitialLocale = () => {
        // 1) Cookie (normalize case for match)
        if (cookie.value) {
            const cookieLower = cookie.value.toLowerCase();
            const exactIndex = available.indexOf(cookieLower);
            if (exactIndex !== -1) return rawAvailable[exactIndex]; // Return original casing from config
        }

        // 2) Browser language (client only)
        if (import.meta.client) {
            const navLang = (navigator.language || '').toLowerCase();
            const base = navLang.split('-')[0];

            // Exact match (case-insensitive)
            const exactIndex = available.indexOf(navLang);
            if (exactIndex !== -1) return rawAvailable[exactIndex];

            // Subtag match (e.g., 'zh-cn' for 'zh-cn-foo')
            const subtag = navLang.split('-').slice(0, 2).join('-');
            const subtagIndex = available.indexOf(subtag);
            if (subtagIndex !== -1) return rawAvailable[subtagIndex];

            // Base match (e.g., 'zh-cn' for 'zh')
            const baseIndex = available.findIndex((code) => code.startsWith(base));
            if (baseIndex !== -1) return rawAvailable[baseIndex];
        }

        // 3) Default
        return appConfig.i18n.defaultLocale; // Original casing
    };

    const initial = detectInitialLocale();
    cookie.value = initial.toLowerCase(); // Store lowercase in cookie for consistency

    const i18n = createI18n({
        legacy: false,
        globalInjection: false,
        locale: initial.toLowerCase(), // Use lowercase for message lookup
        fallbackLocale: fallback,
        warnHtmlMessage: false,
        escapeParameterHtml: true,
        messages,
        datetimeFormats: appConfig.i18n.datetimeFormats,
        numberFormats: appConfig.i18n.numberFormats,
    });

    useHead({ htmlAttrs: { lang: initial } }); // Use original casing for <html lang>

    const switchLanguage = (code) => {
        const lowerCode = code.toLowerCase();
        if (!available.includes(lowerCode)) return;
        const originalCode = rawAvailable[available.indexOf(lowerCode)];
        i18n.global.locale.value = lowerCode; // Lowercase for lookup
        cookie.value = lowerCode;
        useHead({ htmlAttrs: { lang: originalCode } });
    };

    return {
        provide: {
            language: {
                ...i18n.global,
                currentLocale: i18n.global.locale,
                availableLocales: appConfig.i18n.locales, // Keep original for display
                switchLanguage,
            },
        },
    };
});
