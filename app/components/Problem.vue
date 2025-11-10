<template>
    <section class="py-20">
        <div class="card bg-neutral text-neutral-content border-base-300 mx-auto max-w-xl border p-8 shadow-xl md:p-16">
            <ul class="flex list-disc flex-col gap-4 pl-6" role="list">
                <li v-for="(problem, idx) in tm('components.problem')" :key="idx" class="text-base-content md:text-lg" v-html="problem" />
            </ul>
        </div>
    </section>
</template>

<script setup>
const { tm } = useNuxtApp().$language;
</script>
