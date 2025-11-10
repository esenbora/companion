/**
 * Enable:
 * 1) npm i @upstash/redis @upstash/ratelimit
 * 2) Set env via runtimeConfig: rateLimitUrl, rateLimitToken
 * 3) Configure in #shared/config.js -> appConfig.rateLimit
 */
import { appConfig } from '#shared/config';
import { createError, defineEventHandler, getHeader, getMethod, getRequestURL, setHeader } from 'h3';

let limiter = null; // undefined: not checked; false: unavailable; object: ready

async function getLimiter() {
    if (limiter !== null) return limiter;

    const { rateLimitUrl: url, rateLimitToken: token } = useRuntimeConfig();
    if (!url || !token) {
        limiter = false;
        return limiter;
    }

    const rlPkg = '@upstash/ratelimit';
    const rdPkg = '@upstash/redis';

    let Ratelimit, Redis;
    try {
        ({ Ratelimit } = await import(/* @vite-ignore */ rlPkg));
        ({ Redis } = await import(/* @vite-ignore */ rdPkg));
    } catch {
        limiter = false;
        return limiter;
    }

    const redis = new Redis({ url, token });
    limiter = new Ratelimit({
        redis,
        limiter: Ratelimit.slidingWindow(
            appConfig.rateLimit?.maxRequests || 60,
            appConfig.rateLimit?.interval || `${appConfig.rateLimit?.windowSeconds || 60} s`
        ),
    });
    return limiter;
}

export default defineEventHandler(async (event) => {
    if (!appConfig.rateLimit.enable) return;

    const { pathname } = getRequestURL(event);
    if (!pathname.startsWith('/api/')) return;
    if (getMethod(event) === 'OPTIONS') return;

    const l = await getLimiter();
    if (!l) return;

    const ip =
        getHeader(event, 'cf-connecting-ip') ||
        (getHeader(event, 'x-forwarded-for') || '').split(',')[0].trim() ||
        getHeader(event, 'x-real-ip') ||
        event.node.req.socket?.remoteAddress ||
        'unknown';

    const { success, limit, remaining, reset } = await l.limit(`${ip}:${pathname}`);

    setHeader(event, 'X-RateLimit-Limit', String(limit));
    setHeader(event, 'X-RateLimit-Remaining', String(remaining));
    setHeader(event, 'X-RateLimit-Reset', String(Math.ceil(reset / 1000)));

    if (!success) {
        setHeader(event, 'Retry-After', String(Math.max(0, Math.ceil((reset - Date.now()) / 1000))));
        throw createError({ statusCode: 429, statusMessage: 'Too Many Requests' });
    }
});
