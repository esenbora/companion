import { render } from '@vue-email/render';
import VerifyEmail from '~~/server/services/email/components/VerifyEmail.vue';

export default async function renderVerifyEmail({ name, verifyUrl }, t) {
    const subject = t('emailTemplate.verifyEmail.subject');

    const props = {
        subject,
        greeting: t('emailTemplate.verifyEmail.greeting', { name }),
        instructions: t('emailTemplate.verifyEmail.instructions'),
        button: t('emailTemplate.verifyEmail.button'),
        disclaimer: t('emailTemplate.verifyEmail.disclaimer'),
        verifyUrl,
    };

    const html = await render(VerifyEmail, props, { pretty: true });
    const text = await render(VerifyEmail, props, { plainText: true });

    return { subject, html, text };
}
