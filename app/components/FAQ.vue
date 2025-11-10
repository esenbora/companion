<template>
    <section id="faq" class="py-8 lg:my-20">
        <div class="container mx-auto px-4">
            <div class="mb-16 text-center">
                <h2 class="text-base-content mb-4 text-3xl font-bold md:text-4xl">{{ t('components.faq.title') }}</h2>
            </div>
            <div class="mx-auto max-w-3xl">
                <div v-for="item in tm('components.faq.questions')" :key="item" class="collapse-plus bg-base-300 collapse mb-4">
                    <input type="checkbox" name="faq-accordion" />
                    <div class="collapse-title text-xl font-medium">{{ item.question }}</div>
                    <div class="collapse-content">
                        <p>
                            {{ item.answer }}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>
<script setup>
const { t, tm } = useNuxtApp().$language;
</script>
