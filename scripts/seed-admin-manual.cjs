const { drizzle } = require('drizzle-orm/postgres-js');
const postgres = require('postgres');
const schema = require('../server/database/schema.js');
const { betterAuth } = require('better-auth');
const { admin } = require('better-auth/plugins');
const { drizzleAdapter } = require('better-auth/adapters/drizzle');
require('dotenv/config'); // Load environment variables

// configure here for new admin
const newAdmin = {
    email: 'your_admin@yourdomain.com',
    password: 'your-secure-password',
    name: 'Your Admin Name',
    role: 'admin',
    // data: { customField: "customValue" },
};

async function seedAdmin() {
    // Initialize database client
    const databaseUrl = process.env.DATABASE_URL || 'postgres://user:password@localhost:5432/dbname';
    const client = postgres(databaseUrl, { prepare: false });
    const db = drizzle(client, { schema });

    // Initialize Better Auth with drizzleAdapter
    const auth = betterAuth({
        secret: process.env.BETTER_AUTH_SECRET || 'your-secret-key-here',
        database: drizzleAdapter(db, {
            provider: 'pg',
            schema,
        }),
        emailAndPassword: {
            enabled: true,
            requireEmailVerification: false,
        },
        plugins: [admin()],
    });

    try {
        // Create admin user using auth.api.createUser
        const newUser = await auth.api.createUser({
            body: newAdmin,
        });

        console.log('Admin user created successfully');
        console.log('User:', newUser);
    } catch (err) {
        console.error('Error seeding admin user:', err);
        process.exit(1);
    } finally {
        // Close the database connection
        await client.end();
    }
}

seedAdmin();
