<template>
    <div class="flex flex-col items-center! justify-center gap-2 pt-2" :class="{ 'lg:flex-row lg:items-start lg:text-left': heroImage }">
        <div class="avatar-group -space-x-6">
            <div v-for="(avatar, index) in avatarList" :key="index" class="avatar">
                <div class="w-10">
                    <Image :src="avatar" :alt="`Avatar-${index + 1}`" width="48" height="48" />
                </div>
            </div>
            <div class="avatar avatar-placeholder">
                <div class="bg-neutral text-neutral-content w-10">
                    <span>+99</span>
                </div>
            </div>
        </div>
        <div class="text-base-content-secondary text-center text-sm md:text-base">
            {{ t('components.testimonialAvatars.usedOurService', { people: '100,000' }) }}
        </div>
    </div>
</template>
<script setup>
const { t } = useNuxtApp().$language;

const avatarList = [
    'https://img.daisyui.com/images/profile/demo/distracted3@192.webp',
    'https://img.daisyui.com/images/profile/demo/distracted1@192.webp',
    'https://img.daisyui.com/images/profile/demo/distracted2@192.webp',
];

defineProps({
    heroImage: { type: String, default: '' },
});
</script>
