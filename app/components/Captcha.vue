<template>
    <NuxtTurnstile v-if="appConfig.captcha.enable" ref="turnstile" v-model="model" />
</template>

<script setup>
import { appConfig } from '#shared/config';

const model = defineModel({ type: String, default: null });

const turnstile = ref();
const reset = () => {
    model.value = null;
    turnstile.value?.reset();
};
defineExpose({ reset });
</script>
