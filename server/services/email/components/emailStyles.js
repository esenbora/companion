// Default theme (shared across all emails)
export const emailTheme = {
    heading: '#111827',
    body: '#111827',
    bodyBg: '#f3f4f6',
    containerBg: '#ffffff',
    containerBorder: '#e5e7eb',
    ctaBg: '#111111',
    ctaText: '#ffffff',
    muted: '#6b7280',
};

// Shared font
export const baseFont = 'Arial, Helvetica, sans-serif';

// Build styles from theme
export function getEmailStyles() {
    const t = { ...emailTheme };

    return {
        h2: {
            color: t.heading,
            fontSize: '22px',
            fontWeight: '700',
            lineHeight: '30px',
            margin: '0 0 16px 0',
            fontFamily: baseFont,
        },
        text: {
            color: t.body,
            fontSize: '16px',
            lineHeight: '24px',
            margin: '0 0 20px 0',
            fontFamily: baseFont,
        },
        cta: {
            backgroundColor: t.ctaBg,
            color: t.ctaText,
            textDecoration: 'none',
            display: 'inline-block',
            padding: '12px 20px',
            borderRadius: '6px',
            fontWeight: '700',
            fontSize: '16px',
            lineHeight: '16px',
            margin: '0 0 20px 0',
            fontFamily: baseFont,
        },
        muted: {
            color: t.muted,
            fontSize: '14px',
            lineHeight: '21px',
            margin: '12px 0 0 0',
            wordBreak: 'break-word',
            fontFamily: baseFont,
        },
    };
}
