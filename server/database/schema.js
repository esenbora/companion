import { boolean, index, pgTable, text, timestamp, uniqueIndex } from 'drizzle-orm/pg-core';

export const user = pgTable(
    'user',
    {
        id: text('id').primaryKey(),
        name: text('name'),
        email: text('email').notNull(),
        emailVerified: boolean('email_verified').notNull().default(false),
        image: text('image'),
        role: text('role').notNull().default('user'),
        banned: boolean('banned').notNull().default(false),
        banReason: text('ban_reason'),
        banExpires: timestamp('ban_expires', { mode: 'date', withTimezone: true }),
        stripeCustomerId: text('stripe_customer_id'),
        subscriptionId: text('subscription_id'),
        plan: text('plan'),
        subscriptionStatus: text('subscription_status'),
        subscriptionEndsAt: timestamp('subscription_ends_at', { mode: 'date', withTimezone: true }),
        createdAt: timestamp('created_at', { mode: 'date', withTimezone: true }).notNull().defaultNow(),
        updatedAt: timestamp('updated_at', { mode: 'date', withTimezone: true }).notNull().defaultNow(),
    },
    (t) => ({
        emailUq: uniqueIndex('user_email_uq').on(t.email),
        stripeCustomerIdIdx: index('user_stripe_customer_id_idx').on(t.stripeCustomerId),
    })
);

export const session = pgTable(
    'session',
    {
        id: text('id').primaryKey(),
        userId: text('user_id')
            .notNull()
            .references(() => user.id, { onDelete: 'cascade' }),
        token: text('token').notNull(),
        expiresAt: timestamp('expires_at', { mode: 'date', withTimezone: true }).notNull(),
        ipAddress: text('ip_address'),
        userAgent: text('user_agent'),
        createdAt: timestamp('created_at', { mode: 'date', withTimezone: true }).notNull().defaultNow(),
        updatedAt: timestamp('updated_at', { mode: 'date', withTimezone: true }).notNull().defaultNow(),
    },
    (t) => ({
        tokenUq: uniqueIndex('token_uq').on(t.token),
        userIdx: index('session_user_id_idx').on(t.userId),
        expiresIdx: index('session_expires_idx').on(t.expiresAt),
    })
);

export const account = pgTable(
    'account',
    {
        id: text('id').primaryKey(),
        userId: text('user_id')
            .notNull()
            .references(() => user.id, { onDelete: 'cascade' }),
        accountId: text('account_id').notNull(),
        providerId: text('provider_id').notNull(),
        accessToken: text('access_token'),
        refreshToken: text('refresh_token'),
        accessTokenExpiresAt: timestamp('access_token_expires_at', { mode: 'date', withTimezone: true }),
        refreshTokenExpiresAt: timestamp('refresh_token_expires_at', { mode: 'date', withTimezone: true }),
        scope: text('scope'),
        idToken: text('id_token'),
        password: text('password'),
        createdAt: timestamp('created_at', { mode: 'date', withTimezone: true }).notNull().defaultNow(),
        updatedAt: timestamp('updated_at', { mode: 'date', withTimezone: true }).notNull().defaultNow(),
    },
    (t) => ({
        providerAccountUq: uniqueIndex('account_providerId_accountId_uq').on(t.providerId, t.accountId),
        userIdx: index('account_user_id_idx').on(t.userId),
    })
);

export const verification = pgTable(
    'verification',
    {
        id: text('id').primaryKey(),
        identifier: text('identifier').notNull(),
        value: text('value').notNull(),
        expiresAt: timestamp('expires_at', { mode: 'date', withTimezone: true }).notNull(),
        createdAt: timestamp('created_at', { mode: 'date', withTimezone: true }).notNull().defaultNow(),
        updatedAt: timestamp('updated_at', { mode: 'date', withTimezone: true }).notNull().defaultNow(),
    },
    (t) => ({
        identifierUq: uniqueIndex('verification_identifier_uq').on(t.identifier),
        valueIdx: index('verification_value_idx').on(t.value),
        expiresIdx: index('verification_expires_idx').on(t.expiresAt),
    })
);

export const waitlist = pgTable(
    'waitlist',
    {
        id: text('id').primaryKey(),
        email: text('email').notNull(),
        notified: boolean('notified').notNull().default(false),
        createdAt: timestamp('created_at', { mode: 'date', withTimezone: true }).notNull().defaultNow(),
        updatedAt: timestamp('updated_at', { mode: 'date', withTimezone: true }).notNull().defaultNow(),
    },
    (t) => ({
        emailIdx: index('waitlist_email_idx').on(t.email),
    })
);
