<template>
    <section id="testimonials" class="py-8 lg:py-20">
        <div class="container mx-auto px-4">
            <div class="mb-16 text-center">
                <h2 class="text-base-content mb-4 text-3xl font-bold md:text-4xl">{{ t('components.testimonialGrid.title') }}</h2>
                <p class="text-base-content/70 text-lg">{{ t('components.testimonialGrid.description') }}</p>
            </div>
            <div class="mx-auto max-w-6xl space-y-4 md:columns-2 md:gap-6 md:space-y-6 lg:columns-3">
                <div
                    v-for="testimonial in testimonialsData"
                    :key="testimonial.author"
                    class="card bg-base-300 break-inside-avoid justify-center shadow-lg max-md:flex">
                    <figure v-show="testimonial.image">
                        <Image :src="testimonial?.image" alt="Testimonial Image" width="500" class="max-h-100 w-full object-cover" />
                    </figure>
                    <div class="card-body gap-8">
                        <p class="text-lg before:content-['“'] after:content-['”']">{{ testimonial.quote }}</p>
                        <div class="flex items-center justify-between gap-3">
                            <div class="flex items-center gap-3">
                                <div class="avatar">
                                    <div v-if="testimonial.avatar" class="ring-success ring-offset-base-100 w-10 rounded-full ring ring-offset-2">
                                        <Image :src="testimonial.avatar" :alt="testimonial.author" width="40" height="40" />
                                    </div>
                                    <div
                                        v-else
                                        class="bg-neutral text-neutral-content w-10 content-center rounded-full text-center text-lg font-bold">
                                        {{ testimonial.author.charAt(0).toUpperCase() }}
                                    </div>
                                </div>
                                <div>
                                    <span class="font-semibold">{{ testimonial.author }}</span>
                                    <div v-show="testimonial.handle" class="text-base-content/60 mt-0.5 text-sm">
                                        {{ testimonial.handle }}
                                    </div>
                                </div>
                            </div>
                            <div v-if="testimonial.social" class="flex items-center gap-2">
                                <NuxtLink :to="testimonial.social.url" target="_blank" class="ml-1">
                                    <IconDisplay :name="testimonial.social.type" class="h-5! w-5!" />
                                </NuxtLink>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
const { t } = useNuxtApp().$language;
const testimonialsData = [
    {
        quote: 'The documentation is crafted with great care, world-class!',
        author: 'Sarah',
        avatar: 'https://img.daisyui.com/images/profile/demo/distracted3@192.webp',
        handle: '@abcde',
        image: 'https://img.daisyui.com/images/profile/demo/distracted3@192.webp',
        social: { type: 'twitter', url: 'https://twitter.com/sarah' },
    },
    {
        quote: 'The documentation is crafted with great care, world-class!',
        author: 'Sarah',
        avatar: 'https://img.daisyui.com/images/profile/demo/distracted3@192.webp',
        handle: '@indie_maker',
        social: { type: 'productHunt', url: 'https://www.producthunt.com/@sarah' },
    },
    {
        quote: 'I love the UI design of this template, clean and modern.',
        author: 'Cindy',
        avatar: 'https://img.daisyui.com/images/profile/demo/distracted2@192.webp',
        handle: '@designer_founder',
    },
    {
        quote: "I'm so impressed by the quality of the code, the fast loading and smooth animations.",
        author: 'Mike',
        avatar: '',
        handle: '',
    },
    {
        quote: 'The documentation is crafted with great care, world-class!',
        author: 'Sarah',
        avatar: 'https://img.daisyui.com/images/profile/demo/distracted3@192.webp',
        handle: '@indie_maker',
    },
];
</script>
