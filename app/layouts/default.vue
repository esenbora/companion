<template>
    <main class="flex min-h-screen flex-col" :class="{ 'mb-16 md:mb-0': appConfig.dockNavigation }">
        <Navbar />
        <div class="flex-grow">
            <slot />
        </div>
        <Footer />
        <Dock v-if="appConfig.dockNavigation" />
    </main>
</template>

<script setup>
import { appConfig } from '#shared/config';
</script>
