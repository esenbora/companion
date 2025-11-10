<template>
    <div class="card bg-base-100 mx-auto my-20 max-w-lg p-8">
        <nav class="mb-8 flex items-center justify-between">
            <NuxtLink to="/" class="btn btn-ghost btn-sm md:btn-md p-0">
                <IconDisplay name="arrowLeft" class="mr-2" />
                {{ t('common.home') }}
            </NuxtLink>
            <SwitchLanguage dropdownAlign="left" />
        </nav>
        <h1 class="mb-6 text-center text-2xl font-bold">{{ t('auth.forgotPassword') }}</h1>
        <form validate @submit.prevent="handleForgot">
            <div class="mb-4">
                <label class="label" for="email">{{ t('auth.email') }}</label>
                <input id="email" v-model="email" class="input w-full" type="email" required :disabled="success" />
            </div>
            <div v-if="success" class="alert alert-success mb-2">
                {{ t('auth.forgotSent') }}
            </div>
            <div v-else>
                <div v-if="appConfig.captcha.enable" class="mb-4">
                    <Captcha ref="captchaRef" v-model="captchaToken" />
                </div>
                <ButtonWithProcess :isProcessing="loading" :buttonName="t('auth.sendResetLink')" class="w-full" />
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

const { forgotPassword } = useAuth();
const { showToast } = useToast();
const { t } = useNuxtApp().$language;

const email = ref('');
const captchaToken = ref(null);
const captchaRef = ref();
const loading = ref(false);
const success = ref(false);

const handleForgot = async () => {
    success.value = false;
    loading.value = true;
    try {
        const response = await forgotPassword({ email: email.value, captchaToken: captchaToken.value });
        if (response?.success) {
            success.value = true;
        } else {
            if (appConfig.captcha.enable) {
                captchaRef.value?.reset();
            }
            showToast(t('auth.forgotFail'), enums.toastAlertType.error);
        }
    } catch {
        if (appConfig.captcha.enable) {
            captchaRef.value?.reset();
        }
        showToast(t('auth.forgotFail'), enums.toastAlertType.error);
    } finally {
        loading.value = false;
    }
};
</script>
