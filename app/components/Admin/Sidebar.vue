<template>
    <div class="flex h-full w-full flex-col overflow-hidden">
        <div class="border-base-300 flex shrink-0 items-center gap-3 border-b p-4">
            <NuxtLink to="/admin" class="flex items-center gap-3">
                <Image :src="appConfig.brandingImages.logo" alt="Logo" width="128" height="32" />
            </NuxtLink>
        </div>
        <nav class="flex-1 overflow-y-auto">
            <div class="space-y-2 px-3 py-3">
                <div v-for="(sec, i) in sections.filter((s) => (s.links?.length || 0) > 0)" :key="sec.title || i" class="space-y-1">
                    <template v-if="sec.links.length === 1">
                        <NuxtLink
                            :to="sec.links[0].to"
                            class="flex items-center gap-2 rounded-md px-2.5 py-2 transition"
                            :aria-current="isActiveLink(sec.links[0].to) ? 'page' : undefined"
                            :class="
                                isActiveLink(sec.links[0].to) ? 'bg-accent/10 text-accent font-semibold' : 'hover:bg-neutral text-base-content/90'
                            ">
                            <IconDisplay :name="sec.icon" class="fill-current text-xl" />
                            <span class="truncate">{{ t(sec.links[0].label) }}</span>
                        </NuxtLink>
                    </template>
                    <template v-else>
                        <div class="collapse">
                            <input v-model="sec.isOpen" type="checkbox" />
                            <div class="collapse-title flex justify-between px-2.5 py-2">
                                <div class="flex items-center gap-2">
                                    <IconDisplay :name="sec.icon" class="fill-current text-xl" />
                                    <span class="truncate font-medium">{{ sec.title }}</span>
                                </div>
                                <IconDisplay :name="sec.isOpen ? 'arrowUp' : 'arrowDown'" class="text-2xl" />
                            </div>
                            <div class="collapse-content ps-8">
                                <ul>
                                    <li v-for="l in sec.links" :key="l.to">
                                        <NuxtLink
                                            :to="l.to"
                                            class="block truncate rounded-md px-2.5 py-2 transition"
                                            :aria-current="isActiveLink(l.to) ? 'page' : undefined"
                                            :class="
                                                isActiveLink(l.to)
                                                    ? 'bg-accent/10 text-accent font-semibold'
                                                    : 'hover:bg-neutral text-base-content/90'
                                            ">
                                            {{ l.label }}
                                        </NuxtLink>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </template>
                </div>
            </div>
        </nav>
    </div>
</template>

<script setup>
import { appConfig } from '#shared/config';

const { t } = useNuxtApp().$language;
const route = useRoute();

const sections = [
    {
        title: 'pages.admin.title',
        icon: 'chart',
        isOpen: false,
        links: [{ to: '/admin', label: 'pages.admin.title' }],
    },
    {
        title: 'pages.admin.users.title',
        icon: 'people',
        isOpen: false,
        links: [{ to: '/admin/users', label: 'pages.admin.users.title' }],
    },
];

const normalize = (path = '') => path.replace(/\/+$/, '') || '/';

const isActiveLink = (linkPath) => {
    const current = normalize(route.path);
    const target = normalize(linkPath);

    if (target === '/admin') return current === '/admin';
    return current === target || current.startsWith(target + '/');
};
</script>
