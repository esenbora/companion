import { appConfig } from '#shared/config';
import { createError, defineEventHandler, getHeader, readBody, readMultipartFormData } from 'h3';
import { getAi } from '~~/server/ai';

export default defineEventHandler(async (event) => {
    const ai = getAi();

    // Accept JSON or multipart/form-data
    const contentType = (getHeader(event, 'content-type') || '').toLowerCase();
    let messages;
    const extra = {}; // Allow passing extra options like response_format

    if (contentType.includes('application/json')) {
        // JSON body: { messages?, text?, imageFile?, response_format?, ...extra }
        const body = await readBody(event);
        messages = body.messages;

        // Support optional response_format for JSON mode
        if (body.response_format) {
            extra.response_format = body.response_format;
        }

        if (!messages) {
            // Fallback to simple user message from text and/or imageFile (assume imageFile is base64 URL or HTTP URL string)
            const userContent = [];
            if (body.text) {
                userContent.push({ type: 'text', text: body.text });
            }
            if (body.imageFile) {
                userContent.push({
                    type: 'image_url',
                    image_url: { url: body.imageFile },
                });
            }

            if (userContent.length === 0) {
                throw createError({
                    statusCode: 400,
                    statusMessage: 'Provide "messages" or at least one of "text" or "imageFile".',
                });
            }

            messages = [
                {
                    role: 'user',
                    content: userContent.length > 1 ? userContent : userContent[0],
                },
            ];
        }
    } else {
        // Multipart body: fields: messages? | (text?, image?, response_format?)
        const form = await readMultipartFormData(event);

        const messagesField = form?.find((f) => f.name === 'messages');
        const responseFormatField = form?.find((f) => f.name === 'response_format');

        if (messagesField?.data) {
            try {
                messages = JSON.parse(messagesField.data.toString());
            } catch (err) {
                throw createError({
                    statusCode: 400,
                    statusMessage: 'Invalid messages JSON',
                    data: String(err?.message || err),
                });
            }
        } else {
            const text = form?.find((f) => f.name === 'text')?.data?.toString() || '';
            const image = form?.find((f) => f.name === 'image');

            if (!text && !image) {
                throw createError({
                    statusCode: 400,
                    statusMessage: 'Provide "messages" or at least one of "text" or "image".',
                });
            }

            if (image?.data && image.data.length > appConfig.storage.maxFileSizeBytes) {
                throw createError({
                    statusCode: 413,
                    statusMessage: `Image too large (limit ${appConfig.storage.maxFileSizeBytes} bytes).`,
                });
            }

            const base64Image = image?.data ? `data:${image.type};base64,${image.data.toString('base64')}` : null;

            const userContent = [];
            if (text) userContent.push({ type: 'text', text });
            if (base64Image)
                userContent.push({
                    type: 'image_url',
                    image_url: { url: base64Image },
                });

            messages = [
                {
                    role: 'user',
                    content: userContent.length > 1 ? userContent : userContent[0],
                },
            ];
        }

        // Optional response_format from multipart (as JSON string)
        if (responseFormatField?.data) {
            try {
                extra.response_format = JSON.parse(responseFormatField.data.toString());
            } catch {
                // Ignore invalid, default to JSON mode
            }
        }
    }

    if (!Array.isArray(messages) || messages.length === 0) {
        throw createError({
            statusCode: 400,
            statusMessage: '"messages" must be a non-empty array.',
        });
    }

    // Default to JSON mode if not specified
    if (!extra.response_format) {
        extra.response_format = { type: 'json_object' };
    }

    // Call model
    let resp;
    try {
        resp = await ai.chat({
            messages,
            extra,
        });
    } catch (err) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Failed to generate response.',
            data: err instanceof Error ? err.message : undefined,
        });
    }

    const rawContent = resp?.choices?.[0]?.message?.content || '';
    if (!rawContent) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Empty response from model.',
        });
    }

    // If JSON mode, parse; else return raw content
    if (extra.response_format?.type === 'json_object') {
        const jsonString = rawContent.replace(/```json|```/g, '').trim();
        try {
            return JSON.parse(jsonString);
        } catch (err) {
            throw createError({
                statusCode: 500,
                statusMessage: 'Model did not return valid JSON',
                data: err instanceof Error ? err.message : undefined,
            });
        }
    } else {
        // For non-JSON mode, return the full response object or just content
        return rawContent;
    }
});
