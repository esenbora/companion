<template>
    <BaseEmailLayout :preview="'Waitlist Notification'">
        <Section>
            <Text :style="h2">{{ subject }}</Text>
            <Text :style="text">{{ greeting }}</Text>
            <Text :style="text">
                {{ body1 }}<br /><br />
                {{ body2 }}<br /><br />
                {{ instructions }}
            </Text>

            <Button :href="accessLink" :style="cta" aria-label="Get Early Access">
                {{ button }}
            </Button>

            <Text :style="muted">
                {{ footer }}<br />
                {{ closing }}
            </Text>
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
    body1: { type: String, required: true },
    body2: { type: String, required: true },
    instructions: { type: String, required: true },
    footer: { type: String, default: '' },
    closing: { type: String, default: '' },
    button: { type: String, default: '' },
    accessLink: { type: String, required: true },
});

const { h2, cta, text, muted } = getEmailStyles();
</script>
