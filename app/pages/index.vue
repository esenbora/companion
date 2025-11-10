<template>
    <section>
        <Hero @on-track-event="trackClick" />
        <Problem />
        <HowItWorks />
        <FeaturesTabs />
        <CreatorIntro />
        <Pricing @on-track-event="trackClick" />
        <TestimonialGrid />
        <FAQ />
        <CTA @on-track-event="trackClick" />
    </section>
</template>

<script setup>
const { $trackEvent } = useNuxtApp();

const trackClick = (destination) => {
    $trackEvent('homepage', { buttonName: destination });
};
</script>
