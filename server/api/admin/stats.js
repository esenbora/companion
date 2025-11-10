import { requireAuth } from '~~/server/auth';
import { getUserStats } from '~~/server/services/admin/stats';

export default defineEventHandler(async (event) => {
    const user = await requireAuth(event);

    if (user.role !== 'admin') {
        throw createError({ statusCode: 403, statusMessage: 'Forbidden' });
    }

    return await getUserStats();
});
