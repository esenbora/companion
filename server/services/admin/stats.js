import { enums } from '#shared/enums';
import { count, eq, gte } from 'drizzle-orm';
import { user } from '~~/server/database/schema';
import { getDatabase } from '~~/server/database/init';
import { apiSuccess } from '~~/server/utils/apiResponse';

async function countWhere(db, where) {
    const result = await db
        .select({ count: count() })
        .from(user)
        .where(where ? where : undefined);
    return result[0].count ?? 0;
}

export async function getUserStats() {
    const db = await getDatabase();
    if (!db) {
        return apiSuccess({ totalUsers: 0, admins: 0, members: 0, signUps7d: 0 });
    }

    const since = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

    const [totalUsers, admins, members, signUps7d] = await Promise.all([
        countWhere(db),
        countWhere(db, eq(user.role, enums.userRole.admin)),
        countWhere(db, eq(user.role, enums.userRole.user)),
        countWhere(db, gte(user.createdAt, since)),
    ]);

    return apiSuccess({ totalUsers, admins, members, signUps7d });
}

export async function getTotalUsers() {
    const db = await getDatabase();
    if (!db) {
        return apiSuccess({ totalUsers: 0 });
    }

    const totalUsers = await countWhere(db);
    return apiSuccess({ totalUsers });
}
