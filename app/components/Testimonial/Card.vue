<template>
    <div class="text-base-content mx-auto flex max-w-lg flex-col items-center p-8">
        <div class="text-success mb-3 text-5xl">
            <Icon name="mdi:format-quote-open" />
        </div>
        <p class="mb-6 text-center text-lg font-medium">
            {{ quote }}
        </p>
        <div class="mt-2 flex items-center gap-3">
            <div class="avatar">
                <div class="ring-success ring-offset-base-100 w-10 rounded-full ring ring-offset-2">
                    <Image :src="avatar" :alt="author" width="40" height="40" />
                </div>
            </div>
            <span class="font-semibold">{{ author }}</span>
        </div>
    </div>
</template>

<script setup>
defineProps({
    quote: { type: String, required: true },
    author: { type: String, required: true },
    avatar: { type: String, required: true },
});
</script>
