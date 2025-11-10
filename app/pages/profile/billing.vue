<template>
    <section>
        <div class="card bg-base-100 mx-auto my-20 max-w-lg p-6">
            <h1 class="mb-6 text-center text-2xl font-bold">{{ t('pages.profile.billingtitle') }}</h1>
            <div v-if="profileData && profileData.subscriptionStatus">
                <div class="mb-2">
                    <p>
                        <strong>{{ t('pages.profile.billingstatus') }}:</strong> {{ t(`subscriptionStatus.${profileData.subscriptionStatus}`) }}
                    </p>
                    <p v-if="profileData.plan">
                        <strong>{{ t('pages.profile.billingplan') }}:</strong> {{ profileData.plan }}
                    </p>
                    <p v-if="profileData.subscriptionEndsAt">
                        <strong>{{ t('pages.profile.billingendsAt') }}:</strong>
                        {{ profileData.subscriptionEndsAt ? d(profileData.subscriptionEndsAt, 'short') : '-' }}
                    </p>
                    <p v-if="profileData.subscriptionStatus === enums.subscriptionStatus.pastDue" class="text-warning">
                        {{ t('pages.profile.billingpastDueDescription') }}
                    </p>
                    <p v-if="profileData.subscriptionStatus === enums.subscriptionStatus.canceled" class="text-warning">
                        {{ t('pages.profile.billingcanceledDescription') }}
                    </p>
                </div>
                <ButtonWithProcess
                    class="mt-2"
                    :isProcessing="loading"
                    :buttonName="t('pages.profile.billingupdate')"
                    @clicked="toPricingSection()" />
                <ButtonWithProcess
                    v-if="profileData.subscriptionStatus !== enums.subscriptionStatus.canceled"
                    class="btn-error! mt-2"
                    :isProcessing="loading"
                    :buttonName="t('pages.profile.billingcancel')"
                    @clicked="showCancelSubscriptionModal = true" />
            </div>

            <div v-else>
                <ButtonWithProcess :isProcessing="loading" :buttonName="t('pages.profile.billingsubscribe')" @clicked="toPricingSection()" />
            </div>
        </div>
        <Modal
            v-model:showModal="showCancelSubscriptionModal"
            :title="t('pages.profile.billing.cancelSubscriptionModal.title')"
            :description="t('pages.profile.billing.cancelSubscriptionModal.description')"
            :confirmText="t('pages.profile.billing.cancelSubscriptionModal.confirmText')"
            :closeText="t('pages.profile.billing.cancelSubscriptionModal.cancelText')"
            @confirm="cancelSubscription" />
    </section>
</template>
<script setup>
import { enums } from '#shared/enums';

definePageMeta({
    requireAuth: true,
});

const { cancelStripeSubscription } = useApi();
const { showToast } = useToast();
const { $trackEvent, $language } = useNuxtApp();
const { d, t } = $language;
const { loggedIn, user } = useAuth();

if (!loggedIn.value || !user.value?.subscriptionId) {
    navigateTo('/');
}

const loading = ref(false);
const showCancelSubscriptionModal = ref(false);
const profileData = ref(null);

const fetchProfile = async () => {
    loading.value = true;
    try {
        profileData.value = user.value;
    } catch {
        showToast(t('error.somethingWrong'), enums.toastAlertType.error);
    } finally {
        loading.value = false;
    }
};

const toPricingSection = () => {
    $trackEvent('profile_billing', { buttonName: 'pricing_section' });
    navigateTo('/#pricing');
};

const cancelSubscription = async () => {
    showCancelSubscriptionModal.value = false;

    if (!profileData.value?.subscriptionId) return;

    loading.value = true;
    $trackEvent('profile_billing', { buttonName: 'cancel_subscription' });
    try {
        const response = await cancelStripeSubscription(profileData.value.subscriptionId);
        await fetchProfile();
        if (response.success) {
            showToast(t('pages.profile.billingcanceledDescription'), enums.toastAlertType.success);
        } else {
            showToast(t('error.somethingWrong'), enums.toastAlertType.error);
        }
    } catch {
        showToast(t('error.somethingWrong'), enums.toastAlertType.error);
    } finally {
        loading.value = false;
    }
};

onMounted(() => {
    fetchProfile();
});
</script>
