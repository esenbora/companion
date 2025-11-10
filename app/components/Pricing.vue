<template>
    <section id="pricing" class="bg-base-300 py-8 lg:py-20">
        <div class="container mx-auto px-4">
            <div class="mb-16 text-center">
                <h2 class="text-base-content mb-4 text-3xl font-bold md:text-4xl">{{ t('components.pricing.title') }}</h2>
                <p class="text-base-content/70 text-lg">{{ t('components.pricing.description') }}</p>
            </div>

            <div
                class="mx-auto"
                :class="{
                    'max-w-2xl': appConfig.pricing.plans.length === 1,
                    'max-w-4xl': appConfig.pricing.plans.length === 2,
                    'max-w-6xl': appConfig.pricing.plans.length > 2,
                }">
                <div v-if="hasSubscriptions" class="mb-5 flex justify-center">
                    <Tabs v-model:tabId="selectedPricingTabId" name="Pricing_Tabs" :tabs="tabList" />
                </div>
                <div
                    class="grid gap-6"
                    :class="{
                        'grid-cols-1': appConfig.pricing.plans.length === 1,
                        'grid-cols-1 md:grid-cols-2': appConfig.pricing.plans.length === 2,
                        'grid-cols-1 md:grid-cols-3': appConfig.pricing.plans.length > 2,
                    }">
                    <div
                        v-for="pricingItem in appConfig.pricing.plans"
                        :key="pricingItem.tierKey"
                        class="card bg-base-100 h-full shadow-lg"
                        :class="{ 'border-primary border-2': pricingItem.badge }">
                        <div v-if="pricingItem.badge" class="absolute top-0 left-1/2 z-1 -translate-x-1/2 -translate-y-1/2">
                            <span class="badge text-md text-primary-content bg-primary border-0 font-semibold">
                                {{ t(`components.pricing.${pricingItem.badge}`) }}
                            </span>
                        </div>
                        <div class="card-body">
                            <div class="mb-8 text-center">
                                <h3 class="mb-2 text-3xl font-bold">
                                    {{ t(`components.pricing.${pricingItem.tierKey}`) }}
                                </h3>
                                <p class="text-base-content/70 mb-8 text-lg">
                                    {{ t(`components.pricing.tierDescription.${pricingItem.tierKey}`) }}
                                </p>

                                <!-- One-time payment only -->
                                <div v-if="pricingItem.price && pricingItem.price.oneTime" class="mb-4 flex items-center justify-center gap-2">
                                    <span v-if="pricingItem.price.oneTime.originalPrice" class="text-2xl line-through">
                                        {{ n(pricingItem.price.oneTime.originalPrice, 'moneyNoCents') }}
                                    </span>
                                    <span class="text-6xl font-bold"> {{ n(pricingItem.price.oneTime.price, 'moneyNoCents') }} </span>
                                </div>

                                <!-- Subscription: show tabs for monthly/yearly -->
                                <div
                                    v-if="selectedPricingTabId == enums.paymentInterval.monthly && pricingItem.price && pricingItem.price.monthly"
                                    class="mb-4 flex items-center justify-center gap-2">
                                    <span v-if="pricingItem.price.monthly.originalPrice" class="text-2xl line-through">
                                        {{ n(pricingItem.price.monthly.originalPrice, 'moneyNoCents') }}
                                    </span>
                                    <span class="text-6xl font-bold"> {{ n(pricingItem.price.monthly.price, 'moneyNoCents') }} </span>
                                    <span class="text-xl font-bold">
                                        {{ t(`components.pricing.perMonth`) }}
                                    </span>
                                </div>
                                <div v-if="selectedPricingTabId == enums.paymentInterval.yearly && pricingItem.price && pricingItem.price.yearly">
                                    <div class="mb-4 flex items-center justify-center gap-2">
                                        <span v-if="pricingItem.price.yearly.originalPrice" class="text-2xl line-through">
                                            {{ n(Math.round(pricingItem.price.yearly.originalPrice / 12), 'moneyNoCents') }}
                                        </span>
                                        <span class="text-6xl font-bold">
                                            {{ n(Math.round(pricingItem.price.yearly.price / 12), 'moneyNoCents') }}
                                        </span>
                                        <span class="text-xl font-bold">
                                            {{ t(`components.pricing.perMonth`) }}
                                        </span>
                                    </div>
                                    <div class="mb-4 flex flex-col items-center justify-center gap-2">
                                        <span class="text-base">
                                            {{
                                                t(`components.pricing.billedAs`, {
                                                    yearlyTotalPrice: n(pricingItem.price.yearly.price, 'moneyNoCents'),
                                                })
                                            }}
                                        </span>
                                        <span
                                            v-show="Math.round(pricingItem.price.monthly.price * 12) - pricingItem.price.yearly.price > 0"
                                            class="text-primary font-bold">
                                            {{
                                                t(`components.pricing.saved`, {
                                                    totalSaved: n(
                                                        Math.round(pricingItem.price.monthly.price * 12) - pricingItem.price.yearly.price,
                                                        'moneyNoCents'
                                                    ),
                                                })
                                            }}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div class="mb-8 h-full space-y-4">
                                <div v-for="feature in pricingItem.features" :key="feature" class="flex items-start gap-3">
                                    <IconDisplay name="check" class="text-success mt-0.5 text-xl" />
                                    <span class="text-base-content font-semibold">{{ t(`components.pricing.features.${feature}`) }}</span>
                                </div>
                            </div>

                            <div class="card-actions">
                                <ButtonCheckout
                                    v-if="pricingItem.price?.oneTime"
                                    :priceId="pricingItem.price.oneTime.priceId"
                                    :mode="pricingItem.price.oneTime.mode"
                                    :promoCodeId="pricingItem.price.oneTime.promoCodeId"
                                    class="w-full"
                                    @click="trackClick('pricing_click')" />
                                <ButtonCheckout
                                    v-if="selectedPricingTabId == enums.paymentInterval.monthly && pricingItem.price?.monthly"
                                    :priceId="pricingItem.price.monthly.priceId"
                                    :mode="pricingItem.price.monthly.mode"
                                    :promoCodeId="pricingItem.price.monthly.promoCodeId"
                                    class="w-full"
                                    @click="trackClick('pricing_click')" />
                                <ButtonCheckout
                                    v-if="selectedPricingTabId == enums.paymentInterval.yearly && pricingItem.price?.yearly"
                                    :priceId="pricingItem.price.yearly.priceId"
                                    :mode="pricingItem.price.yearly.mode"
                                    :promoCodeId="pricingItem.price.yearly.promoCodeId"
                                    class="w-full"
                                    @click="trackClick('pricing_click')" />
                            </div>
                            <p class="text-base-content/80 relative flex items-center justify-center gap-2 text-center text-sm font-medium">
                                {{ t(`components.pricing.${pricingItem.note}`) }}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
import { appConfig } from '#shared/config';
import { enums } from '#shared/enums';

const emits = defineEmits(['onTrackEvent']);

const { n, t } = useNuxtApp().$language;
const selectedPricingTabId = ref('monthly');
const tabList = ref([
    { id: enums.paymentInterval.monthly, label: 'components.pricing.monthly' },
    { id: enums.paymentInterval.yearly, label: 'components.pricing.yearly' },
]);

const trackClick = (destination) => {
    emits('onTrackEvent', destination);
};

const hasSubscriptions = computed(() => appConfig.pricing.plans.some((item) => item.price.monthly || item.price.yearly));
</script>
