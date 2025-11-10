import { render } from '@vue-email/render';
import WaitlistNotification from '~~/server/services/email/components/WaitlistNotification.vue';

export default async function renderWaitlistNotification({ appName, appContactEmail }, t) {
    const { public: pub } = useRuntimeConfig();
    const subject = t('emailTemplate.waitlistNotification.subject', { appName });

    const props = {
        subject,
        greeting: t('emailTemplate.waitlistNotification.greeting'),
        body1: t('emailTemplate.waitlistNotification.body1', { appName }),
        body2: t('emailTemplate.waitlistNotification.body2'),
        instructions: t('emailTemplate.waitlistNotification.instructions'),
        footer: t('emailTemplate.waitlistNotification.footer'),
        closing: t('emailTemplate.waitlistNotification.closing', { appContactEmail }),
        button: t('emailTemplate.waitlistNotification.button'),
        accessLink: pub.baseUrl,
    };

    const html = await render(WaitlistNotification, props, { pretty: true });
    const text = await render(WaitlistNotification, props, { plainText: true });

    return { subject, html, text };
}
