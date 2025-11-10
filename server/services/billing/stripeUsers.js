import { eq, sql } from 'drizzle-orm';
import { user as users } from '~~/server/database/schema';
import { getDatabase } from '~~/server/database/init';

const normEmail = (e) => (e ?? '').trim().toLowerCase();

export async function findUserByEmail(email) {
    const db = await getDatabase();
    const found = await db
        .select()
        .from(users)
        .where(eq(users.email, normEmail(email)))
        .limit(1);
    return found[0] ?? null;
}

export async function createStripeGuestUser({ email, stripeCustomerId }) {
    const db = await getDatabase();
    const em = normEmail(email);

    // Insert or ignore on duplicate email
    const [row] = await db
        .insert(users)
        .values({ id: crypto.randomUUID(), email: em, stripeCustomerId })
        .onConflictDoNothing({ target: users.email })
        .returning();

    if (row) return row;
    return await findUserByEmail(em);
}

export async function updateUserById(userId, updates) {
    const db = await getDatabase();
    const [row] = await db
        .update(users)
        .set({ ...updates, updatedAt: sql`now()` })
        .where(eq(users.id, userId))
        .returning();
    return row ?? null;
}

export async function updateUserByStripeCustomerId(stripeCustomerId, updates) {
    if (!stripeCustomerId) return null;
    const db = await getDatabase();
    const [row] = await db
        .update(users)
        .set({ ...updates, updatedAt: sql`now()` })
        .where(eq(users.stripeCustomerId, stripeCustomerId))
        .returning();
    return row ?? null;
}
