import { appConfig } from '#shared/config';
import { createError } from 'h3';
import { Resend } from 'resend';
import { getEmailTemplate } from '~~/server/services/email/templates/index';
import { getT } from '~~/server/utils/i18n';

export async function sendEmail({ to, template, params, locale = appConfig.i18n.defaultLocale, from }) {
    const recipients =
        typeof to === 'string' ? (to.trim() ? [to.trim()] : []) : Array.isArray(to) ? to.map((v) => (v ?? '').toString().trim()).filter(Boolean) : [];

    if (!recipients.length) throw createError({ statusCode: 400, statusMessage: 'Recipient (to) required' });
    if (!template) throw createError({ statusCode: 400, statusMessage: 'Template required' });

    const { resendApiKey } = useRuntimeConfig();
    if (!resendApiKey) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Key is not configured on the server.',
        });
    }

    const templateFn = getEmailTemplate(template);
    if (!templateFn) {
        throw createError({ statusCode: 404, statusMessage: `Template "${template}" not found` });
    }

    const t = getT(locale);
    let subject, html, text;
    try {
        ({ subject, html, text } = await templateFn(params, t));
    } catch {
        throw createError({ statusCode: 500, statusMessage: 'Failed to render template' });
    }

    const resend = new Resend(resendApiKey);
    const sender = from || `${appConfig.email.senderName} <${appConfig.email.senderEmail}>`;

    const payload = {
        from: sender,
        to: recipients,
        subject,
        html,
        text,
    };
    const { data, error } = await resend.emails.send(payload);

    if (error) {
        throw createError({ statusCode: 500, statusMessage: 'Failed to send email' });
    }

    return data;
}
