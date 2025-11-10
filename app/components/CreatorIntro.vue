<template>
    <section id="#demo" class="py-8 lg:py-20">
        <div class="mx-auto max-w-3xl p-6 md:p-10">
            <div class="flex flex-col items-start gap-6 text-center md:flex-row md:gap-8 md:text-left">
                <Image
                    :src="creatorInfo.avatar"
                    :alt="creatorInfo.name"
                    width="500"
                    height="500"
                    class="card h-25 w-25 shrink-0 self-center object-cover shadow md:h-50 md:w-50 md:self-start"
                    fit="cover" />
                <div class="flex flex-1 flex-col gap-1">
                    <h3 class="text-lg font-bold md:text-2xl" v-html="t('components.creatorIntro.headline', { name: creatorInfo.name })" />
                    <div
                        class="prose prose-invert mt-2 mb-2 max-w-none text-left"
                        v-html="
                            t('components.creatorIntro.contentHtml', {
                                name: creatorInfo.name,
                                appName: appConfig.appName,
                                bioLink: creatorInfo.bioLink,
                                totalBuilt: creatorInfo.totalBuilt,
                            })
                        " />
                </div>
            </div>
        </div>
        <div v-show="videoUrl && !videoUrl.includes('your-video')" class="mt-5 flex w-full flex-col items-center">
            <div class="bg-base-200 card relative w-full max-w-2xl overflow-hidden p-2 shadow-lg">
                <iframe
                    width="100%"
                    height="400"
                    :src="videoUrl"
                    :title="`${appConfig.appName} Demo`"
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen />
            </div>
        </div>
    </section>
</template>

<script setup>
import { appConfig } from '#shared/config';

const creatorInfo = ref({
    avatar: 'https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp',
    name: 'Tom',
    bioLink: 'https://tom-han.com',
    totalBuilt: 3,
});

const { t } = useNuxtApp().$language;
const videoUrl = ref('');
</script>
