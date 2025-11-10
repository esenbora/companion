<template>
    <dialog v-if="showModal" class="modal modal-open">
        <div class="modal-box w-full max-w-xl">
            <h3 class="mb-4 text-lg font-bold">{{ title || t('components.modal.title') }}</h3>
            <p class="py-4">{{ description || t('components.modal.description') }}</p>
            <div class="modal-action">
                <button class="btn btn-primary" @click="onConfirm">{{ confirmText || t('components.modal.confirmText') }}</button>
                <button class="btn btn-outline" @click="closeModal">{{ closeText || t('components.modal.closeText') }}</button>
            </div>
        </div>
    </dialog>
</template>
<script setup>
defineProps({
    showModal: { type: Boolean, default: false },
    title: { type: String, default: '' },
    description: { type: String, default: '' },
    confirmText: { type: String, default: '' },
    closeText: { type: String, default: '' },
});

const { t } = useNuxtApp().$language;
const emit = defineEmits(['confirm', 'update:showModal']);

const onConfirm = () => {
    emit('confirm');
    emit('update:showModal', false);
};

const closeModal = () => {
    emit('update:showModal', false);
};
</script>
