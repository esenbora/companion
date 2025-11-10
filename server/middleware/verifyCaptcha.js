import { appConfig } from '#shared/config';
import { createError, defineEventHandler, getMethod, getRequestURL } from 'h3';

export default defineEventHandler(async (event) => {
    const { captcha } = appConfig;
    if (!captcha.enable) return;
    if (getMethod(event) !== 'POST') return;

    const path = new URL(getRequestURL(event)).pathname;
    if (!path.startsWith('/api/')) return;
    if (!captcha.extraProtectedAPIRoutes?.includes(path)) return;

    const token = getHeader(event, 'x-captcha-response');
    if (!token) {
        throw createError({ statusCode: 422, statusMessage: 'Captcha token missing' });
    }

    await verifyTurnstileToken(token);
});
