<template>
    <div class="card bg-base-100 mx-auto my-20 max-w-lg p-8">
        <nav class="mb-8 flex items-center justify-between">
            <NuxtLink to="/" class="btn btn-ghost btn-sm md:btn-md p-0">
                <IconDisplay name="arrowLeft" class="mr-2" />
                {{ t('common.home') }}
            </NuxtLink>
            <SwitchLanguage dropdownAlign="left" />
        </nav>
        <h1 class="mb-6 text-center text-2xl font-bold">{{ t('auth.resetPassword') }}</h1>
        <form validate @submit.prevent="handleReset">
            <div class="mb-4">
                <label class="label" for="password">{{ t('auth.newPassword') }}</label>
                <input
                    id="password"
                    v-model="password"
                    class="input w-full"
                    type="password"
                    :minlength="appConfig.auth.password.minLength"
                    :maxlength="appConfig.auth.password.maxLength"
                    required
                    :disabled="success" />
                <span v-if="errors.new" class="label-text-alt text-error">
                    {{ errors.new }}
                </span>
            </div>
            <div class="mb-4">
                <label class="label" for="confirmPassword">{{ t('auth.confirmPassword') }}</label>
                <input
                    id="confirmPassword"
                    v-model="confirmPassword"
                    class="input w-full"
                    type="password"
                    :minlength="appConfig.auth.password.minLength"
                    :maxlength="appConfig.auth.password.maxLength"
                    required
                    :disabled="success" />
                <span v-if="errors.confirm" class="label-text-alt text-error">
                    {{ errors.confirm }}
                </span>
            </div>
            <div v-if="success" class="alert alert-success mb-2">
                {{ t('auth.resetSuccess') }}
            </div>
            <div v-else>
                <ButtonWithProcess :isProcessing="loading" :buttonName="t('auth.resetPassword')" class="w-full" />
            </div>
        </form>
        <div class="mt-6 flex justify-center">
            <NuxtLink class="link" to="/sign-in">{{ t('auth.backToSignIn') }}</NuxtLink>
        </div>
    </div>
</template>

<script setup>
import { appConfig } from '#shared/config';
import { enums } from '#shared/enums';

if (!appConfig.auth.enableEmailPassword) {
    navigateTo('/');
}

definePageMeta({
    layout: 'empty',
});

const { t } = useNuxtApp().$language;
const { resetPassword } = useAuth();
const { showToast } = useToast();
const route = useRoute();

const password = ref('');
const confirmPassword = ref('');
const loading = ref(false);
const success = ref(false);
const token = ref('');

const errors = ref({
    new: '',
    confirm: '',
});

onMounted(() => {
    token.value = route.query.token || '';

    if (!token.value) {
        navigateTo('/');
    }
});

const validate = () => {
    errors.value.new = '';
    errors.value.confirm = '';

    if (password.value && !appConfig.auth.password.pattern.test(password.value)) {
        errors.value.new = t('auth.passwordHint');
        return false;
    }

    if (confirmPassword.value && !appConfig.auth.password.pattern.test(confirmPassword.value)) {
        errors.value.confirm = t('auth.passwordHint');
        return false;
    }

    if (password.value && confirmPassword.value && password.value !== confirmPassword.value) {
        errors.value.confirm = t('auth.passwordsNoMatch');
        return false;
    }

    return true;
};

const handleReset = async () => {
    success.value = false;

    if (!validate()) return;

    loading.value = true;
    try {
        const response = await resetPassword({ token: token.value, newPassword: password.value });
        if (response?.success) {
            success.value = true;
        } else {
            showToast(t('auth.resetFail'), enums.toastAlertType.error);
        }
    } catch {
        showToast(t('auth.resetFail'), enums.toastAlertType.error);
    } finally {
        loading.value = false;
    }
};
</script>
