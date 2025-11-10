import { createError, defineEventHandler, readBody } from 'h3';
import { getUnnotifiedEmails, markAsNotified } from '~~/server/services/waitlist/index';
import { apiSuccess } from '~~/server/utils/apiResponse';
import { sendEmail } from '~~/server/services/email/send';
import { appConfig } from '~~/shared/config';
// import { requireAuth } from '~~/server/auth';

export default defineEventHandler(async (event) => {
    // Quick auth check (adapt to your system)
    // const user = await requireAuth(event);

    // if (user.role !== 'admin') {
    //     throw createError({ statusCode: 403, statusMessage: 'Forbidden' });
    // }

    const body = await readBody(event);
    const { locale } = body;

    const pending = await getUnnotifiedEmails();
    if (!pending.success) {
        throw createError({ statusCode: 500, message: 'Fetch pending emails error' });
    }

    if (pending.data.length === 0) {
        return apiSuccess(null, 'No unnotified users found.');
    }

    try {
        for (const userEmail of pending) {
            await sendEmail({
                to: userEmail,
                template: 'waitlistNotification',
                params: {
                    appName: appConfig.appName,
                    appContactEmail: appConfig.appContactEmail,
                },
                locale,
            });

            await markAsNotified(userEmail);
        }
    } catch {
        throw createError({ statusCode: 500, message: 'Waitlist notify error' });
    }
});
