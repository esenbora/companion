<template>
    <section class="py-8 lg:py-20">
        <div class="relative container mx-auto px-4">
            <div class="mx-auto max-w-6xl">
                <div class="mb-10 flex flex-col items-center gap-2 px-4 md:items-start md:justify-between md:gap-4 md:px-0">
                    <h2 class="text-base-content text-center text-3xl font-bold md:text-left md:text-4xl">
                        {{ t('components.featuresPreview.title') }}
                    </h2>
                    <p class="text-base-content/80 mt-2 text-center md:mt-0 md:text-left">
                        {{ t('components.featuresPreview.description') }}
                    </p>
                </div>

                <div class="flex flex-col items-start gap-6 px-4 md:flex-row md:gap-10 md:px-0">
                    <div class="flex w-full flex-col justify-center md:basis-[45%]">
                        <ul class="space-y-3">
                            <li
                                v-for="feature in tm('components.featuresPreview.features') || []"
                                :key="feature.key"
                                tabindex="0"
                                class="group card flex flex-col gap-1 p-4 transition"
                                :class="{
                                    'bg-base-300 shadow-md': hovered === feature.key,
                                }"
                                @mouseenter="setHovered(feature.key)"
                                @focus="setHovered(feature.key)">
                                <span class="text-base-content font-medium md:text-lg">{{ feature.label }}</span>
                                <span class="text-base-content/70 text-sm">{{ feature.description }}</span>
                            </li>
                        </ul>
                    </div>
                    <div class="flex w-full items-start justify-center md:basis-[55%]">
                        <div
                            class="bg-base-200 border-base-content/10 card relative aspect-video w-full overflow-hidden border shadow-xl transition-all duration-200">
                            <Image
                                v-for="feature in tm('components.featuresPreview.features') || []"
                                v-show="hovered === feature.key"
                                :key="feature.key"
                                :src="feature.image"
                                :alt="feature.label"
                                width="500"
                                class="card absolute inset-0 h-full w-full object-cover transition-opacity duration-300" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
const { t, tm } = useNuxtApp().$language;

const hovered = ref('feedback');

const setHovered = (key) => {
    hovered.value = key;
};
</script>
