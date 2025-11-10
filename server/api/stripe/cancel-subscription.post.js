import { createError, defineEventHandler, readBody } from 'h3';
import Stripe from 'stripe';
import { requireAuth } from '~~/server/auth';
import { apiSuccess } from '~~/server/utils/apiResponse';

export default defineEventHandler(async (event) => {
    const { stripeSecretKey } = useRuntimeConfig();

    if (!stripeSecretKey) {
        throw createError({ statusCode: 500, statusMessage: 'Key is not configured on the server.' });
    }

    const stripe = new Stripe(stripeSecretKey);
    const { subscriptionId } = await readBody(event);

    if (!subscriptionId) {
        throw createError({ statusCode: 400, statusMessage: 'Missing subscriptionId' });
    }

    const user = await requireAuth(event);
    if (user?.subscriptionId !== subscriptionId) {
        throw createError({ statusCode: 403, statusMessage: 'Forbidden' });
    }

    try {
        await stripe.subscriptions.update(subscriptionId, {
            cancel_at_period_end: true,
        });
        return apiSuccess({ message: 'Subscription cancellation requested. Your access will remain until the end of the period.' });
    } catch (err) {
        throw createError({ statusCode: 500, statusMessage: 'Stripe error', data: err.message });
    }
});
