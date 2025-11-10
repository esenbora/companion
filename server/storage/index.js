import { S3Client } from '@aws-sdk/client-s3';
import { createError } from 'h3';

let s3 = null;

export function getS3() {
    if (!s3) {
        const { storageRegion, storageEndpoint, storageAccessKeyId, storageSecretAccessKey } = useRuntimeConfig();
        if (!storageRegion || !storageEndpoint || !storageAccessKeyId || !storageSecretAccessKey) {
            throw createError({ statusCode: 500, statusMessage: 'Storage is not configured on the server.' });
        }
        s3 = new S3Client({
            region: storageRegion,
            endpoint: storageEndpoint,
            credentials: {
                accessKeyId: storageAccessKeyId,
                secretAccessKey: storageSecretAccessKey,
            },
        });
    }
    return s3;
}

export function getBucket() {
    const { storageBucketName } = useRuntimeConfig();
    if (!storageBucketName) {
        throw createError({ statusCode: 500, statusMessage: 'Bucket is not configured on the server.' });
    }
    return storageBucketName;
}

export function getPublicUrl(filename) {
    const { public: pub } = useRuntimeConfig();
    if (!pub.storagePublicUrl) {
        throw createError({ statusCode: 500, statusMessage: 'Storage public URL is not configured on the server.' });
    }
    return `${pub.storagePublicUrl}/${filename}`;
}
