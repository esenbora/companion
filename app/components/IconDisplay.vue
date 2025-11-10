<template>
    <Icon :name="iconName" v-bind="$attrs" />
</template>

<script setup>
const iconMap = {
    globe: 'ic:baseline-public',
    alert: 'ic:baseline-warning',
    hamburger: 'ic:baseline-menu',
    hamburgerOpen: 'ic:baseline-menu-open',
    arrowLeft: 'ic:baseline-keyboard-arrow-left',
    arrowRight: 'ic:baseline-keyboard-arrow-right',
    arrowUp: 'ic:baseline-keyboard-arrow-up',
    arrowDown: 'ic:baseline-keyboard-arrow-down',
    home: 'ic:baseline-home',
    person: 'ic:baseline-person',
    people: 'ic:baseline-people',
    translate: 'ic:baseline-translate',
    check: 'ic:outline-check',
    checkCircle: 'ic:baseline-check-circle',
    cloudDownload: 'ic:baseline-cloud-download',
    build: 'ic:baseline-build',
    rocketLaunch: 'ic:baseline-rocket-launch',
    chart: 'ic:baseline-insert-chart-outlined',

    email: 'ic:outline-email',
    search: 'ic:round-search',
    searchOff: 'ic:round-search-off',
    exit: 'ic:baseline-exit-to-app',
    password: 'ic:baseline-password',
    billing: 'ic:baseline-receipt-long',

    twitter: 'simple-icons:x',
    instagram: 'simple-icons:instagram',
    linkedin: 'simple-icons:linkedin',
    facebook: 'simple-icons:facebook',
    youtube: 'simple-icons:youtube',
    tiktok: 'simple-icons:tiktok',
    github: 'simple-icons:github',
    discord: 'simple-icons:discord',
    reddit: 'simple-icons:reddit',
    pinterest: 'simple-icons:pinterest',
    medium: 'simple-icons:medium',
    threads: 'simple-icons:threads',
    whatsapp: 'simple-icons:whatsapp',

    productHunt: 'logos:producthunt',
    google: 'logos:google-icon',
};

const props = defineProps({
    name: { type: String, required: true },
});
const iconName = computed(() => iconMap[props.name] || 'ic:baseline-help-outline');
</script>
