import { DeleteObjectCommand } from '@aws-sdk/client-s3';
import { createError } from 'h3';
import { requireAuth } from '~~/server/auth';
import { getBucket, getS3 } from '~~/server/storage';
import { apiSuccess } from '~~/server/utils/apiResponse';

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
        await getS3().send(new DeleteObjectCommand({ Bucket: getBucket(), Key: key }));
    } catch {
        throw createError({ statusCode: 500, statusMessage: 'Storage error' });
    }
    return apiSuccess();
});
