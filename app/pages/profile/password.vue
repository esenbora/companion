<template>
    <div class="card bg-base-100 mx-auto my-20 max-w-lg p-6">
        <h1 class="mb-6 text-center text-2xl font-bold">{{ t('pages.profile.password.title') }}</h1>
        <form validate @submit.prevent="handleSubmit">
            <div class="mb-4">
                <label class="label">{{ t('pages.profile.password.current') }}</label>
                <input v-model="currentPassword" class="input w-full" type="password" required />
            </div>
            <div class="mb-4">
                <label class="label">{{ t('pages.profile.password.new') }}</label>
                <input
                    v-model="newPassword"
                    class="input w-full"
                    type="password"
                    :minlength="appConfig.auth.password.minLength"
                    :maxlength="appConfig.auth.password.maxLength"
                    required />
                <span v-if="errors.new" class="label-text-alt text-error text-sm">
                    {{ errors.new }}
                </span>
            </div>
            <div class="mb-4">
                <label class="label">{{ t('pages.profile.password.confirm') }}</label>
                <input
                    v-model="confirmPassword"
                    class="input w-full"
                    type="password"
                    :minlength="appConfig.auth.password.minLength"
                    :maxlength="appConfig.auth.password.maxLength"
                    required
                    :class="{ 'input-error': errors.confirm }" />
                <span v-if="errors.confirm" class="label-text-alt text-error text-sm">
                    {{ errors.confirm }}
                </span>
            </div>
            <ButtonWithProcess class="mt-2" :isProcessing="loading" :buttonName="t('pages.profile.password.update')" />
        </form>
    </div>
</template>

<script setup>
import { appConfig } from '#shared/config';
import { enums } from '#shared/enums';

definePageMeta({
    requireAuth: true,
});

const { $trackEvent, $language } = useNuxtApp();
const { showToast } = useToast();
const { t } = $language;
const { loggedIn, onlyCredentials, changePassword } = useAuth();

const currentPassword = ref('');
const newPassword = ref('');
const confirmPassword = ref('');
const loading = ref(false);

const errors = ref({
    new: '',
    confirm: '',
});

if (!loggedIn.value || !onlyCredentials.value) {
    navigateTo('/');
}

const validate = () => {
    errors.value.new = '';
    errors.value.confirm = '';

    if (newPassword.value && !appConfig.auth.password.pattern.test(newPassword.value)) {
        errors.value.new = t('pages.profile.password.passwordHint');
        return false;
    }

    if (confirmPassword.value && !appConfig.auth.password.pattern.test(confirmPassword.value)) {
        errors.value.confirm = t('pages.profile.password.passwordHint');
        return false;
    }

    if (newPassword.value && confirmPassword.value && newPassword.value !== confirmPassword.value) {
        errors.value.confirm = t('pages.profile.password.mismatch');
        return false;
    }

    return true;
};

const handleSubmit = async () => {
    if (!validate()) return;

    loading.value = true;
    try {
        $trackEvent('profile_password_change');
        const response = await changePassword({
            currentPassword: currentPassword.value,
            newPassword: newPassword.value,
        });
        if (response.success) {
            showToast(t('pages.profile.password.success'), enums.toastAlertType.success);
            clearForm();
        } else {
            showToast(t('pages.profile.password.fail'), enums.toastAlertType.error);
        }
    } catch {
        showToast(t('pages.profile.password.fail'), enums.toastAlertType.error);
    } finally {
        loading.value = false;
    }
};

const clearForm = () => {
    currentPassword.value = '';
    newPassword.value = '';
    confirmPassword.value = '';
    errors.value.new = errors.value.confirm = '';
};
</script>
