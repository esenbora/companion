<template>
    <nav v-if="items?.length > 1" class="breadcrumbs text-sm">
        <ul>
            <li v-for="(c, i) in items" :key="i">
                <template v-if="i < items.length - 1 && c.to">
                    <NuxtLink :to="c.to">{{ c.label }}</NuxtLink>
                </template>
                <template v-else>
                    <span class="text-accent">{{ c.label }}</span>
                </template>
            </li>
        </ul>
    </nav>
</template>

<script setup>
defineProps({
    items: { type: Array, default: () => [] },
});
</script>
