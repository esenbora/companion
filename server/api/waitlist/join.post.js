import { createError, defineEventHandler } from 'h3';
import { joinWaitlist } from '~~/server/services/waitlist/index';
import { apiSuccess } from '~~/server/utils/apiResponse';
import { sendEmail } from '~~/server/services/email/send';
import { appConfig } from '~~/shared/config';

export default defineEventHandler(async (event) => {
    const body = await readBody(event);
    const { email, locale } = body;

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw createError({ statusCode: 400, message: useI18n(event).t('api.waitlist.join.invalidEmail') });
    }

    const response = await joinWaitlist(email);
    if (!response.success) {
        return response;
    }

    try {
        await sendEmail({
            to: email,
            template: 'waitlistConfirmation',
            params: {
                appName: appConfig.appName,
                appContactEmail: appConfig.appContactEmail,
            },
            locale,
        });
    } catch (err) {
        throw createError({ statusCode: 500, statusMessage: `Join waitlist error: ${err.message}` });
    }

    return apiSuccess();
});
