import { render } from '@vue-email/render';
import MagicLinkEmail from '~~/server/services/email/components/MagicLink.vue';

export default async function renderMagicLink({ magicUrl }, t) {
    const subject = t('emailTemplate.magicLink.subject');

    const props = {
        subject,
        instructions: t('emailTemplate.magicLink.instructions'),
        button: t('emailTemplate.magicLink.button'),
        footer: t('emailTemplate.magicLink.footer'),
        magicUrl,
    };

    const html = await render(MagicLinkEmail, props, { pretty: true });
    const text = await render(MagicLinkEmail, props, { plainText: true });

    return { subject, html, text };
}
