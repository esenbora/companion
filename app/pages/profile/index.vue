<template>
    <div class="card bg-base-100 mx-auto my-20 max-w-lg p-6">
        <h1 class="mb-6 text-center text-2xl font-bold">{{ t('pages.profile.title') }}</h1>
        <form validate @submit.prevent="updateProfileInfo">
            <div class="mb-4">
                <label class="label">{{ t('pages.profile.name') }}</label>
                <input v-model="form.name" class="input w-full" required />
            </div>
            <div class="mb-4">
                <label class="label">{{ t('pages.profile.email') }}</label>
                <input v-model="form.email" class="input w-full" disabled />
            </div>
            <ButtonWithProcess class="mt-2" :isProcessing="loading" :buttonName="t('pages.profile.update')" />
        </form>
    </div>
</template>
<script setup>
import { enums } from '#shared/enums';

definePageMeta({
    requireAuth: true,
});

const { showToast } = useToast();
const { user, updateProfile } = useAuth();
const { $trackEvent, $language } = useNuxtApp();
const { t } = $language;

const loading = ref(false);
const form = ref({
    name: '',
    email: '',
});

const getProfileInfo = async () => {
    loading.value = true;
    try {
        const u = user.value;
        Object.assign(form.value, {
            name: u.name || '',
            email: u.email,
        });
    } catch {
        showToast(t('error.somethingWrong'), enums.toastAlertType.error);
    } finally {
        loading.value = false;
    }
};

const updateProfileInfo = async () => {
    loading.value = true;
    try {
        $trackEvent('profile_update');

        const response = await updateProfile({
            name: form.value.name,
        });
        if (response.success) {
            showToast(t('pages.profile.success'), enums.toastAlertType.success);
        } else {
            showToast(t('error.somethingWrong'), enums.toastAlertType.error);
        }
    } catch {
        showToast(t('error.somethingWrong'), enums.toastAlertType.error);
    } finally {
        loading.value = false;
    }
};

onMounted(() => {
    getProfileInfo();
});
</script>
