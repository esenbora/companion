<template>
    <form validate class="flex w-full max-w-xs flex-col gap-4" @submit.prevent="handleSubmit">
        <label class="input">
            <IconDisplay name="email" class="h-5! w-5! fill-current opacity-50" />
            <input v-model="email" type="email" placeholder="john@cena.com" required />
        </label>
        <ButtonWithProcess
            type="submit"
            class="flex items-center justify-center gap-2"
            :isProcessing="loading"
            :buttonName="t('components.leadCapture.button')" />
    </form>
</template>

<script setup>
/*
  Collects user emails and stores them in your database.
  Great for waitlists, newsletter signups, or lead generation popups.
*/
import { enums } from '#shared/enums';

const { currentLocale, t } = useNuxtApp().$language;
const { showToast } = useToast();
const { joinWaitlist } = useApi();

const email = ref('');
const loading = ref(false);

const handleSubmit = async () => {
    if (loading.value) return;
    loading.value = true;
    try {
        const response = await joinWaitlist(email.value, currentLocale.value);
        if (response.success) {
            showToast(t('components.leadCapture.success'), enums.toastAlertType.success);
        } else {
            if (response.message.includes('exist')) {
                showToast(t('components.leadCapture.alreadyJoined'), enums.toastAlertType.info);
            } else {
                showToast(t('error.somethingWrong'), enums.toastAlertType.error);
            }
        }

        email.value = '';
    } catch {
        showToast(t('error.somethingWrong'), enums.toastAlertType.error);
    } finally {
        loading.value = false;
    }
};
</script>
