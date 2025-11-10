<template>
    <div class="tabs tabs-box">
        <template v-for="tab in tabs" :key="tab.id">
            <input type="radio" class="tab" :name="name" :aria-label="t(tab.label)" :checked="isChecked(tab.id)" @change="onTabChange(tab.id)" />
        </template>
    </div>
</template>

<script setup>
const props = defineProps({
    name: { type: String, required: true },
    tabs: { type: Array, required: true }, // [{ id, label }]
    tabId: { type: String, required: true },
});
const emit = defineEmits(['update:tabId']);

const { t } = useNuxtApp().$language;

const onTabChange = (id) => {
    emit('update:tabId', id);
};
const isChecked = (id) => props.tabId === id;
</script>
