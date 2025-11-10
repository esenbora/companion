<template>
    <button class="btn btn-primary flex items-center gap-2" v-bind="$attrs" :disabled="isProcessing" @click="handleClick">
        <span v-if="isProcessing" class="loading loading-dots" />
        <span v-else>
            <slot>{{ buttonName }}</slot>
        </span>
    </button>
</template>

<script setup>
defineProps({
    isProcessing: { type: Boolean, default: false },
    buttonName: { type: String, default: 'Action' },
});

const emit = defineEmits(['update:isProcessing', 'clicked']);

const handleClick = () => {
    emit('update:isProcessing', true);
    emit('clicked');
};
</script>
