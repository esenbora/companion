<template>
    <div
        class="dropdown"
        aria-label="Switch language"
        :class="{ 'dropdown-end': dropdownAlign === 'left', 'dropdown-start': dropdownAlign === 'right' }">
        <div tabindex="0" role="button" class="btn btn-ghost px-1.5">
            <IconDisplay name="translate" tabindex="0" class="fill-current text-xl" />
        </div>
        <ul tabindex="0" class="dropdown-content menu bg-base-100 rounded-box border-base-300 z-1 w-32 border p-2 shadow-xl">
            <li v-for="locale in availableLocales" :key="locale.code">
                <a :class="{ active: currentLocale === locale.code }" @click="switchLanguage(locale.code)">
                    <span class="pe-4 text-xs font-bold uppercase opacity-40">{{ locale.code }}</span>
                    {{ locale.name }}
                </a>
            </li>
        </ul>
    </div>
</template>
<script setup>
const { currentLocale, availableLocales, switchLanguage } = useNuxtApp().$language;

defineProps({
    dropdownAlign: {
        type: String,
        default: 'right',
        validator: (val) => ['left', 'right'].includes(val),
    },
});
</script>
