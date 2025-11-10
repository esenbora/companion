<template>
    <div v-if="skeletonType === 'profile'" class="flex w-full flex-col gap-4">
        <div class="flex items-center gap-4">
            <div class="skeleton h-16 w-16 shrink-0 rounded-full" />
            <div class="flex flex-col gap-4">
                <div class="skeleton h-4 w-20" />
                <div class="skeleton h-4 w-28" />
            </div>
        </div>
    </div>

    <div v-else-if="skeletonType === 'card'" class="flex w-full flex-col gap-4">
        <div class="skeleton h-4 w-28" />
        <div class="skeleton h-32 w-full" />
    </div>

    <div v-else class="flex w-full flex-col gap-4">
        <div class="skeleton h-6 w-1/2" />
        <div class="skeleton h-4 w-full" />
    </div>
</template>

<script setup>
// Available types: 'profile', 'card', or default
defineProps({
    skeletonType: { type: String, default: '' },
});
</script>
