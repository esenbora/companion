<template>
    <div class="flex min-h-40 flex-col items-center justify-center">
        <span class="text-base-content/40 mb-2 text-5xl">
            <IconDisplay name="searchOff" class="h-20! w-20! fill-current" />
        </span>
        <span class="text-base-content/70 text-lg font-medium">
            {{ t('components.noData.message') }}
        </span>
    </div>
</template>
<script setup>
const { t } = useNuxtApp().$language;
</script>
