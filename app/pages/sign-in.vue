<template>
    <div class="card bg-base-100 mx-auto my-20 max-w-lg p-8">
        <nav class="mb-8 flex items-center justify-between">
            <NuxtLink to="/" class="btn btn-ghost btn-sm md:btn-md p-0">
                <IconDisplay name="arrowLeft" class="mr-2" />
                {{ t('common.home') }}
            </NuxtLink>
            <SwitchLanguage dropdownAlign="left" />
        </nav>
        <h1 class="mb-6 text-center text-2xl font-bold">{{ t('auth.signIn') }}</h1>
        <div v-show="appConfig.auth.oauthProviders" class="my-4 flex flex-col justify-center gap-2">
            <button
                v-for="oauthItem in appConfig.auth.oauthProviders"
                :key="oauthItem"
                class="btn btn-outline flex w-full items-center justify-center gap-2"
                @click="signInWithOAuth(oauthItem)">
                <IconDisplay :name="oauthItem" class="h-5 w-5" />
                {{ t('auth.signInOauth', { provider: oauthItem.charAt(0).toUpperCase() + oauthItem.slice(1) }) }}
            </button>
        </div>
        <div v-show="appConfig.auth.enableMagicLinkSignIn" class="divider my-4">{{ t('auth.or') }}</div>
        <form v-show="appConfig.auth.enableMagicLinkSignIn" validate @submit.prevent="handleMagicLink">
            <div class="mb-2">
                <label class="label">{{ t('auth.magicEmail') }}</label>
                <input v-model="magicLinkEmail" type="email" class="input w-full" required />
            </div>
            <ButtonWithProcess :isProcessing="loading" :buttonName="t('auth.magicSignIn')" class="w-full" />
        </form>
        <div v-show="appConfig.auth.enableEmailPassword" class="divider my-4">{{ t('auth.or') }}</div>
        <form v-show="appConfig.auth.enableEmailPassword" validate @submit.prevent="handleSignIn">
            <div class="mb-4">
                <label class="label">{{ t('auth.email') }}</label>
                <input v-model="email" type="email" class="input w-full" required autocomplete="username" />
            </div>
            <div class="mb-4">
                <div class="flex justify-between">
                    <label class="label">{{ t('auth.password') }}</label>
                    <NuxtLink class="link link-accent link-hover text-sm" to="/forgot-password">{{ t('auth.forgotPassword') }}</NuxtLink>
                </div>
                <input v-model="password" type="password" class="input w-full" autocomplete="current-password" required />
            </div>
            <div v-if="appConfig.captcha.enable" class="mb-4">
                <Captcha ref="captchaRef" v-model="captchaToken" />
            </div>
            <ButtonWithProcess
                :isProcessing="loading"
                :disabled="appConfig.captcha.enable && !captchaToken"
                :buttonName="t('auth.signIn')"
                class="w-full" />
        </form>
        <div v-show="appConfig.auth.enableEmailPassword" class="mt-10 flex flex-wrap justify-center">
            <NuxtLink class="link" to="/sign-up">{{ t('auth.noAccount') }}</NuxtLink>
        </div>
        <Modal
            v-model:showModal="showEmailVerifyModal"
            :title="t('auth.emailNotVerified')"
            :description="t('auth.emailNotVerifiedDesc')"
            :confirmText="t('auth.sendEmail')"
            :closeText="t('common.cancel')"
            @confirm="handleResendEmail" />
    </div>
</template>

<script setup>
import { appConfig } from '#shared/config';
import { enums } from '#shared/enums';

definePageMeta({
    layout: 'empty',
});

const { authErrorCodes, sendMagicLink, sendVerificationEmail, signIn, signInWithOAuth } = useAuth();
const { showToast } = useToast();
const { t } = useNuxtApp().$language;

const email = ref('');
const magicLinkEmail = ref('');
const password = ref('');
const captchaToken = ref(null);
const captchaRef = ref();
const loading = ref(false);
const showEmailVerifyModal = ref(false);

const handleSignIn = async () => {
    loading.value = true;
    const requestBody = {
        email: email.value,
        password: password.value,
        captchaToken: captchaToken.value,
    };
    const response = await signIn(requestBody);
    if (response?.success) {
        showToast(t('auth.signInSuccess'), enums.toastAlertType.success);
        await navigateTo(appConfig.auth.redirectAfterSignIn);
    } else {
        if (appConfig.captcha.enable) {
            captchaRef.value?.reset();
        }

        if (response.error) {
            if (response.error.code === authErrorCodes.EMAIL_NOT_VERIFIED) {
                showEmailVerifyModal.value = true;
            } else {
                showToast(t('auth.invalid'), enums.toastAlertType.error);
            }
        } else {
            showToast(t('auth.invalid'), enums.toastAlertType.error);
        }
    }

    loading.value = false;
};

const handleMagicLink = async () => {
    loading.value = true;
    const response = await sendMagicLink(magicLinkEmail.value);
    if (response?.success) {
        showToast(t('auth.magicLinkSent'), enums.toastAlertType.success);
    } else {
        showToast(t('auth.magicLinkFail'), enums.toastAlertType.error);
    }
    loading.value = false;
};

const handleResendEmail = async () => {
    loading.value = true;
    const response = await sendVerificationEmail(email.value);
    if (response?.success) {
        showToast(t('auth.sendEmailSuccess'), enums.toastAlertType.success);
    } else {
        showToast(t('auth.sendEmailError'), enums.toastAlertType.error);
    }
    loading.value = false;
};
</script>
