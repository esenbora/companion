<template>
    <div class="mx-auto">
        <div class="mb-4">
            <div class="mb-4 flex items-center justify-between gap-3">
                <h1 class="text-2xl font-semibold">
                    {{ t('pages.admin.users.title') }}
                </h1>
                <NuxtLink class="btn btn-primary btn-sm md:btn-md" to="/admin/users/create">
                    {{ t('pages.admin.users.create.title') }}
                </NuxtLink>
            </div>

            <div class="flex max-w-xs items-center gap-2">
                <input v-model="search" class="input w-full" type="text" :placeholder="t('pages.admin.users.searchPlaceholder')" />
                <button class="btn btn-primary" @click="fetchUsers(1)">
                    <IconDisplay name="search" class="h-5! w-5! fill-current" /> {{ t('pages.admin.users.searchButton') }}
                </button>
            </div>
        </div>
        <div v-if="loading" class="flex items-center justify-center">
            <Skeleton skeletonType="card" />
        </div>
        <div v-else-if="!loading && users.length">
            <div class="overflow-x-auto">
                <table class="table-zebra table w-full">
                    <thead>
                        <tr>
                            <th>{{ t('pages.admin.users.table.name') }}</th>
                            <th>{{ t('pages.admin.users.table.email') }}</th>
                            <th>{{ t('pages.admin.users.table.role') }}</th>
                            <th>{{ t('pages.admin.users.table.status') }}</th>
                            <th>{{ t('pages.admin.users.table.plan') }}</th>
                            <th>{{ t('pages.admin.users.table.subscription') }}</th>
                            <th>{{ t('pages.admin.users.table.created') }}</th>
                            <th>{{ t('pages.admin.users.table.updated') }}</th>
                            <th>{{ t('pages.admin.users.table.action') }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="item in users" :key="item.id">
                            <td class="whitespace-nowrap">{{ item.name || '-' }}</td>
                            <td class="whitespace-nowrap">{{ item.email }}</td>
                            <td>{{ t(`userRole.${item.role}`) || '-' }}</td>
                            <td>
                                <span
                                    class="badge"
                                    :class="{
                                        'badge-success': !item.banned,
                                        'badge-error': item.banned,
                                    }">
                                    {{ t(`userStatus.${!item.banned ? 'active' : 'banned'}`) || '-' }}
                                </span>
                            </td>
                            <td>{{ item.plan || '-' }}</td>
                            <td>
                                <span
                                    class="badge"
                                    :class="{
                                        'badge-success': item.subscriptionStatus === enums.subscriptionStatus.active,
                                        'badge-error': item.subscriptionStatus === enums.subscriptionStatus.canceled,
                                        'badge-warning': item.subscriptionStatus === enums.subscriptionStatus.pastDue,
                                    }">
                                    {{ item.subscriptionStatus ? t(`subscriptionStatus.${item.subscriptionStatus}`) : '-' }}
                                </span>
                            </td>
                            <td>{{ item.createdAt ? d(item.createdAt, 'long') : '-' }}</td>
                            <td>{{ item.updatedAt ? d(item.updatedAt, 'long') : '-' }}</td>
                            <td>
                                <NuxtLink class="btn btn-xs btn-primary" :to="`/admin/users/${item.id}`">
                                    {{ t('pages.admin.users.table.edit') }}
                                </NuxtLink>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div class="join mt-10 flex justify-center">
                <button class="join-item btn" :disabled="page === 1" @click="prevPage">«</button>
                <button class="join-item btn">{{ t('pages.admin.users.pagination', { page, totalPages }) }}</button>
                <button class="join-item btn" :disabled="page === totalPages" @click="nextPage">»</button>
            </div>
        </div>
        <div v-else>
            <NoData />
        </div>
    </div>
</template>

<script setup>
import { enums } from '#shared/enums';

definePageMeta({
    layout: 'admin',
    requireAuth: true,
});

const users = ref([]);
const total = ref(0);
const page = ref(1);
const pageSize = ref(10);
const search = ref('');
const loading = ref(true);

const { getUsers } = useAuth();
const { showToast } = useToast();
const { d, t } = useNuxtApp().$language;

const totalPages = computed(() => Math.ceil(total.value / pageSize.value) || 1);

const prevPage = () => {
    if (page.value > 1) fetchUsers(page.value - 1);
};

const nextPage = () => {
    if (page.value < totalPages.value) fetchUsers(page.value + 1);
};

const fetchUsers = async (newPage = page.value) => {
    loading.value = true;
    try {
        page.value = newPage;
        const body = {
            page: page.value,
            pageSize: pageSize.value,
            search: search.value,
        };

        const response = await getUsers(body);
        if (response.success) {
            users.value = response.data?.users || [];
            total.value = response.data?.totalUsers || 0;
        } else {
            showToast(t('error.somethingWrong'), enums.toastAlertType.error);
        }
    } catch {
        users.value = [];
        total.value = 0;
        showToast(t('error.somethingWrong'), enums.toastAlertType.error);
    } finally {
        loading.value = false;
    }
};

onMounted(() => {
    fetchUsers(1);
});
</script>
