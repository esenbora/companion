import { GetObjectCommand } from '@aws-sdk/client-s3';
import { createError, sendStream, setResponseHeader } from 'h3';
import { requireAuth } from '~~/server/auth';
import { getBucket, getS3 } from '~~/server/storage';

function safeAscii(name = 'file') {
    return (
        name
            .replace(/[\r\n"]/g, '_')
            .replace(/[^\x20-\x7E]/g, '_')
            .slice(0, 120) || 'file'
    );
}

export default defineEventHandler(async (event) => {
    const user = await requireAuth(event);

    const safeDecode = (v = '') => {
        try {
            return decodeURIComponent(v);
        } catch {
            return '';
        }
    };
    const raw = event.context.params?.filename;
    const key = safeDecode(raw);
    if (!key) throw createError({ statusCode: 400, statusMessage: 'Missing filename' });

    const prefix = `users/${user.id}/`;
    if (!key.startsWith(prefix)) throw createError({ statusCode: 403, statusMessage: 'Forbidden' });

    try {
        const obj = await getS3().send(new GetObjectCommand({ Bucket: getBucket(), Key: key }));

        setResponseHeader(event, 'Content-Type', obj.ContentType || 'application/octet-stream');
        if (obj.ContentLength != null) setResponseHeader(event, 'Content-Length', String(obj.ContentLength));
        if (obj.ETag) setResponseHeader(event, 'ETag', String(obj.ETag).replace(/"/g, ''));
        if (obj.LastModified) setResponseHeader(event, 'Last-Modified', new Date(obj.LastModified).toUTCString());

        const base = key.split('/').pop() || 'file';
        const ascii = safeAscii(base);
        setResponseHeader(event, 'Content-Disposition', `attachment; filename="${ascii}"; filename*=UTF-8''${encodeURIComponent(base)}`);

        return sendStream(event, obj.Body);
    } catch (e) {
        if (e?.$metadata?.httpStatusCode === 404 || e?.name === 'NoSuchKey') {
            throw createError({ statusCode: 404, statusMessage: 'File not found' });
        }
        throw createError({ statusCode: 500, statusMessage: 'Storage error' });
    }
});
