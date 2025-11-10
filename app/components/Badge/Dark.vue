<template>
    <NuxtLink
        to="https://shipahe.ad"
        target="_blank"
        class="ring-base-content/20 bg-base-content text-base-100 inline-flex cursor-pointer gap-1 rounded px-2 py-1 text-sm ring-1 duration-200 hover:ring-blue-400">
        {{ t('components.badge.builtWith') }}
        <div class="flex gap-0.5">
            <Image src="https://cdn.shipahe.ad/shipahead-logo.webp" width="10" height="10" alt="Logo" class="w-5" />
            <span class="flex items-center gap-0.5 font-bold tracking-tight">ShipAhead</span>
        </div>
    </NuxtLink>
</template>
<script setup>
const { t } = useNuxtApp().$language;
</script>
