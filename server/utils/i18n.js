import { appConfig } from '#shared/config';
import en from '~~/locales/en.json';

const translations = { en };

export function getT(localeInput = appConfig.i18n.defaultLocale) {
    const norm = (localeInput || '').toLowerCase().split('-')[0] || 'en';
    const dict = translations[norm] || translations[appConfig.i18n.defaultLocale] || {};

    return (key, vars = {}) => {
        let str = key.split('.').reduce((o, k) => (o && k in o ? o[k] : undefined), dict);
        if (str == null) return key; // fallback to key when missing

        for (const [k, v] of Object.entries(vars)) {
            // replace ALL occurrences of {k}
            str = str.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
        }
        return str;
    };
}

export function localeFromApiUrl(apiUrl) {
    function localeFromSearch(search) {
        const qs = search.startsWith('?') ? search.slice(1) : search;
        const sp = new URLSearchParams(qs);
        return sp.get('locale') || null;
    }

    try {
        const api = new URL(apiUrl);

        // 1) Prefer locale inside callbackURL (if present)
        const rawCallback = api.searchParams.get('callbackURL');
        if (rawCallback) {
            const decoded = decodeURIComponent(rawCallback); // e.g. "/reset-password?locale=en"
            const qIndex = decoded.indexOf('?');
            if (qIndex !== -1) {
                return localeFromSearch(decoded.slice(qIndex + 1));
            }
        }

        // 2) Otherwise, check locale directly on the API url (rare, but safe)
        return localeFromSearch(api.search);
    } catch {
        return null;
    }
}
