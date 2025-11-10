<template>
    <div class="flex min-h-screen items-center justify-center p-4">
        <div class="m-auto w-full max-w-lg p-4 text-center">
            <div class="relative mb-10">
                <div class="relative mx-auto">
                    <IconDisplay name="checkCircle" class="text-success mx-auto text-6xl" />
                </div>
            </div>

            <h1 class="text-base-content mb-4 text-3xl font-bold md:text-4xl">
                {{ t('pages.payment-success.title') }}
            </h1>
            <p class="text-base-content/80 mb-6 text-xl">
                {{ t('pages.payment-success.message') }}
            </p>
            <p class="text-base-content/70 mb-10 text-base">
                {{ t('pages.payment-success.reassurance') }}
            </p>

            <div class="flex flex-col justify-center gap-4 sm:flex-row">
                <button class="btn btn-primary btn-lg" @click="navigateTo('/')">
                    {{ t('pages.payment-success.backToHome') }}
                </button>
            </div>
        </div>
    </div>
</template>
<script setup>
const { t } = useNuxtApp().$language;
</script>
