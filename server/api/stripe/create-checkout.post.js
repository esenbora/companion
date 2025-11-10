import { createError, defineEventHandler, readBody } from 'h3';
import Stripe from 'stripe';
import { getUserSession } from '~~/server/auth';
import { apiSuccess } from '~~/server/utils/apiResponse';

export default defineEventHandler(async (event) => {
    const { stripeSecretKey, public: pub } = useRuntimeConfig();

    if (!stripeSecretKey) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Key is not configured on the server.',
        });
    }

    const stripe = new Stripe(stripeSecretKey);
    const sessionUser = await getUserSession(event);
    const user = sessionUser?.user || null;

    const { priceId, mode = 'payment', successUrlPath, failedUrlPath, promoCodeId, affiliateMetadata, locale } = await readBody(event);

    if (!priceId) {
        throw createError({ statusCode: 400, statusMessage: 'Missing priceId parameter' });
    }

    const successUrl = `${pub.baseUrl}${successUrlPath || ''}`;
    const cancelUrl = `${pub.baseUrl}${failedUrlPath || ''}`;

    const params = {
        mode,
        line_items: [{ price: priceId, quantity: 1 }],
        success_url: `${successUrl}?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: cancelUrl,
        customer_creation: 'always',
        metadata: {
            locale,
            ...(user ? { userId: user.id } : {}),
            ...(affiliateMetadata || {}),
        },
    };

    if (user?.stripeCustomerId) {
        params.customer = user.stripeCustomerId;
    }

    if (promoCodeId) {
        // tie to specific coupon promotion code
        params.discounts = [{ promotion_code: promoCodeId }];
    } else {
        // allow user to enter a promo code at checkout
        params.allow_promotion_codes = true;
    }

    try {
        const session = await stripe.checkout.sessions.create(params);
        return apiSuccess({ url: session.url });
    } catch (err) {
        throw createError({ statusCode: 500, statusMessage: 'Stripe error', data: err.message });
    }
});
