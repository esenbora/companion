export const useSharedState = () =>
    useState('shared', () => ({
        loading: false,
    }));
