import { appConfig } from '#shared/config';

export default defineNuxtPlugin(() => {
    const { public: pub } = useRuntimeConfig();
    const affiliateProgramId = pub.affiliateProgramId;

    if (typeof window !== 'undefined' && affiliateProgramId && !window.REFINDIE_INITIALIZED) {
        const affiliateScript = document.createElement('script');
        affiliateScript.async = true;
        affiliateScript.setAttribute('data-program-id', affiliateProgramId);
        affiliateScript.src = 'https://www.refindie.com/refindie.js';
        document.head.appendChild(affiliateScript);

        window.REFINDIE_INITIALIZED = true;
    }

    return {
        provide: {
            affiliate: {
                getMetadata: () => {
                    if (!appConfig.affiliate.enable || !affiliateProgramId) return null;
                    return import.meta.client ? (window.refindie_metadata ?? null) : null;
                },
            },
        },
    };
});
