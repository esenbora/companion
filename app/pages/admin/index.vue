<template>
    <div class="mx-auto max-w-screen-2xl">
        <div class="mb-6 flex items-center justify-between gap-3">
            <h1 class="text-2xl font-semibold">{{ t('pages.admin.title') }}</h1>
        </div>

        <div v-if="loading" class="flex items-center justify-center">
            <Skeleton skeletonType="card" />
        </div>
        <div v-else class="flex flex-col gap-6">
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div v-for="item in statItems" :key="item.key" class="bg-base-200 stat rounded-lg p-4">
                    <div class="stat-title">{{ t(`pages.admin.dashboardItems.${item.key}.label`) }}</div>
                    <div class="stat-value">{{ stats[item.key] || '-' }}</div>
                    <div class="stat-desc whitespace-pre-wrap">{{ t(`pages.admin.dashboardItems.${item.key}.desc`) }}</div>
                </div>
            </div>
            <div class="bg-base-200 flex items-center justify-between gap-2 rounded-lg p-4">
                <div>
                    <p class="font-medium">{{ t('pages.admin.dashboardItems.billing.label') }}</p>
                    <p class="text-sm opacity-70">{{ t('pages.admin.dashboardItems.billing.desc') }}</p>
                </div>
                <NuxtLink class="btn btn-outline" to="https://dashboard.stripe.com/" target="_blank">
                    {{ t('pages.admin.dashboardItems.billing.btn') }}
                </NuxtLink>
            </div>
        </div>
    </div>
</template>

<script setup>
import { enums } from '#shared/enums';

definePageMeta({
    layout: 'admin',
    requireAuth: true,
});

const { getAdminUserStats } = useApi();
const { t } = useNuxtApp().$language;
const { showToast } = useToast();

const stats = reactive({
    totalUsers: 0,
    admins: 0,
    members: 0,
    signUps7d: 0,
});

const statItems = [{ key: 'totalUsers' }, { key: 'admins' }, { key: 'members' }, { key: 'signUps7d' }];

const loading = ref(true);

const fetchStats = async () => {
    try {
        loading.value = true;
        const response = await getAdminUserStats();
        if (response.success && response.data) {
            Object.assign(stats, response.data);
        } else {
            showToast(t('error.somethingWrong'), enums.toastAlertType.error);
        }
    } catch {
        showToast(t('error.somethingWrong'), enums.toastAlertType.error);
    } finally {
        loading.value = false;
    }
};

onMounted(fetchStats);
</script>
