<template>
    <ButtonWithProcess
        class="btn-lg"
        :isProcessing="loading"
        :buttonName="t('components.buttonCheckout.getStarted', { appName: appConfig.appName })"
        @clicked="createCheckout" />
</template>
<script setup>
import { appConfig } from '#shared/config';
import { enums } from '#shared/enums';

const props = defineProps({
    priceId: { type: String, default: '' },
    mode: { type: String, default: '' },
    promoCodeId: { type: String, default: '' },
});

const { showToast } = useToast();
const { $affiliate, $trackEvent, $language } = useNuxtApp();
const { createStripeCheckout } = useApi();
const { currentLocale, t } = $language;

const loading = ref(false);

const getDefaultPrice = () => {
    // Flatten all valid prices from all plans
    const allPrices = appConfig.pricing.plans.flatMap((plan) => {
        const { price } = plan;
        return [
            price?.oneTime && { ...price.oneTime, mode: 'payment', period: 'oneTime' },
            price?.monthly && { ...price.monthly, mode: 'subscription', period: 'monthly' },
            price?.yearly && { ...price.yearly, mode: 'subscription', period: 'yearly' },
        ].filter(Boolean);
    });

    // Filter valid Stripe prices
    const validPrices = allPrices.filter((p) => p && p.priceId && typeof p.price === 'number');

    // Find the max price value
    const maxPrice = Math.max(...validPrices.map((p) => p.price));

    // Find all with the max price
    const maxPrices = validPrices.filter((p) => p.price === maxPrice);

    // If more than one, prefer subscription/monthly
    let preferred = maxPrices.find((p) => p.mode === 'subscription' && p.period === 'monthly');
    if (!preferred) preferred = maxPrices[0];

    return preferred || {};
};

const createCheckout = async () => {
    if (loading.value) return;
    loading.value = true;
    try {
        $trackEvent('checkout');
        let priceId = props.priceId;
        let mode = props.mode;
        let promoCodeId = props.promoCodeId;

        if (!priceId) {
            const price = getDefaultPrice();
            priceId = price.priceId;
            mode = price.mode;
            promoCodeId = price.promoCodeId || '';
        }
        if (!priceId) {
            showToast(t('error.noPlanSelected'), enums.toastAlertType.error);
            return;
        }

        const reqBody = {
            priceId,
            mode,
            promoCodeId,
            successUrlPath: appConfig.pricing.successUrlPath,
            failedUrlPath: appConfig.pricing.failedUrlPath,
            ...(appConfig.affiliate.enable ? { affiliateMetadata: $affiliate.getMetadata() } : {}),
            locale: currentLocale.value,
        };

        const response = await createStripeCheckout(reqBody);
        if (response.success && response?.data?.url) {
            window.location.href = response?.data?.url;
        } else {
            showToast(t('error.somethingWrong'), enums.toastAlertType.error);
        }
    } catch {
        showToast(t('error.somethingWrong'), enums.toastAlertType.error);
    } finally {
        loading.value = false;
    }
};
</script>
