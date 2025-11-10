<template>
    <BaseEmailLayout :preview="'Use this magic link to sign in.'">
        <Section>
            <Text :style="h2">{{ subject }}</Text>
            <Text :style="text">{{ instructions }}</Text>

            <Button :href="magicUrl" :style="cta" aria-label="Sign in via magic link">
                {{ button }}
            </Button>

            <Text :style="muted">{{ footer }}</Text>
        </Section>
    </BaseEmailLayout>
</template>

<script setup>
import { Button, Section, Text } from '@vue-email/components';
import BaseEmailLayout from './BaseEmailLayout.vue';
import { getEmailStyles } from './emailStyles';

defineProps({
    subject: { type: String, required: true },
    instructions: { type: String, required: true },
    button: { type: String, default: 'Sign in' },
    footer: { type: String, default: '' },
    magicUrl: { type: String, required: true },
});

const { h2, text, cta, muted } = getEmailStyles();
</script>
