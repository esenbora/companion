import { appConfig } from '#shared/config';
import { PutObjectCommand } from '@aws-sdk/client-s3';
import { createError, readMultipartFormData } from 'h3';
import { requireAuth } from '~~/server/auth';
import { getBucket, getPublicUrl, getS3 } from '~~/server/storage';
import { apiSuccess } from '~~/server/utils/apiResponse';

function getExtension(filename = '') {
    const i = filename.lastIndexOf('.');
    return i !== -1 ? filename.slice(i).toLowerCase() : '';
}

export default defineEventHandler(async (event) => {
    const user = await requireAuth(event);

    const form = await readMultipartFormData(event);
    if (!form || !Array.isArray(form) || form.length === 0) throw createError({ statusCode: 400, statusMessage: 'No file uploaded' });

    const file = form.find((field) => field.type === 'file');
    if (!file) throw createError({ statusCode: 400, statusMessage: 'File not found' });

    if (file.data.length > appConfig.storage.maxFileSizeBytes) throw createError({ statusCode: 413, statusMessage: 'File too large' });
    if (!appConfig.storage.allowedMimeTypes.includes(file.type)) throw createError({ statusCode: 415, statusMessage: 'Unsupported media type' });

    const ext = getExtension(file.filename || '');
    const key = `users/${user.id}/${Date.now()}-${crypto.randomUUID()}${ext}`;

    const s3 = getS3();
    await s3.send(
        new PutObjectCommand({
            Bucket: getBucket(),
            Key: key,
            Body: file.data,
            ContentType: file.type,
        })
    );

    return apiSuccess({ url: getPublicUrl(key), filename: key });
});
