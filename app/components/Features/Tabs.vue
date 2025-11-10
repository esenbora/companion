<template>
    <section class="py-8 lg:py-20">
        <div class="mx-auto max-w-3xl">
            <div class="mb-8 text-center">
                <h2 class="text-base-content mb-4 text-3xl font-bold md:text-4xl">
                    {{ t('components.featureTabs.title') }}
                </h2>
                <p class="text-base-content/70 text-lg">
                    {{ t('components.featureTabs.description') }}
                </p>
            </div>
            <div class="mb-8 flex flex-wrap items-center justify-center gap-1 md:gap-4">
                <button
                    v-for="tab in tm('components.featureTabs.tabs')"
                    :key="tab.key"
                    class="text-base-content/70 hover:text-primary hover:bg-base-200 card px-4 py-2 font-medium transition-all hover:cursor-pointer focus:outline-none"
                    :class="{
                        'text-primary border-primary bg-base-100 border-b-2 shadow-sm': activeTab === tab.key,
                    }"
                    @click="selectTab(tab.key)">
                    {{ tab.label }}
                </button>
            </div>
        </div>
        <div class="bg-base-200">
            <div class="mx-auto flex max-w-xl flex-col justify-center gap-12 md:flex-row md:items-center md:justify-start">
                <div class="text-base-content/80 animate-opacity max-w-xl space-y-4 px-12 py-12 leading-relaxed md:px-0">
                    <div class="text-base-content text-lg font-medium">
                        {{ activeTabData.label || '' }}
                    </div>
                    <ul class="space-y-2">
                        <li v-for="(item, i) in activeTabData.content || []" :key="i" class="flex items-start gap-2">
                            <span class="text-success">✔</span>
                            <span v-html="item" />
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
const { t, tm } = useNuxtApp().$language;

const activeTab = ref('tabA');
const activeTabData = computed(() => tm('components.featureTabs.tabs').find((tab) => tab.key === activeTab.value) || {});

const selectTab = (key) => {
    activeTab.value = key;
};
</script>
