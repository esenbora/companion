import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from '~~/server/database/schema';

let db = null;

function getDatabaseUrl() {
    const { nitroPreset, databaseUrl } = useRuntimeConfig();

    if (nitroPreset == 'cloudflare_module') {
        const hyperdrive = process.env.HYPERDRIVE || globalThis.__env__?.HYPERDRIVE || globalThis.HYPERDRIVE;
        return hyperdrive?.connectionString || databaseUrl;
    }

    return databaseUrl || null;
}

function createDatabase() {
    const databaseUrl = getDatabaseUrl();
    if (!databaseUrl) return null;

    const client = new Pool({
        connectionString: getDatabaseUrl(),
        max: 90,
        idleTimeoutMillis: 30000,
    });
    db = drizzle(client, { schema });
    return db;
}

export function getDatabase() {
    const { nitroPreset } = useRuntimeConfig();

    // In Workers, we recreate a Pool each time because isolates don’t persist reliably
    if (nitroPreset == 'cloudflare_module') {
        return createDatabase();
    }

    if (!db) db = createDatabase();
    return db;
}
