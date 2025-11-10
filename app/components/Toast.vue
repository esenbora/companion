<template>
    <div v-show="visible" class="toast toast-end toast-bottom z-50">
        <div v-if="alertType == 'alert-success'" role="alert" class="alert alert-success">
            <span>{{ message }}</span>
        </div>
        <div v-else-if="alertType == 'alert-warning'" role="alert" class="alert alert-warning">
            <span>{{ message }}</span>
        </div>
        <div v-else-if="alertType == 'alert-error'" role="alert" class="alert alert-error">
            <span>{{ message }}</span>
        </div>
    </div>
</template>

<script setup>
const { visible, message, alertType } = useToast();
</script>
