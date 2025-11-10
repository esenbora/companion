<template>
    <div class="flex min-h-screen items-center justify-center p-4">
        <div class="m-auto w-full max-w-lg p-4 text-center">
            <div class="relative mb-10">
                <div class="relative mx-auto">
                    <IconDisplay name="alert" class="text-primary mx-auto text-6xl" />
                </div>
            </div>

            <h1 class="text-base-content mb-4 text-3xl font-bold md:text-4xl">{{ t('error.oops', { statusCode: error?.statusCode || '404' }) }}</h1>
            <p class="text-base-content/80 mb-6 text-xl">{{ t('error.bumpInRoad') }}</p>
            <p class="text-base-content/70 mb-10 text-base">{{ t('error.notYourFault') }}</p>

            <div class="flex flex-col justify-center gap-4 sm:flex-row">
                <button class="btn btn-primary btn-lg" @click="navigateTo('/')">
                    {{ t('error.backToHome') }}
                </button>
            </div>
        </div>
    </div>
</template>

<script setup>
const error = useError();
const { t } = useNuxtApp().$language;
const { setSeo } = useSeo();

setSeo({
    pageTitle: `Error ${error?.statusCode || '404'}`,
    pageDescription: error?.message || 'Something went wrong',
});
</script>
