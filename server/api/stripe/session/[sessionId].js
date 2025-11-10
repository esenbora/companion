import { createError, defineEventHandler } from 'h3';
import Stripe from 'stripe';
import { apiSuccess } from '~~/server/utils/apiResponse';

export default defineEventHandler(async (event) => {
    const { stripeSecretKey: secret } = useRuntimeConfig();
    const sessionId = event.context.params.sessionId;

    if (!secret) {
        throw createError({ statusCode: 500, statusMessage: 'Stripe secret key not configured.' });
    }

    const stripe = new Stripe(secret);

    try {
        const session = await stripe.checkout.sessions.retrieve(sessionId);
        const email = session.customer_details?.email || session.customer_email || session.metadata?.email;
        if (!email) {
            throw createError({ statusCode: 400, statusMessage: 'Email not found in session.' });
        }
        return apiSuccess({ email });
    } catch (err) {
        throw createError({ statusCode: 400, statusMessage: `Stripe Error: ${err.message}` });
    }
});
