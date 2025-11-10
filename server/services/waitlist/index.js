import { eq } from 'drizzle-orm';
import { waitlist } from '~~/server/database/schema';
import { getDatabase } from '~~/server/database/init';
import { apiError, apiSuccess } from '~~/server/utils/apiResponse';

export async function joinWaitlist(email) {
    const db = await getDatabase();

    const existing = await db.select().from(waitlist).where(eq(waitlist.email, email.toLowerCase()));
    if (existing.length > 0) {
        return apiError('Email exist in waitlist.');
    }

    await db
        .insert(waitlist)
        .values({
            id: crypto.randomUUID(),
            email: email.toLowerCase(),
        })
        .onConflictDoNothing({ target: waitlist.email })
        .returning();

    return apiSuccess();
}

export async function getUnnotifiedEmails() {
    const db = await getDatabase();

    const pending = await db.select().from(waitlist).where(eq(waitlist.notified, false));

    return apiSuccess(pending);
}

export async function markAsNotified(email) {
    const db = await getDatabase();
    await db.update(waitlist).set({ notified: true }).where(eq(waitlist.email, email.toLowerCase()));
}
