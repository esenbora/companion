<template>
    <div class="max-w-2xl">
        <div class="mb-3">
            <Breadcrumbs :items="[{ label: t('pages.admin.users.title'), to: '/admin/users' }, { label: t('pages.admin.users.create.title') }]" />
        </div>

        <div class="mb-4 flex items-center justify-between gap-3">
            <h1 class="text-2xl font-semibold">
                {{ t('pages.admin.users.create.title') }}
            </h1>
        </div>

        <form validate class="space-y-4" @submit.prevent="submit">
            <div class="flex flex-col gap-2">
                <label class="label-text">{{ t('pages.admin.users.create.name') }}</label>
                <input v-model="name" class="input" type="text" required />
            </div>
            <div class="flex flex-col gap-2">
                <label class="label-text">{{ t('pages.admin.users.create.email') }}</label>
                <input v-model="email" class="input" type="email" required />
            </div>
            <div class="flex flex-col gap-2">
                <label class="label">{{ t('pages.admin.users.create.password') }}</label>
                <input
                    v-model="password"
                    class="input"
                    type="password"
                    autocomplete="new-password"
                    :minlength="appConfig.auth.password.minLength"
                    :maxlength="appConfig.auth.password.maxLength"
                    required />
            </div>
            <div class="flex gap-2">
                <ButtonWithProcess :isProcessing="saving" :buttonName="t('pages.admin.users.create.submit')" />
            </div>
        </form>
    </div>
</template>

<script setup>
import { appConfig } from '#shared/config';
import { enums } from '#shared/enums';

definePageMeta({
    layout: 'admin',
    requireAuth: true,
});

const { t } = useNuxtApp().$language;
const { showToast } = useToast();
const { createAdminUser } = useAuth();

const name = ref('');
const email = ref('');
const password = ref('');
const saving = ref(false);

const submit = async () => {
    if (saving.value) return;
    saving.value = true;
    try {
        const payload = {
            email: email.value,
            name: name.value,
            password: password.value,
            role: enums.userRole.admin,
        };

        const response = await createAdminUser(payload);
        if (response?.success) {
            showToast(t('common.saved'), enums.toastAlertType.success);
            await navigateTo('/admin/users');
        } else {
            showToast(t('error.somethingWrong'), enums.toastAlertType.error);
        }
    } catch {
        showToast(t('error.somethingWrong'), enums.toastAlertType.error);
    } finally {
        saving.value = false;
    }
};
</script>
