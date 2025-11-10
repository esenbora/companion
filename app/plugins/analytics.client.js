import { appConfig } from '#shared/config';

export default defineNuxtPlugin(() => {
    const { public: pub } = useRuntimeConfig();
    const analyticIds = pub.analyticIds;

    const scriptUrl = {
        GA: 'https://www.googletagmanager.com/gtag/js?id=',
        UMAMI: 'https://cloud.umami.is/script.js',
        DATAFAST: 'https://datafa.st/js/script.js',
    };

    const analytics = appConfig?.analytics || {};

    if (analytics.enableGoogleAnalytics && analyticIds.GA) {
        const gaScript = document.createElement('script');
        gaScript.async = true;
        gaScript.src = scriptUrl.GA + analyticIds.GA;
        document.head.appendChild(gaScript);

        window.dataLayer = window.dataLayer || [];
        function gtag() {
            window.dataLayer.push(arguments);
        }
        window.gtag = gtag;
        window.gtag('js', new Date());
        window.gtag('config', analyticIds.GA);
    }

    if (analytics.enableUmamiAnalytics && analyticIds.UMAMI) {
        const umamiScript = document.createElement('script');
        umamiScript.defer = true;
        umamiScript.src = scriptUrl.UMAMI;
        umamiScript.setAttribute('data-website-id', analyticIds.UMAMI);
        document.head.appendChild(umamiScript);
    }

    if (analytics.enableDatafastAnalytics && analyticIds.DATAFAST) {
        const dataFastScript = document.createElement('script');
        dataFastScript.defer = true;
        dataFastScript.src = scriptUrl.DATAFAST;
        dataFastScript.setAttribute('data-website-id', analyticIds.DATAFAST);
        dataFastScript.setAttribute('data-domain', pub.baseUrl);
        document.head.appendChild(dataFastScript);
    }

    const trackEvent = (eventName, params) => {
        if (window.gtag) window.gtag('event', eventName, params);
        if (window.umami) window.umami.track(eventName, params);
        if (window.datafast) window.datafast(eventName, params);
    };

    return {
        provide: {
            trackEvent,
        },
    };
});
