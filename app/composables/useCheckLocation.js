const isRestrictedLocation = ref(false);

export const useCheckLocation = () => {
    const getUserLocation = async () => {
        // Fetch only needed fields for efficiency
        const url = 'https://ipinfo.io/json?fields=country,region';
        return await $fetch(url, {
            server: false, // Client-side only to capture user's real IP
            default: () => null,
        });
    }

    const checkIsRestrictedLocation = async () => {
        const geoData = await getUserLocation();

        if (geoData && geoData?.ip) {
            const { country } = geoData;

            // Restricted countries (ISO 3166-1 alpha-2 codes)
            const restrictedCountries = ['UA', 'CU', 'IR', 'KP', 'SY']; // Ukraine, Cuba, Iran, North Korea, Syria

            if (restrictedCountries.includes(country)) {
                isRestrictedLocation.value = true;
            }
        }
    };

    return {
        isRestrictedLocation,
        checkIsRestrictedLocation,
    };
};
