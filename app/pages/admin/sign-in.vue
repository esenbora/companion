<template>
    <div class="card bg-base-100 mx-auto my-20 max-w-lg p-8">
        <nav class="mb-8 flex items-center justify-between">
            <NuxtLink to="/" class="btn btn-ghost btn-sm md:btn-md p-0">
                <IconDisplay name="arrowLeft" class="mr-2" />
                {{ t('common.home') }}
            </NuxtLink>
            <SwitchLanguage dropdownAlign="left" />
        </nav>
        <h1 class="mb-6 text-center text-2xl font-bold">{{ t('auth.adminSignIn') }}</h1>
        <form validate @submit.prevent="handleSignIn">
            <div class="mb-4">
                <label class="label">{{ t('auth.email') }}</label>
                <input v-model="email" type="email" class="input w-full" required autocomplete="username" />
            </div>
            <div class="mb-4">
                <label class="label">{{ t('auth.password') }}</label>
                <input v-model="password" type="password" class="input w-full" required autocomplete="current-password" />
            </div>
            <div v-if="appConfig.captcha.enable" class="mb-4">
                <Captcha ref="captchaRef" v-model="captchaToken" />
            </div>
            <ButtonWithProcess :isProcessing="loading" :buttonName="t('auth.signIn')" class="w-full" />
        </form>
    </div>
</template>

<script setup>
import { appConfig } from '#shared/config';
import { enums } from '#shared/enums';

definePageMeta({
    layout: 'empty',
});

const { signIn, loggedIn, user } = useAuth();
const { showToast } = useToast();
const { t } = useNuxtApp().$language;

if (loggedIn.value) {
    if (user.value?.role === enums.userRole.admin) {
        navigateTo('/admin');
    } else {
        navigateTo('/');
    }
}

const email = ref('');
const password = ref('');
const captchaToken = ref(null);
const captchaRef = ref();
const loading = ref(false);

const handleSignIn = async () => {
    if (loading.value) return;

    loading.value = true;
    try {
        const requestBody = {
            email: email.value,
            password: password.value,
            captchaToken: captchaToken.value,
            callbackURL: '/admin',
        };
        const response = await signIn(requestBody);
        if (response?.success) {
            showToast(t('auth.signInSuccess'), enums.toastAlertType.success);
            await navigateTo('/admin');
        } else {
            if (appConfig.captcha.enable) {
                captchaRef.value?.reset();
            }
            showToast(t('auth.invalid'), enums.toastAlertType.error);
        }
    } catch {
        showToast(t('auth.invalid'), enums.toastAlertType.error);
    } finally {
        loading.value = false;
    }
};
</script>
