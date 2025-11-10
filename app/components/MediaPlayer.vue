<template>
    <div class="relative mx-auto mb-12 flex w-full max-w-3xl flex-col items-center justify-center gap-6 md:flex-row">
        <div class="bg-base-200 card relative flex aspect-video w-full items-center justify-center shadow-lg">
            <Image
                v-if="mediaType === 'image'"
                :src="mediaSrc"
                :alt="mediaAlt"
                width="1920"
                height="1080"
                class="card aspect-16/9 h-full w-full object-contain" />
            <iframe
                v-else-if="mediaType === 'video' && isEmbedVideo"
                :src="mediaSrc"
                class="card h-full w-full"
                frameborder="0"
                allowfullscreen
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" />
            <video v-else-if="mediaType === 'video'" :src="mediaSrc" :poster="videoPoster" controls class="card h-full w-full object-contain" />
            <div v-else class="flex h-full w-full flex-col items-center justify-center">
                <span class="text-4xl opacity-40">🖼️</span>
                <span class="text-base-content mt-2 opacity-50">No media provided</span>
            </div>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    mediaType: {
        type: String,
        default: 'video', // 'image' | 'video'
    },
    mediaSrc: {
        type: String,
        default: '',
    },
    mediaAlt: {
        type: String,
        default: 'Demo',
    },
    videoPoster: {
        type: String,
        default: '',
    },
});

const isEmbedVideo = computed(() => props.mediaSrc?.includes('youtube.com/embed') || props.mediaSrc?.includes('vimeo.com'));
</script>
