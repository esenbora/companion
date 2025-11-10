<template>
    <section class="mt-8 lg:mt-20">
        <div class="hero relative md:min-h-screen" :style="{ backgroundImage: `url(${backgroundImage})` }">
            <div class="hero-overlay" />
            <div class="text-neutral-content relative container mx-auto px-4 py-10 text-center">
                <div class="mx-auto max-w-4xl">
                    <h2 class="mb-6 text-3xl font-bold drop-shadow-2xl md:text-5xl">{{ t('components.cta.title') }}</h2>

                    <p class="mx-auto mb-8 max-w-3xl text-lg drop-shadow-lg">
                        {{ t('components.cta.description') }}
                    </p>

                    <div class="flex flex-col items-center justify-center gap-6 sm:flex-row">
                        <ButtonCheckout @click="trackClick('cta_primary_click')" />
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
const { t } = useNuxtApp().$language;

const backgroundImage = ref('https://img.daisyui.com/images/stock/photo-1507358522600-9f71e620c44e.webp');
const emits = defineEmits(['onTrackEvent']);

const trackClick = (destination) => {
    emits('onTrackEvent', destination);
};
</script>
