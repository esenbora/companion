import { appConfig } from '#shared/config';

export default defineNuxtPlugin(() => {
    if (!appConfig.customerSupport.enable) {
        return;
    }

    const { public: pub } = useRuntimeConfig();
    const customerSupportId = pub.customerSupportId;

    if (typeof window !== 'undefined' && customerSupportId && !window.CRISP_INITIALIZED) {
        window.$crisp = [];
        window.CRISP_WEBSITE_ID = customerSupportId;

        const s = document.createElement('script');
        s.src = 'https://client.crisp.chat/l.js';
        s.async = true;
        document.head.appendChild(s);

        window.CRISP_INITIALIZED = true;
    }
});
