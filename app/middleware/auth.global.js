import { enums } from '#shared/enums';

export default defineNuxtRouteMiddleware(async (to) => {
    const { getUserSession, loggedIn, user } = useAuth();
    await getUserSession();

    const path = to.path;
    const isAdminArea = path.startsWith('/admin');
    const adminSignIn = '/admin/sign-in';
    const userSignIn = '/sign-in';
    const requiresAuth = to.meta?.requireAuth === true;

    // ---- Guests ----
    if (!loggedIn.value) {
        // Admin area: allow ONLY /admin/sign-in
        if (isAdminArea && path !== adminSignIn) {
            return navigateTo(adminSignIn);
        }
        // Non-admin pages that explicitly require auth
        if (requiresAuth && path !== userSignIn) {
            return navigateTo(userSignIn);
        }
        return; // guest on non-admin routes -> allowed
    }

    const isAdmin = user.value?.role === enums.userRole.admin;

    // Logged-in admin visiting the admin sign-in page -> send to admin home
    if (isAdmin && path === adminSignIn) {
        return navigateTo('/admin');
    }

    // Non-admin trying to access admin -> send home (or /403)
    if (!isAdmin && isAdminArea) {
        return navigateTo('/');
    }

    // Keep admins inside admin area
    if (isAdmin && !isAdminArea) {
        return navigateTo('/admin');
    }
});
