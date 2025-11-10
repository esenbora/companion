<template>
    <div class="card bg-base-100 mx-auto my-20 max-w-lg p-8">
        <nav class="mb-8 flex items-center justify-between">
            <NuxtLink to="/" class="btn btn-ghost btn-sm md:btn-md p-0">
                <IconDisplay name="arrowLeft" class="mr-2" />
                {{ t('common.home') }}
            </NuxtLink>
            <SwitchLanguage dropdownAlign="left" />
        </nav>
        <h1 class="mb-6 text-center text-2xl font-bold">{{ t('auth.signUp') }}</h1>
        <div v-show="appConfig.auth.oauthProviders" class="my-4 flex flex-col justify-center gap-2">
            <button
                v-for="oauthItem in appConfig.auth.oauthProviders"
                :key="oauthItem"
                class="btn btn-outline flex w-full items-center justify-center gap-2"
                @click="signInWithOAuth(oauthItem)">
                <IconDisplay :name="oauthItem" class="h-5 w-5" />
                {{ t('auth.signUpOauth', { provider: oauthItem.charAt(0).toUpperCase() + oauthItem.slice(1) }) }}
            </button>
        </div>
        <div v-show="appConfig.auth.oauthProviders" class="divider my-4">{{ t('auth.or') }}</div>
        <form v-show="appConfig.auth.enableEmailPassword" validate @submit.prevent="handleSignUp">
            <div class="mb-4">
                <label class="label">{{ t('auth.name') }}</label>
                <input v-model="name" class="input w-full" type="text" required />
            </div>
            <div class="mb-4">
                <label class="label">{{ t('auth.email') }}</label>
                <input v-model="email" class="input w-full" type="email" required />
            </div>
            <div class="mb-4">
                <label class="label">{{ t('auth.password') }}</label>
                <input
                    v-model="password"
                    class="input w-full"
                    type="password"
                    :minlength="appConfig.auth.password.minLength"
                    :maxlength="appConfig.auth.password.maxLength"
                    required />
                <span v-if="errors.new" class="text-error text-sm">
                    {{ errors.new }}
                </span>
            </div>
            <div v-if="appConfig.captcha.enable" class="mb-4">
                <Captcha ref="captchaRef" v-model="captchaToken" />
            </div>
            <ButtonWithProcess :isProcessing="loading" :buttonName="t('auth.signUp')" class="w-full" />
        </form>
        <div class="mt-6 flex justify-center">
            <NuxtLink class="link" to="/sign-in">{{ t('auth.haveAccount') }}</NuxtLink>
        </div>
    </div>
</template>

<script setup>
import { appConfig } from '#shared/config';
import { enums } from '#shared/enums';

definePageMeta({
    layout: 'empty',
});

const { signUp, signInWithOAuth } = useAuth();
const { showToast } = useToast();
const { t } = useNuxtApp().$language;

const name = ref('');
const email = ref('');
const password = ref('');
const captchaToken = ref(null);
const captchaRef = ref();
const loading = ref(false);
const errors = ref({
    new: '',
});

if (!appConfig.auth.enableEmailPassword) {
    navigateTo('/');
}

const validate = () => {
    errors.value.new = '';

    if (password.value && !appConfig.auth.password.pattern.test(password.value)) {
        errors.value.new = t('auth.passwordHint');
        return false;
    }

    return true;
};

const handleSignUp = async () => {
    if (!validate()) return;

    loading.value = true;
    try {
        const response = await signUp({ name: name.value, email: email.value, password: password.value, captchaToken: captchaToken.value });
        if (response?.success) {
            showToast(
                t(appConfig.auth.enableEmailVerification ? 'auth.signUpSuccessEmailVerify' : 'auth.signUpSuccess'),
                enums.toastAlertType.success
            );
            await navigateTo(appConfig.auth.redirectAfterSignIn);
        } else {
            showToast(t('auth.signUpFail'), enums.toastAlertType.error);
        }
    } catch {
        if (appConfig.captcha.enable) {
            captchaRef.value?.reset();
        }
        showToast(t('auth.signUpFail'), enums.toastAlertType.error);
    } finally {
        loading.value = false;
    }
};
</script>
