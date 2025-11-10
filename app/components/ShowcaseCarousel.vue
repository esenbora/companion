<template>
    <section v-if="props.images && props.images.length" class="flex w-full flex-col items-center pb-8 lg:pb-20">
        <!-- Desktop: Marquee -->
        <div class="hidden w-full overflow-hidden md:flex">
            <div class="animate-marquee flex gap-8">
                <Image
                    v-for="(img, idx) in props.images"
                    :key="img + idx"
                    :src="img"
                    alt="Showcase image"
                    width="1920"
                    height="1080"
                    class="card aspect-16/9 w-[40vw] max-w-2xl object-cover shadow-lg" />
                <!-- Duplicate for loop -->
                <Image
                    v-for="(img, idx) in props.images"
                    :key="'dup-' + img + idx"
                    :src="img"
                    alt="Showcase image"
                    width="1920"
                    height="1080"
                    class="card aspect-16/9 w-[40vw] max-w-2xl object-cover shadow-lg" />
            </div>
        </div>
        <!-- Mobile: Carousel -->
        <div class="card relative mx-auto aspect-[16/9] w-[95vw] overflow-hidden shadow-lg md:hidden">
            <Image
                v-for="(img, i) in props.images"
                :key="img"
                :src="img"
                alt="Showcase image"
                width="1920"
                height="1080"
                class="absolute top-0 left-0 h-full w-full object-cover transition-opacity duration-500"
                :style="{
                    opacity: currentIndex === i ? 1 : 0,
                    zIndex: currentIndex === i ? 1 : 0,
                }" />
        </div>
    </section>
</template>

<script setup>
const props = defineProps({
    images: {
        type: Array,
        default: () => [],
    },
});

const currentIndex = ref(0);
let intervalId = null;

onMounted(() => {
    if (props.images && props.images.length) {
        intervalId = setInterval(() => {
            currentIndex.value = (currentIndex.value + 1) % props.images.length;
        }, 2000);
    }
});

onUnmounted(() => {
    clearInterval(intervalId);
});
</script>

<style scoped>
@keyframes marquee {
    0% {
        transform: translateX(0);
    }

    100% {
        transform: translateX(-50%);
    }
}

.animate-marquee {
    animation: marquee 30s linear infinite;
    will-change: transform;
}

.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.5s;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}
</style>
