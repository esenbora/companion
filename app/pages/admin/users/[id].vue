<template>
    <div class="max-w-2xl">
        <div class="mb-3">
            <Breadcrumbs
                :items="[{ label: t('pages.admin.users.title'), to: '/admin/users' }, { label: form.name || t('pages.admin.users.edit.title') }]" />
        </div>
        <div class="mb-4 flex items-center justify-between gap-3">
            <h1 class="text-2xl font-semibold">
                {{ t('pages.admin.users.edit.title') }}
            </h1>
        </div>
        <div v-if="loading" class="flex justify-center">
            <Skeleton skeletonType="card" />
        </div>
        <form v-else class="space-y-5" @submit.prevent="save">
            <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div class="flex flex-col gap-2">
                    <label class="label">{{ t('pages.admin.users.edit.name') }}</label>
                    <input class="input" :value="form.name || '—'" disabled />
                </div>
                <div class="flex flex-col gap-2">
                    <label class="label">{{ t('pages.admin.users.edit.email') }}</label>
                    <input class="input" :value="form.email" disabled />
                </div>
            </div>
            <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div class="flex flex-col gap-2">
                    <label class="label">{{ t('pages.admin.users.edit.role') }}</label>
                    <select v-model="form.role" class="select select-bordered" :disabled="form.role === enums.userRole.admin">
                        <option :value="enums.userRole.user">{{ t('userRole.user') }}</option>
                        <option :value="enums.userRole.admin">{{ t('userRole.admin') }}</option>
                    </select>
                </div>
                <div class="flex flex-col gap-2">
                    <label class="label">{{ t('pages.admin.users.edit.status') }}</label>
                    <select v-model="form.banned" class="select select-bordered">
                        <option :value="false">{{ t('userStatus.active') }}</option>
                        <option :value="true">{{ t('userStatus.banned') }}</option>
                    </select>
                </div>
            </div>
            <div class="bg-base-200 rounded-lg p-4 text-sm">
                <div class="opacity-80">
                    <span class="font-medium">{{ t('pages.admin.users.edit.created') }}: </span>
                    <span> {{ form.createdAt ? d(form.createdAt, 'long') : '-' }}</span>
                </div>
                <div class="mt-1 opacity-80">
                    <span class="font-medium">{{ t('pages.admin.users.edit.updated') }}: </span>
                    <span> {{ form.updatedAt ? d(form.updatedAt, 'long') : '-' }}</span>
                </div>
            </div>
            <div class="mt-4 flex flex-col gap-2 md:flex-row md:justify-end">
                <ButtonWithProcess :isProcessing="saving" :buttonName="t('common.save')" />
            </div>
        </form>

        <div v-if="form.role === enums.userRole.admin && form.id != user.id" class="bg-base-200 mt-8 space-y-3 rounded-lg p-4">
            <h3 class="font-semibold">{{ t('pages.admin.users.edit.setAdminPassword') }}</h3>
            <p class="text-sm opacity-70">{{ t('pages.admin.users.edit.setAdminPasswordDescription') }}</p>
            <div class="mt-8 flex flex-col gap-2">
                <label class="label">{{ t('pages.admin.users.edit.newPassword') }}</label>
                <input
                    v-model="new_pw"
                    type="password"
                    class="input"
                    autocomplete="new-password"
                    :minlength="appConfig.auth.password.minLength"
                    :maxlength="appConfig.auth.password.maxLength"
                    required />
            </div>
            <div class="flex gap-2">
                <ButtonWithProcess
                    class="btn btn-warning"
                    :savingPw="saving"
                    :buttonName="t('pages.admin.users.edit.setPassword')"
                    :disabled="savingPw || !new_pw || new_pw.length < 8"
                    @clicked="setAdminPassword" />
            </div>
        </div>
    </div>
</template>
<script setup>
import { appConfig } from '#shared/config';
import { enums } from '#shared/enums';

definePageMeta({
    layout: 'admin',
    requireAuth: true,
});

const route = useRoute();
const { d, t } = useNuxtApp().$language;
const { showToast } = useToast();
const { getUserById, updateUser, updateAdminUserPassword, user } = useAuth();
const { setSeo } = useSeo();

watchEffect(() => {
    setSeo({
        pageTitle: t('pages.admin.users.edit.title'),
        pageDescription: t('pages.admin.users.edit.description'),
    });
});

const loading = ref(true);
const saving = ref(false);
const savingPw = ref(false);

const new_pw = ref('');
const userId = ref(route.params.id);

const form = reactive({
    id: '',
    name: '',
    email: '',
    role: enums.userRole.user,
    banned: false,
    createdAt: null,
    updatedAt: null,
});

const loadUser = async () => {
    if (!userId.value) {
        navigateTo('/admin/users');
        return;
    }

    loading.value = true;
    try {
        const response = await getUserById(userId.value);
        if (response?.success) {
            const u = response.data;

            Object.assign(form, {
                id: u.id,
                name: u.name || '',
                email: u.email,
                role: u.role,
                banned: u.banned,
                createdAt: u.createdAt,
                updatedAt: u.updatedAt,
            });
        } else {
            showToast(t('auth.userNotFound'), enums.toastAlertType.error);
            await navigateTo('/admin/users');
        }
    } catch {
        showToast(t('error.somethingWrong'), enums.toastAlertType.error);
        await navigateTo('/admin/users');
    } finally {
        loading.value = false;
    }
};

const save = async () => {
    if (saving.value) return;
    saving.value = true;
    try {
        const response = await updateUser(form.id, form.role, form.banned);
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

const setAdminPassword = async () => {
    if (new_pw.value.length < 8) return;
    try {
        savingPw.value = true;
        const response = await updateAdminUserPassword(form.id, new_pw.value);
        if (response?.success) {
            new_pw.value = '';
            showToast(t('pages.admin.users.edit.setPasswordSuccess'), enums.toastAlertType.success);
        } else {
            showToast(t('error.somethingWrong'), enums.toastAlertType.error);
        }
    } catch {
        showToast(t('error.somethingWrong'), enums.toastAlertType.error);
    } finally {
        savingPw.value = false;
    }
};

onMounted(loadUser);
</script>
