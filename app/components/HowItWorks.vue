<template>
    <section id="how-it-works" class="py-8 lg:py-20">
        <div class="container mx-auto px-4">
            <div class="mb-16 text-center">
                <h2 class="text-base-content mb-4 text-3xl font-bold md:text-4xl">{{ t('components.howItWorks.title') }}</h2>
                <p class="text-base-content/70 mx-auto max-w-2xl text-lg">
                    {{ t('components.howItWorks.description') }}
                </p>
            </div>

            <div class="mx-auto flex max-w-5xl flex-col items-center! justify-center gap-x-8 gap-y-10 md:flex-row md:items-start">
                <template v-for="(howItWork, index) in howItWorksList" :key="howItWork.title">
                    <div class="items-cente flex h-full">
                        <div class="mx-auto max-w-xs text-center" :tabindex="0" aria-label="Step {{ index + 1 }}: {{ t(howItWork.title) }}">
                            <div class="bg-primary/10 mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full">
                                <IconDisplay :name="howItWork.icon" class="text-primary text-3xl" />
                            </div>
                            <div class="badge badge-primary badge-lg mb-4">{{ index + 1 }}</div>
                            <h3 class="mb-3 text-xl font-bold">{{ t(howItWork.title) }}</h3>
                            <p class="text-base-content/70">{{ t(howItWork.description) }}</p>
                        </div>
                        <div
                            v-if="howItWorksList.length !== index + 1"
                            class="text-primary hidden items-center self-center px-4 md:flex"
                            aria-hidden="true">
                            <IconDisplay name="arrowRight" class="text-primary text-3xl md:text-4xl" />
                        </div>
                    </div>
                </template>
            </div>
        </div>
    </section>
</template>
<script setup>
const { t } = useNuxtApp().$language;
const howItWorksList = ref([
    {
        icon: 'cloudDownload',
        title: 'components.howItWorks.steps.1.title',
        description: 'components.howItWorks.steps.1.description',
    },
    {
        icon: 'build',
        title: 'components.howItWorks.steps.2.title',
        description: 'components.howItWorks.steps.2.description',
    },
    {
        icon: 'rocketLaunch',
        title: 'components.howItWorks.steps.3.title',
        description: 'components.howItWorks.steps.3.description',
    },
]);
</script>
