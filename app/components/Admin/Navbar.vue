<template>
    <header class="border-base-300 bg-base-100 sticky top-0 z-20 flex h-14 w-full items-center justify-between gap-3 border-b px-3">
        <div class="flex items-center gap-3">
            <label for="admin-drawer" class="btn btn-ghost btn-square md:hidden" aria-label="Open sidebar">
                <IconDisplay name="hamburger" class="fill-current text-xl" />
            </label>
            <Image :src="appConfig.brandingImages.logo" alt="Logo" width="128" height="32" class="md:hidden" />
            <button class="btn btn-ghost btn-square hidden md:inline-flex" aria-label="Collapse/expand sidebar" @click="toggleCollapse">
                <IconDisplay :name="collapsed ? 'hamburger' : 'hamburgerOpen'" class="fill-current text-xl" />
            </button>
        </div>
        <div class="ml-auto flex items-center gap-5">
            <SwitchLanguage dropdownAlign="left" />
            <div class="dropdown dropdown-end w-full pr-2">
                <label tabindex="0" class="flex cursor-pointer items-center gap-2">
                    <div class="avatar">
                        <div class="w-7 content-center rounded-full text-center ring ring-offset-1">
                            {{ (user?.name || user?.email || 'A').charAt(0).toUpperCase() }}
                        </div>
                    </div>
                    <div class="hidden min-w-0 flex-1 md:flex md:flex-col">
                        <div class="truncate text-sm font-medium">
                            {{ user?.name || user?.email || 'Account' }}
                        </div>
                        <div class="text-base-content/60 truncate text-xs">{{ user?.email || '' }}</div>
                    </div>
                    <IconDisplay name="arrowDown" class="hidden! text-xl md:flex" />
                </label>
                <ul tabindex="0" class="dropdown-content menu menu-compact bg-base-100 rounded-box border-base-300 w-56 border p-2 shadow-xl">
                    <li>
                        <button @click="() => signOut()">
                            <IconDisplay name="exit" class="text-xl" />
                            {{ t('auth.signOut') }}
                        </button>
                    </li>
                </ul>
            </div>
        </div>
    </header>
</template>
<script setup>
import { appConfig } from '#shared/config';

const { user, signOut } = useAuth();
const { t } = useNuxtApp().$language;

const collapsed = ref(false);
const toggleCollapse = () => {
    collapsed.value = !collapsed.value;
};

defineExpose({ collapsed });
</script>
