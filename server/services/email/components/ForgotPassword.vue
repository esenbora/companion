<template>
    <BaseEmailLayout :preview="'Finish resetting your password.'">
        <Section>
            <Text :style="h2">{{ subject }}</Text>

            <Text :style="text">{{ greeting }}</Text>
            <Text :style="text">{{ instructions }}</Text>

            <Button :href="resetUrl" :style="cta" aria-label="Reset your password">
                {{ button }}
            </Button>

            <Text :style="muted">{{ disclaimer }}</Text>
        </Section>
    </BaseEmailLayout>
</template>

<script setup>
import { Button, Section, Text } from '@vue-email/components';
import BaseEmailLayout from './BaseEmailLayout.vue';
import { getEmailStyles } from './emailStyles';

defineProps({
    subject: { type: String, required: true },
    greeting: { type: String, required: true },
    instructions: { type: String, required: true },
    button: { type: String, default: 'Reset password' },
    disclaimer: { type: String, default: '' },
    resetUrl: { type: String, required: true },
});

const { h2, text, cta, muted } = getEmailStyles();
</script>
