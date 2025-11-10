<template>
    <BaseEmailLayout :preview="'Waitlist Confirmation'">
        <Section>
            <Text :style="h2">{{ subject }}</Text>
            <Text :style="text">{{ greeting }}</Text>
            <Text :style="text">
                {{ body1 }}<br /><br />
                {{ body2 }}<br /><br />
                {{ instructions }}
            </Text>

            <Text :style="muted">
                {{ footer }}<br />
                {{ closing }}
            </Text>
        </Section>
    </BaseEmailLayout>
</template>

<script setup>
import { Section, Text } from '@vue-email/components';
import BaseEmailLayout from './BaseEmailLayout.vue';
import { getEmailStyles } from './emailStyles';

defineProps({
    subject: { type: String, required: true },
    greeting: { type: String, required: true },
    body1: { type: String, required: true },
    body2: { type: String, required: true },
    instructions: { type: String, required: true },
    footer: { type: String, default: '' },
    closing: { type: String, default: '' },
});

const { h2, text, muted } = getEmailStyles();
</script>
