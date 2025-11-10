<template>
    <div class="border-base-content/10 border-t">
        <h2 class="sr-only">{{ t('components.footer.sectionTitle') }}</h2>
        <footer class="footer sm:footer-horizontal text-base-content mx-auto max-w-7xl px-4 py-12">
            <aside>
                <NuxtLink to="/" class="flex items-center gap-2">
                    <Image :src="appConfig.brandingImages.logo" width="128" height="32" alt="Logo" />
                </NuxtLink>
                <p>{{ t('common.siteTagline') }}</p>
                <p class="text-base-content/80">
                    {{ t('components.footer.copyright', { year: new Date().getFullYear() }) }}
                </p>

                <div class="my-2 flex flex-wrap justify-center gap-3">
                    <NuxtLink
                        v-for="(url, key) in appConfig.socialLinks"
                        v-show="url && !url.includes('your')"
                        :key="key"
                        :to="url"
                        class="link opacity-50 hover:opacity-100"
                        target="_blank">
                        <IconDisplay :name="key" class="font-white h-5! w-5!" />
                    </NuxtLink>
                </div>
                <BadgeDark />
            </aside>
            <nav v-if="footerLinks?.length">
                <h3 class="footer-title">{{ t('components.footer.links') }}</h3>
                <template v-for="item in footerLinks" :key="item.to">
                    <NuxtLink v-show="item.isShow" :to="item.to" class="link link-hover" @click="trackClick(item.event)">
                        {{ t(item.label) }}
                    </NuxtLink>
                </template>
            </nav>
            <nav v-if="footerLegals?.length">
                <h3 class="footer-title">{{ t('components.footer.legal') }}</h3>
                <template v-for="item in footerLegals" :key="item.to">
                    <NuxtLink v-show="item.isShow" :to="item.to" class="link link-hover" @click="trackClick(item.event)">
                        {{ t(item.label) }}
                    </NuxtLink>
                </template>
            </nav>
            <nav v-if="footerMores?.length">
                <h3 class="footer-title">{{ t('components.footer.more') }}</h3>
                <template v-for="item in footerMores" :key="item.to">
                    <NuxtLink
                        v-show="item.isShow"
                        :to="item.to"
                        class="link link-hover"
                        :target="item.to.startsWith('http') ? '_blank' : '_self'"
                        @click="trackClick(item.event)">
                        {{ item.label }}
                    </NuxtLink>
                </template>
            </nav>
        </footer>
    </div>
</template>
<script setup>
import { appConfig } from '#shared/config';

const { $trackEvent, $language } = useNuxtApp();
const { t } = $language;

const footerLinks = ref([
    { label: 'components.faq.title', to: '/#faq', event: 'faq', isShow: true },
    { label: 'pages.blog.title', to: '/blog', event: 'blog', isShow: true },
    {
        label: 'components.footer.affiliates',
        to: appConfig.affiliate.inviteUrl,
        event: 'affiliates',
        isShow: appConfig.affiliate.enable && appConfig.affiliate.inviteUrl,
    },
]);

const footerLegals = ref([
    { label: 'pages.tos.title', to: '/tos', event: 'tos', isShow: true },
    { label: 'pages.privacy-policy.title', to: '/privacy-policy', event: 'privacy', isShow: true },
]);

const footerMores = ref([
    { label: 'Tom Han', to: 'https://tom-han.com', event: 'Tom Han', isShow: true },
    { label: 'UniConvert', to: 'https://uni-convert.com', event: 'UniConvert', isShow: true },
    { label: 'BorderPrep', to: 'https://borderprep.com', event: 'BorderPrep', isShow: true },
    { label: 'Palmalyze', to: 'https://palmalyze.com', event: 'Palmalyze', isShow: true },
]);

const trackClick = (destination) => {
    $trackEvent('footer', { buttonName: destination });
};
</script>
