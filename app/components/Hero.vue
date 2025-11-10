<template>
    <section class="hero px-8 py-8 lg:py-10">
        <div
            class="hero-content flex-col items-center! justify-center gap-16 text-center"
            :class="{ 'lg:flex-row lg:items-start lg:text-left': heroImage }">
            <div :class="['flex flex-col gap-3 md:gap-8', heroImage ? 'items-center lg:items-start' : 'max-w-6xl items-center']">
                <Eyebrow text="For developers" />

                <h1 class="mt-2 text-4xl font-bold lg:text-5xl">
                    {{ t('common.siteTagline') }}
                </h1>
                <p
                    class="text-base-content/70 font-title py-4 text-sm font-light [text-wrap:balance] md:text-lg"
                    :class="{ 'max-w-5xl': !heroImage }">
                    {{ t('common.siteDescription') }}
                </p>
                <div class="flex flex-col justify-center gap-4 sm:flex-row">
                    <ButtonCheckout @click="trackClick('hero_primary_click')" />
                    <NuxtLink to="/#how-it-works" class="btn btn-outline btn-lg" @click="trackClick('hero_secondary_click')">
                        {{ t('common.learnMore') }}
                    </NuxtLink>
                </div>
                <TestimonialAvatars :heroImage="heroImage" />
            </div>
            <Image v-show="heroImage" :src="heroImage" width="1080" class="w-full max-w-sm shadow-2xl" alt="Hero Image" />
        </div>
    </section>
</template>
<script setup>
const { t } = useNuxtApp().$language;

const heroImage = ref('');
const emits = defineEmits(['onTrackEvent']);

const trackClick = (destination) => {
    emits('onTrackEvent', destination);
};
</script>
