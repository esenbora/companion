<template>
    <div v-if="appConfig.dockNavigation" class="dock md:hidden">
        <template v-for="item in dockItems" :key="item.to">
            <button v-if="item.isShow">
                <IconDisplay :name="item.icon" class="fill-current text-xl" />
                <span class="dock-label">{{ t(item.label) }}</span>
            </button>
        </template>
    </div>
</template>

<script setup>
import { appConfig } from '#shared/config';

const { loggedIn } = useAuth();
const { t } = useNuxtApp().$language;

const dockItems = ref([
    { label: 'common.home', icon: 'home', to: '/', isShow: true },
    { label: 'auth.signIn', icon: 'person', to: '/sign-in', isShow: !loggedIn.value },
    { label: 'pages.profile.title', icon: 'person', to: '/profile', isShow: loggedIn.value },
]);
</script>
