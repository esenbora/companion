<template>
    <section class="border-base-content/10 border-t py-8 lg:pt-20 lg:pb-10">
        <div class="container mx-auto px-4">
            <div class="mb-5 text-center">
                <h2 class="text-base-content mb-4 text-3xl font-bold md:text-4xl">
                    {{ t('components.featuresPlatforms.title') }}
                </h2>
                <p class="text-base-content/70 mx-auto max-w-4xl text-lg">
                    {{ t('components.featuresPlatforms.description') }}
                </p>
            </div>

            <div class="mx-auto flex max-w-7xl flex-wrap justify-center gap-5 p-4 pb-10">
                <a href="https://fazier.com" target="_blank">
                    <img
                        src="https://fazier.com/api/v1//public/badges/launch_badges.svg?badge_type=featured&theme=light"
                        width="200"
                        height="50"
                        alt="Fazier badge" />
                </a>
                <a href="https://twelve.tools" target="_blank"
                    ><img src="https://twelve.tools/badge1-white.svg" alt="Featured on Twelve Tools" width="150" height="50"
                /></a>
            </div>
        </div>
    </section>
</template>

<script setup>
const { t } = useNuxtApp().$language;
</script>
