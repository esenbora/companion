<template>
    <div class="container mx-auto max-w-5xl px-4 py-8" :class="{ 'max-w-xl': layoutNarrow }">
        <h1 class="mb-4 text-center text-4xl font-extrabold text-gray-800 dark:text-gray-100">
            {{ t('pages.blog.title') }}
        </h1>

        <p class="mb-10 text-center text-lg leading-relaxed opacity-80">
            {{ t('pages.blog.description', { appName: appConfig.appName }) }}
        </p>

        <!-- keep nodes in DOM for SEO; just toggle visibility -->
        <div v-show="pending" class="flex items-center justify-center">
            <Skeleton />
        </div>

        <div v-show="!pending && !error && postsLen > 0" class="grid grid-cols-1 gap-8" :class="{ 'md:grid-cols-2': postsLen > 1 }">
            <div
                v-for="post in posts"
                :key="post.slug"
                class="card bg-base-100 cursor-pointer overflow-hidden shadow-xl transition-transform duration-300 hover:scale-[1.02] hover:shadow-2xl dark:bg-gray-800"
                @click="
                    navigateTo(`/blog/${post.slug}`);
                    trackClick(post.slug);
                ">
                <figure v-show="post.thumbnail">
                    <Image
                        :src="post.thumbnail"
                        width="1080"
                        class="h-56 w-full object-cover"
                        :alt="post.title"
                        placeholder="https://placehold.co/1080x600?text=..." />
                </figure>

                <div class="card-body p-6">
                    <div class="mb-2 flex flex-wrap items-center text-sm text-gray-500 dark:text-gray-400">
                        <span>{{ d(post.date, 'short') }}</span>
                        <span class="badge badge-outline badge-primary badge-sm ml-auto">{{ post.category }}</span>
                    </div>

                    <h2 class="link link-hover hover:link-primary mb-2 line-clamp-2 text-2xl leading-tight font-bold">
                        {{ post.title }}
                    </h2>

                    <p class="mb-4 line-clamp-2 text-gray-700 dark:text-gray-300">
                        {{ post.description }}
                    </p>
                </div>
            </div>
        </div>

        <div v-show="!pending && (error || postsLen === 0)" class="mx-auto w-full px-4 py-8">
            <NoData />
        </div>
    </div>
</template>
<script setup>
import { appConfig } from '#shared/config';

const { public: pub } = useRuntimeConfig();
const { $trackEvent, $language } = useNuxtApp();
const { currentLocale, d, t } = $language;

const { data, pending, error } = await useFetch(() => `${pub.baseUrl}/blog/list.${currentLocale.value}.json`, {
    key: () => `blog-list-${currentLocale.value}`,
    default: () => [],
});

const posts = computed(() => data.value ?? []);
const postsLen = computed(() => posts.value.length);
const layoutNarrow = computed(() => postsLen.value === 1);

const trackClick = (slug) => $trackEvent('blog', { buttonName: slug });
</script>
