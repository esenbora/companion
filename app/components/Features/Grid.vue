<template>
    <section class="py-8 lg:py-20">
        <div class="container mx-auto px-4">
            <div class="mb-12 text-center">
                <h2 class="text-base-content mb-4 text-3xl font-bold md:text-4xl">
                    {{ t('components.featuresGrid.title') }}
                </h2>
                <p class="text-base-content/70 text-lg">
                    {{ t('components.featuresGrid.description') }}
                </p>
            </div>
            <div class="mx-auto flex h-full w-full max-w-6xl flex-col gap-8">
                <div class="flex h-full w-full flex-col gap-8 md:flex-row">
                    <div v-show="features[0]" class="card bg-base-300 h-full flex-1 shadow-lg md:basis-[60%]">
                        <div class="card-body">
                            <h3 class="card-title">{{ features[0].title }}</h3>
                            <p class="text-base-content/70">{{ features[0].description }}</p>
                            <Image :src="features[0].image" alt="Feature 1" width="1050" height="300" class="card mt-4 h-full max-h-55" fit="cover" />
                        </div>
                    </div>
                    <div v-show="features[1]" class="card bg-base-300 h-full flex-1 shadow-lg md:basis-[40%]">
                        <div class="card-body">
                            <h3 class="card-title">{{ features[1].title }}</h3>
                            <p class="text-base-content/70">{{ features[1].description }}</p>
                            <Image :src="features[1].image" alt="Feature 1" width="650" height="300" class="card mt-4 h-full max-h-55" fit="cover" />
                        </div>
                    </div>
                </div>
                <div class="flex h-full w-full flex-col gap-8 md:flex-row">
                    <div v-show="features[2]" class="card bg-base-300 h-full flex-1 shadow-lg md:basis-[40%]">
                        <div class="card-body">
                            <h3 class="card-title">{{ features[2].title }}</h3>
                            <p class="text-base-content/70">{{ features[2].description }}</p>
                            <Image :src="features[2].image" alt="Feature 1" width="650" height="300" class="card mt-4 h-full max-h-55" fit="cover" />
                        </div>
                    </div>
                    <div v-show="features[3]" class="card bg-base-300 h-full flex-1 shadow-lg md:basis-[60%]">
                        <div class="card-body">
                            <h3 class="card-title">{{ features[3].title }}</h3>
                            <p class="text-base-content/70">{{ features[3].description }}</p>
                            <Image :src="features[3].image" alt="Feature 1" width="1050" height="300" class="card mt-4 h-full max-h-55" fit="cover" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
const { t, tm } = useNuxtApp().$language;
const features = computed(() => tm('components.featuresGrid.features') || []);
</script>
