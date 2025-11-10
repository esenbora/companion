<template>
    <div class="drawer md:drawer-open h-screen overflow-hidden">
        <input id="admin-drawer" type="checkbox" class="drawer-toggle" />
        <div class="drawer-content flex h-screen flex-col">
            <AdminNavbar ref="navbarRef" />
            <main class="min-w-0 flex-1 overflow-y-auto p-4 md:p-6">
                <slot />
            </main>
        </div>
        <div class="drawer-side">
            <label for="admin-drawer" class="drawer-overlay md:hidden" />
            <aside
                :class="[
                    'bg-base-300 border-base-300 h-full max-h-screen overflow-y-auto border-r transition-all duration-200',
                    navbarRef?.collapsed ? 'w-0' : 'w-80 md:w-72',
                ]">
                <AdminSidebar />
            </aside>
        </div>
    </div>
</template>

<script setup>
const navbarRef = ref();
</script>
