import { createError } from 'h3';
import { appConfig } from '#shared/config';

export function getAi() {
    if (!appConfig.ai.model) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Model not configured',
        });
    }

    const { openrouterApiKey, public: pub } = useRuntimeConfig();
    if (!openrouterApiKey) {
        throw createError({
            statusCode: 500,
            statusMessage: 'OPENROUTER_API_KEY missing',
        });
    }

    const chat = async ({ messages, extra = {} }) => {
        const response = await $fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${openrouterApiKey}`,
                'HTTP-Referer': pub.baseUrl,
                'X-Title': appConfig.appName,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: appConfig.ai.model,
                messages,
                ...extra,
            }),
        });

        if (!response.ok) {
            throw new Error(`API error: ${response.status} ${response.statusText}`);
        }

        return response;
    };

    return { chat };
}
