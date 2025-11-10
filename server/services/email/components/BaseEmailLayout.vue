<template>
    <Html>
        <Head />
        <Preview v-if="preview">{{ preview }}</Preview>
        <Section :style="{ backgroundColor: emailTheme.bodyBg, padding: '5px 0' }">
            <Container
                :style="{
                    maxWidth: '420px',
                    backgroundColor: emailTheme.containerBg,
                    border: `1px solid ${emailTheme.containerBorder}`,
                    borderRadius: '12px',
                    padding: '32px',
                    fontFamily: 'Arial, Helvetica, sans-serif',
                }">
                <slot />
            </Container>
        </Section>
    </Html>
</template>

<script setup>
import { Container, Head, Html, Preview, Section } from '@vue-email/components';
import { emailTheme } from './emailStyles';

defineProps({
    preview: { type: String, required: false },
});
</script>
