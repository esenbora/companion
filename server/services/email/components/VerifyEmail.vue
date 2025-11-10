<template>
    <BaseEmailLayout :preview="'Verify your email to finish signing up.'">
        <Section>
            <Text :style="h2">{{ subject }}</Text>

            <Text :style="text">{{ greeting }}</Text>
            <Text :style="text">{{ instructions }}</Text>

            <Button :href="verifyUrl" :style="cta" aria-label="Verify your email">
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
    button: { type: String, default: 'Verify email' },
    disclaimer: { type: String, default: '' },
    verifyUrl: { type: String, required: true },
});

const { h2, text, cta, muted } = getEmailStyles();
</script>
