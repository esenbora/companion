import { appConfig } from '#shared/config';
import { enums } from '#shared/enums';
import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { admin, captcha, magicLink } from 'better-auth/plugins';
import { createError } from 'h3';
import { getDatabase } from '~~/server/database/init';
import * as schema from '~~/server/database/schema';
import { sendEmail } from '~~/server/services/email/send';
import { localeFromApiUrl } from '~~/server/utils/i18n';

const runtimeConfig = useRuntimeConfig();
export const initAuth = () =>
    betterAuth({
        appName: appConfig.appName,
        secret: runtimeConfig.betterAuthSecret,
        baseURL: runtimeConfig.public.baseUrl,
        trustedOrigins: ['http://localhost:3000', runtimeConfig.public.baseUrl],
        database: drizzleAdapter(getDatabase(), {
            provider: 'pg',
            schema: {
                user: schema.user,
                account: schema.account,
                session: schema.session,
                verification: schema.verification,
            },
        }),
        emailAndPassword: {
            enabled: appConfig.auth.enableEmailPassword,
            requireEmailVerification: appConfig.auth.enableEmailVerification,
            minPasswordLength: appConfig.auth.password.minLength,
            maxPasswordLength: appConfig.auth.password.maxLength,
            autoSignIn: !appConfig.auth.enableEmailVerification,
            sendResetPassword: async (ctx) => {
                const { user, url } = ctx;
                const locale = localeFromApiUrl(url);

                await sendEmail({
                    to: user.email,
                    template: 'forgotPassword',
                    params: {
                        name: user.name,
                        resetUrl: url,
                    },
                    locale,
                });
            },
            resetPasswordTokenExpiresIn: appConfig.auth.tokenExpiresInSeconds,
        },
        emailVerification: {
            sendVerificationEmail: async (ctx) => {
                const { user, url } = ctx;
                const locale = localeFromApiUrl(url);

                await sendEmail({
                    to: user.email,
                    template: 'verifyEmail',
                    params: {
                        name: user.name,
                        verifyUrl: url,
                    },
                    locale,
                });
            },
            sendOnSignUp: appConfig.auth.enableEmailVerification,
            autoSignInAfterVerification: true,
            expiresIn: appConfig.auth.tokenExpiresInSeconds,
        },
        ...(appConfig.auth.oauthProviders?.length > 0 && {
            socialProviders: Object.fromEntries(
                appConfig.auth.oauthProviders
                    .filter((provider) => runtimeConfig.oauthProviders[provider]?.clientId && runtimeConfig.oauthProviders[provider]?.clientSecret)
                    .map((provider) => [
                        provider,
                        {
                            ...(provider === 'google' ? { prompt: 'select_account' } : {}),
                            clientId: runtimeConfig.oauthProviders[provider].clientId,
                            clientSecret: runtimeConfig.oauthProviders[provider].clientSecret,
                        },
                    ])
            ),
        }),
        session: {
            expiresIn: appConfig.auth.sessionLifetimeSeconds,
            updateAge: appConfig.auth.sessionRefreshIntervalSeconds,
            cookieCache: {
                enabled: true,
                maxAge: appConfig.auth.sessionLifetimeSeconds,
            },
        },
        account: {
            modelName: 'account',
        },
        accountLinking: {
            enabled: true,
            trustedProviders: appConfig.auth.oauthProviders?.filter((p) => !!runtimeConfig.oauthProviders[p]) ?? [],
            allowDifferentEmails: false,
        },
        advanced: {
            useSecureCookies: process.env.NODE_ENV === 'production',
            crossSubDomainCookies: {
                enabled: false,
            },
            defaultCookieAttributes: {
                httpOnly: process.env.NODE_ENV === 'production',
                secure: process.env.NODE_ENV === 'production',
            },
            database: {
                useNumberId: false,
                generateId: () => crypto.randomUUID(),
            },
        },
        rateLimit: {
            enabled: process.env.NODE_ENV === 'production' && appConfig.rateLimit.enable,
            window: appConfig.rateLimit.windowSeconds,
            max: appConfig.rateLimit.maxRequests,
            storage: appConfig.rateLimit.storage,
        },
        databaseHooks: {
            user: {
                create: {
                    before: async (user, ctx) => {
                        const updates = { ...user };

                        // Quick role assignment
                        updates.role = updates.role || enums.userRole.user;

                        // OAuth users: consider pre-verifying email
                        if (ctx?.provider && ctx.provider !== 'credential') {
                            updates.emailVerified = true;

                            if (ctx.profile) {
                                updates.name = ctx.profile.name || ctx.profile.displayName;
                                updates.image = ctx.profile.picture || ctx.profile.avatar_url;
                            }
                        } else {
                            // Email/password
                            updates.emailVerified = updates.role === enums.userRole.admin || !appConfig.auth.enableEmailVerification;
                        }

                        return { data: updates };
                    },
                    // after: async (user, ctx) => {
                    //     // optional: welcome email for non-OAuth signups
                    //     return { data: user };
                    // },
                },
                // update: {
                //     before: async (u) => ({ data: { ...u, updatedAt: new Date() } }),
                // },
            },
        },
        plugins: [
            ...(appConfig.auth.enableMagicLinkSignIn
                ? [
                      magicLink({
                          sendMagicLink: async (ctx) => {
                              const { email, url } = ctx;
                              const locale = localeFromApiUrl(url);

                              await sendEmail({
                                  to: email,
                                  template: 'magicLink',
                                  params: {
                                      magicUrl: url,
                                  },
                                  locale,
                              });
                          },
                          disableSignUp: true,
                          expiresIn: appConfig.auth.tokenExpiresInSeconds,
                      }),
                  ]
                : []),
            ...(appConfig.captcha.enable
                ? [
                      captcha({
                          provider: 'cloudflare-turnstile',
                          secretKey: runtimeConfig.turnstile.secretKey,
                      }),
                  ]
                : []),
            admin(),
        ],
        onAPIError: {
            throw: true,
            onError: (error) => {
                throw createError({ statusCode: 400, statusMessage: error.message });
            },
        },
    });

let cachedAuthInstance;

export const useServerAuth = () => {
    const { nitroPreset } = useRuntimeConfig();

    if (nitroPreset == 'cloudflare_module') {
        // Workers: always create a new instance (isolates are short-lived)
        return initAuth();
    }

    if (!cachedAuthInstance) {
        cachedAuthInstance = initAuth();
    }
    return cachedAuthInstance;
};

export const getUserSession = async (event) => {
    const headers = event.headers;
    const serverAuth = useServerAuth();
    const session = await serverAuth.api.getSession({ headers });
    return session;
};

export const requireAuth = async (event) => {
    const session = await getUserSession(event);
    if (!session || !session.user) {
        throw createError({
            statusCode: 401,
            statusMessage: 'Unauthorized',
        });
    }
    return session.user;
};
