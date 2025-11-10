<template>
    <div :data-theme="appConfig.theme" class="min-h-screen">
        <NuxtLayout>
            <NuxtPage />
            <Toast />
        </NuxtLayout>
    </div>
</template>

<script setup>
import { appConfig } from '#shared/config';

const route = useRoute();
const { currentLocale, t, te } = useNuxtApp().$language;
const { setSeo } = useSeo();

const applySeo = () => {
    // "/admin/users" -> "admin.users"  | "/" -> ""
    const pathKey = route.path.replace(/^\/|\/$/g, '').replace(/\//g, '.') || '';
    const titleKey = `pages.${pathKey}.title`;
    const descriptionKey = `pages.${pathKey}.description`;

    const pageTitle = te(titleKey) ? t(titleKey) : t('common.siteTagline');
    const pageDescription = te(descriptionKey) ? t(descriptionKey) : t('common.siteDescription');

    setSeo({ pageTitle, pageDescription });
};

watch([() => route.path, currentLocale], applySeo, { immediate: true });
</script>

<style>
html,
body {
    font-family: var(--app-font);
}
</style>
