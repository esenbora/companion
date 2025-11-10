import { render } from '@vue-email/render';
import WaitlistConfirmation from '~~/server/services/email/components/WaitlistConfirmation.vue';

export default async function renderWaitlistConfirmation({ appName, appContactEmail }, t) {
    const subject = t('emailTemplate.waitlistConfirmation.subject');

    const props = {
        subject,
        greeting: t('emailTemplate.waitlistConfirmation.greeting'),
        body1: t('emailTemplate.waitlistConfirmation.body1'),
        body2: t('emailTemplate.waitlistConfirmation.body2', { appName }),
        instructions: t('emailTemplate.waitlistConfirmation.instructions'),
        footer: t('emailTemplate.waitlistConfirmation.footer'),
        closing: t('emailTemplate.waitlistConfirmation.closing', { appContactEmail }),
    };

    const html = await render(WaitlistConfirmation, props, { pretty: true });
    const text = await render(WaitlistConfirmation, props, { plainText: true });

    return { subject, html, text };
}
