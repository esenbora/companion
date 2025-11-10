import { adminClient, magicLinkClient } from 'better-auth/client/plugins';
import { createAuthClient } from 'better-auth/vue';
import { appConfig } from '~~/shared/config';

export const useAuth = () => {
    const { public: pub } = useRuntimeConfig();
    const headers = import.meta.server ? useRequestHeaders() : undefined;
    const authClient = createAuthClient({
        baseURL: pub.baseUrl,
        fetchOptions: { headers },
        plugins: [adminClient(), magicLinkClient()],
    });
    const session = useState('auth:session', () => null);
    const user = useState('auth:user', () => null);
    const sessionFetching = import.meta.server ? ref(false) : useState('auth:sessionFetching', () => false);
    const accounts = useState('auth:accounts', () => []);

    const authResponse = (data = null, error = null) => (error ? { success: false, error } : { success: true, data });

    const getUserSession = async () => {
        if (sessionFetching.value) return;
        sessionFetching.value = true;

        try {
            const { data } = await authClient.getSession();
            session.value = data?.session || null;

            const userDefaults = {
                image: null,
                role: null,
                banReason: null,
                banned: null,
                banExpires: null,
                stripeCustomerId: null,
                subscriptionId: null,
                plan: null,
                subscriptionStatus: null,
                subscriptionEndsAt: null,
            };
            user.value = data?.user ? Object.assign({}, userDefaults, data?.user) : null;
        } finally {
            sessionFetching.value = false;
        }
    };

    if (import.meta.client) {
        authClient.$store.listen('$sessionSignal', async (signal) => {
            if (!signal) return;

            await getUserSession();
        });
    }

    // USER
    const signIn = async ({ email, password, captchaToken = null, callbackURL = appConfig.auth.redirectAfterSignIn }) => {
        const { data, error } = await authClient.signIn.email({
            email,
            password,
            callbackURL,
            ...(captchaToken ? { fetchOptions: { headers: { 'x-captcha-response': captchaToken } } } : {}),
        });

        return authResponse(data, error);
    };

    const signUp = async ({ email, password, name, captchaToken = null }) => {
        const { currentLocale } = useNuxtApp().$language;
        const { data, error } = await authClient.signUp.email({
            email,
            password,
            name,
            callbackURL: `${pub.baseUrl}${appConfig.auth.redirectAfterSignIn}?locale=${encodeURIComponent(currentLocale.value)}`,
            ...(captchaToken ? { fetchOptions: { headers: { 'x-captcha-response': captchaToken } } } : {}),
        });
        return authResponse(data, error);
    };

    const forgotPassword = async ({ email, captchaToken = null }) => {
        const { currentLocale } = useNuxtApp().$language;
        const { data, error } = await authClient.forgetPassword({
            email,
            redirectTo: `${pub.baseUrl}/reset-password?locale=${encodeURIComponent(currentLocale.value)}`,
            ...(captchaToken ? { fetchOptions: { headers: { 'x-captcha-response': captchaToken } } } : {}),
        });
        return authResponse(data, error);
    };

    const resetPassword = async ({ token, newPassword }) => {
        const { data, error } = await authClient.resetPassword({ token, newPassword });
        return authResponse(data, error);
    };

    const sendVerificationEmail = async (email) => {
        const { currentLocale } = useNuxtApp().$language;
        const { data, error } = await authClient.sendVerificationEmail({
            email,
            callbackURL: `${pub.baseUrl}${appConfig.auth.redirectAfterSignIn}?locale=${encodeURIComponent(currentLocale.value)}`,
        });
        return authResponse(data, error);
    };

    const signOut = async (redirectTo = '/') => {
        const { data, error } = await authClient.signOut({
            fetchOptions: {
                onSuccess: async () => {
                    session.value = null;
                    user.value = null;
                    accounts.value = [];
                    await reloadNuxtApp({ path: redirectTo });
                },
            },
        });

        return authResponse(data, error);
    };

    const changePassword = async ({ currentPassword, newPassword }) => {
        const { data, error } = await authClient.changePassword({ currentPassword, newPassword, revokeOtherSessions: true });
        return authResponse(data, error);
    };

    const signInWithOAuth = (provider) => authClient.signIn.social({ provider });

    const sendMagicLink = async (email) => {
        const { currentLocale } = useNuxtApp().$language;

        const { data, error } = await authClient.signIn.magicLink({
            email,
            callbackURL: `${pub.baseUrl}${appConfig.auth.redirectAfterSignIn}?locale=${encodeURIComponent(currentLocale.value)}`,
        });
        return authResponse(data, error);
    };

    const updateProfile = async (newUserData) => {
        const { data, error } = await authClient.updateUser(newUserData);
        return authResponse(data, error);
    };

    // ADMIN
    const getUsers = async ({ currentPage = 1, pageSize = 10, search = '' } = {}) => {
        const { data, error } = await authClient.admin.listUsers({
            query: {
                offset: (currentPage - 1) * pageSize,
                limit: pageSize,
                searchValue: search,
                searchField: search ? 'name' : undefined,
                searchOperator: 'contains',
            },
        });
        return authResponse(data, error);
    };

    const getUserById = async (userId) => {
        const { data, error } = await authClient.admin.listUsers({
            query: {
                filterField: 'id',
                filterOperator: 'eq',
                filterValue: userId,
                limit: 1,
                offset: 0,
            },
        });

        return authResponse(data.users.length > 0 ? data.users[0] : null, error);
    };

    const updateUser = async (userId, role, isBanned) => {
        // 1. Set role
        const { error: roleError } = await authClient.admin.setRole({
            userId,
            role,
        });

        if (roleError) {
            return { success: false };
        }

        // 2. Ban or unban user as needed
        const b = isBanned ? await authClient.admin.banUser({ userId, banReason: 'Banned' }) : await authClient.admin.unbanUser({ userId });

        if (b.error) {
            return { success: false };
        }

        return { success: true };
    };

    const updateAdminUserPassword = async (userId, newPassword) => {
        const { data, error } = await authClient.admin.setUserPassword({
            userId,
            newPassword,
        });
        return authResponse(data, error);
    };

    const createAdminUser = async ({ email, password, name, role }) => {
        const { data, error } = await authClient.admin.createUser({
            email,
            password,
            name,
            role,
        });
        return authResponse(data, error);
    };

    // Utils
    const loadAccounts = async () => {
        if (!session.value) {
            accounts.value = [];
            return;
        }

        if (!accounts.value.length) {
            const { data: accountsData } = await authClient.listAccounts();
            accounts.value = accountsData || [];
        }
    };

    const onlyCredentials = computed(async () => {
        await loadAccounts();
        const accs = accounts.value;
        return accs.length === 1 && accs[0].provider === 'credential';
    });

    return {
        // Session/user state
        user,
        session,
        getUserSession,
        loggedIn: computed(() => !!session.value),

        // Auth flows
        signIn,
        signUp,
        forgotPassword,
        resetPassword,
        sendVerificationEmail,
        signOut,
        changePassword,
        signInWithOAuth,
        sendMagicLink,

        // Profile
        updateProfile,

        // Admin
        getUsers,
        getUserById,
        updateUser,
        updateAdminUserPassword,
        createAdminUser,

        // Utils
        onlyCredentials,

        // Errors map
        authErrorCodes: authClient.$ERROR_CODES,
    };
};
