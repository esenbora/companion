import { render } from '@vue-email/render';
import ForgotPasswordEmail from '~~/server/services/email/components/ForgotPassword.vue';

export default async function renderForgotPassword({ name, resetUrl }, t) {
    const subject = t('emailTemplate.forgotPassword.subject');

    const props = {
        subject,
        greeting: t('emailTemplate.forgotPassword.greeting', { name }),
        instructions: t('emailTemplate.forgotPassword.instructions'),
        button: t('emailTemplate.forgotPassword.button'),
        disclaimer: t('emailTemplate.forgotPassword.disclaimer'),
        resetUrl,
    };

    const html = await render(ForgotPasswordEmail, props, { pretty: true });
    const text = await render(ForgotPasswordEmail, props, { plainText: true });

    return { subject, html, text };
}
