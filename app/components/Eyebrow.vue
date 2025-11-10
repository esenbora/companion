<template>
    <span class="bg-success/20 text-success inline-block rounded-full px-4 py-2 text-sm font-semibold tracking-wide">
        {{ text }}
    </span>
</template>

<script setup>
defineProps({
    text: {
        type: String,
        default: 'Context',
    },
});
</script>
