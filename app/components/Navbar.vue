<template>
    <header
        class="sticky top-0 z-20 transition-all duration-500 ease-in-out"
        :class="{
            'border-base-content/10 bg-base-100 border-b': !isScrolled,
            'bg-base-100/95 border-base-content/20 mx-1 rounded-xl border shadow-lg backdrop-blur md:mx-20 xl:mx-30 2xl:mx-70': isScrolled,
        }">
        <nav class="navbar mx-auto w-full max-w-7xl">
            <div class="navbar-start">
                <div class="dropdown lg:hidden">
                    <label tabindex="0" class="btn btn-ghost">
                        <IconDisplay name="hamburger" class="text-xl" />
                    </label>
                    <ul tabindex="0" class="menu menu-sm dropdown-content rounded-box bg-base-100 border-base-300 w-56 border p-2 shadow-2xl">
                        <li v-for="item in navbarLinks" :key="item.event">
                            <NuxtLink
                                :to="item.to"
                                class="text-base"
                                :target="item.to.startsWith('http') ? '_blank' : '_self'"
                                @click="trackClick(item.event)">
                                {{ t(item.title) }}
                            </NuxtLink>
                        </li>
                    </ul>
                </div>
                <NuxtLink to="/" class="flex items-center gap-2">
                    <Image :src="appConfig.brandingImages.logo" width="128" height="32" alt="Logo" />
                </NuxtLink>
            </div>
            <div class="navbar-center hidden lg:flex">
                <ul class="menu menu-horizontal gap-4 px-1 md:gap-5">
                    <li v-for="item in navbarLinks" :key="item.event">
                        <NuxtLink
                            :to="item.to"
                            class="text-base"
                            :target="item.to.startsWith('http') ? '_blank' : '_self'"
                            @click="trackClick(item.event)">
                            {{ t(item.title) }}
                        </NuxtLink>
                    </li>
                </ul>
            </div>
            <div class="navbar-end gap-4">
                <SwitchLanguage dropdownAlign="left" />
                <div v-if="loggedIn" class="dropdown dropdown-end">
                    <label tabindex="0" class="btn btn-ghost gap-2">
                        <IconDisplay name="person" class="text-xl" />
                    </label>
                    <ul tabindex="0" class="dropdown-content menu bg-base-100 card border-base-300 z-1 w-52 border p-2 shadow-xl">
                        <li>
                            <NuxtLink to="/profile" @click="trackClick('profile')">
                                <IconDisplay name="person" class="text-xl" />
                                {{ t('pages.profile.title') }}
                            </NuxtLink>
                        </li>
                        <li v-if="onlyCredentials">
                            <NuxtLink to="/profile/password" @click="trackClick('profile_password')">
                                <IconDisplay name="password" class="text-xl" />
                                {{ t('pages.profile.password.title') }}
                            </NuxtLink>
                        </li>
                        <li v-if="user?.subscriptionId">
                            <NuxtLink to="/profile/billing" @click="trackClick('profile_billing')">
                                <IconDisplay name="billing" class="text-xl" />
                                {{ t('pages.profile.billing.title') }}
                            </NuxtLink>
                        </li>
                        <div class="divider m-0" />
                        <li>
                            <NuxtLink
                                @click="
                                    () => {
                                        trackClick('profile_signOut');
                                        signOut();
                                    }
                                "
                                >">
                                <IconDisplay name="exit" class="text-xl" />
                                {{ t('auth.signOut') }}
                            </NuxtLink>
                        </li>
                    </ul>
                </div>
                <NuxtLink v-else to="/sign-in" class="btn btn-outline" @click="trackClick('signIn')">{{ t('auth.signIn') }}</NuxtLink>
                <ButtonCheckout v-if="!user?.stripeCustomerId" class="btn-md hidden md:flex" @click="trackClick('getStarted')" />
            </div>
        </nav>
    </header>
</template>

<script setup>
import { appConfig } from '#shared/config';

const { t } = useNuxtApp().$language;
const { $trackEvent } = useNuxtApp();
const { onlyCredentials, loggedIn, user, signOut } = useAuth();

const isScrolled = ref(false);

const navbarLinks = ref([
    { title: 'components.navbar.reviews', to: '/#testimonials', event: 'reviews' },
    { title: 'components.pricing.title', to: '/#pricing', event: 'pricing' },
    { title: 'components.faq.title', to: '/#faq', event: 'faq' },
]);

const trackClick = (destination) => {
    $trackEvent('navbar', { buttonName: destination });
};

const handleScroll = () => {
    isScrolled.value = window.scrollY > 0;
};

onMounted(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
});

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
});
</script>
