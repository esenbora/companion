import { enums } from '#shared/enums';
import { createError, defineEventHandler, getHeader, readRawBody } from 'h3';
import Stripe from 'stripe';
import { createStripeGuestUser, findUserByEmail, updateUserById, updateUserByStripeCustomerId } from '~~/server/services/billing/stripeUsers';

export default defineEventHandler(async (event) => {
    const { stripeSecretKey: secret, stripeWebhookSecret: webhookSecret } = useRuntimeConfig();

    if (!secret || !webhookSecret) {
        throw createError({ statusCode: 500, statusMessage: 'Stripe keys not configured.' });
    }

    const stripe = new Stripe(secret);

    const sig = getHeader(event, 'stripe-signature');
    if (!sig) throw createError({ statusCode: 400, statusMessage: 'Missing Stripe signature.' });

    const rawBody = await readRawBody(event);
    if (!rawBody) throw createError({ statusCode: 400, statusMessage: 'Missing request body.' });

    let stripeEvent;
    try {
        stripeEvent = await stripe.webhooks.constructEventAsync(rawBody, sig, webhookSecret);
    } catch (err) {
        throw createError({ statusCode: 400, statusMessage: `Webhook Error: ${err.message}` });
    }

    const obj = stripeEvent.data.object;

    switch (stripeEvent.type) {
        case 'checkout.session.completed': {
            const stripeCustomerId = obj.customer || null;
            const userId = obj.metadata?.userId || null;
            // const locale = obj.metadata?.locale || appConfig.i18n.defaultLocale;
            const email = (obj.customer_details?.email || obj.customer_email || '').trim().toLowerCase();
            const isSubscription = Boolean(obj.subscription || null);

            if (isSubscription) {
                const subscriptions = await stripe.subscriptions.list({
                    customer: stripeCustomerId,
                    limit: 1, // Assumes no concurrent subs; sort by 'created' desc if needed
                    status: 'active', // Or 'all' to catch trials
                });

                const subscriptionId = subscriptions.data[0].id;

                // ---- SUBSCRIPTION PURCHASE ----
                if (userId && stripeCustomerId) {
                    await updateUserById(userId, {
                        stripeCustomerId,
                        subscriptionId,
                        subscriptionStatus: enums.subscriptionStatus.active,
                    });
                } else if (stripeCustomerId) {
                    await updateUserByStripeCustomerId(stripeCustomerId, {
                        subscriptionId,
                        subscriptionStatus: enums.subscriptionStatus.active,
                    });
                } else if (email) {
                    // fallback: attach via email if no customer (rare)
                    const existing = await findUserByEmail(email);
                    if (existing) {
                        await updateUserById(existing.id, {
                            subscriptionId,
                            subscriptionStatus: enums.subscriptionStatus.active,
                        });
                    }
                }
            } else {
                // one-time purchase (no subscription)
                if (userId && stripeCustomerId) {
                    await updateUserById(userId, { stripeCustomerId });
                } else if (email) {
                    // Guest (or unlinked purchase)
                    let u = await findUserByEmail(email);
                    if (u) {
                        // Existing user, link Stripe customer if not already linked
                        if (stripeCustomerId) await updateUserById(u.id, { stripeCustomerId });
                    } else if (stripeCustomerId) {
                        // GUEST: create a placeholder user
                        u = await createStripeGuestUser({ email, stripeCustomerId });
                    }
                }
            }
            break;
        }

        case 'customer.subscription.created':
        case 'customer.subscription.updated': {
            const stripeCustomerId = obj.customer;
            const plan = obj.items?.data?.[0]?.price?.nickname || obj.items?.data?.[0]?.price?.id || null;
            const periodEnd = obj.current_period_end ? new Date(obj.current_period_end * 1000) : null;

            await updateUserByStripeCustomerId(stripeCustomerId, {
                subscriptionId: obj.id,
                plan,
                subscriptionStatus: obj.status,
                subscriptionEndsAt: periodEnd,
            });
            break;
        }

        case 'customer.subscription.deleted': {
            const stripeCustomerId = obj.customer;
            const periodEnd = obj.current_period_end ? new Date(obj.current_period_end * 1000) : null;
            await updateUserByStripeCustomerId(stripeCustomerId, {
                subscriptionStatus: enums.subscriptionStatus.canceled,
                subscriptionEndsAt: periodEnd,
            });
            break;
        }

        case 'invoice.payment_succeeded': {
            const stripeCustomerId = obj.customer;
            const periodEndSec = obj.lines?.data?.[0]?.period?.end;
            const periodEnd = periodEndSec ? new Date(periodEndSec * 1000) : null;
            await updateUserByStripeCustomerId(stripeCustomerId, {
                subscriptionStatus: enums.subscriptionStatus.active,
                subscriptionEndsAt: periodEnd,
            });
            break;
        }

        case 'invoice.payment_failed': {
            const stripeCustomerId = obj.customer;
            await updateUserByStripeCustomerId(stripeCustomerId, {
                subscriptionStatus: enums.subscriptionStatus.pastDue,
            });
            break;
        }

        default:
            // Optional: log unhandled events for visibility
            console.log('Unhandled Stripe event:', stripeEvent.type);
            break;
    }

    return { received: true };
});
