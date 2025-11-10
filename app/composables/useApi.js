export const useApi = () => {
    const apiCall = async (url, requestBody = {}, method = 'GET', captchaToken = null) => {
        const upperMethod = method.toUpperCase();
        const options = {
            method: upperMethod,
            ...(upperMethod === 'GET' && requestBody ? { params: requestBody } : {}),
            ...(upperMethod !== 'GET' && requestBody ? { body: requestBody } : {}),
            headers: captchaToken ? { 'x-captcha-response': captchaToken } : {},
        };

        try {
            const data = await $fetch(url, options);
            return data;
        } catch (error) {
            return error;
        }
    };

    // PAYMENT
    const createStripeCheckout = async (body) => await apiCall('/api/stripe/create-checkout', body, 'POST');
    const getStripeCheckoutSession = async (sessionId) => await apiCall(`/api/stripe/session/${sessionId}`, {}, 'GET');
    const cancelStripeSubscription = async (subscriptionId) => await apiCall('/api/stripe/cancel-subscription', { subscriptionId }, 'POST');

    // AI
    const aiChat = async ({ messages, text, imageFile, responseFormat }) => {
        const formData = new FormData();
        if (messages) {
            formData.append('messages', JSON.stringify(messages));
        } else if (text || imageFile) {
            if (text) formData.append('text', text);
            if (imageFile) formData.append('image', imageFile);
        } else {
            throw new Error('Provide messages or at least one of text or imageFile');
        }

        // Optional: append response_format as JSON string for multipart
        if (responseFormat) {
            formData.append('response_format', JSON.stringify(responseFormat));
        }

        // For JSON payload alternative (e.g., if no file upload needed)
        // return await $fetch('/api/ai/chat', {
        //   method: 'POST',
        //   body: JSON.stringify({ messages, text, imageFile: imageFile ? await toBase64(imageFile) : undefined, response_format: responseFormat }),
        // });

        return await $fetch('/api/ai/chat', {
            method: 'POST',
            body: formData,
        });
    };

    // STORAGE
    const uploadStorageFile = async (file) => {
        const form = new FormData();
        form.append('file', file);
        return await apiCall('/api/storage/upload', form, 'POST');
    };

    const downloadStorageFile = async (filename) => await apiCall(`/api/storage/${encodeURIComponent(filename)}`, {}, 'GET');

    const deleteStorageFile = async (filename) => await apiCall(`/api/storage/${encodeURIComponent(filename)}`, {}, 'DELETE');

    // LEAD CAPTURE / WAITLIST
    const joinWaitlist = async (email, locale) => await apiCall('/api/waitlist/join', { email, locale }, 'POST');

    // ADMIN
    const getAdminUserStats = async () => await apiCall('/api/admin/stats');

    return {
        // PAYMENT
        createStripeCheckout,
        getStripeCheckoutSession,
        cancelStripeSubscription,
        // AI
        aiChat,
        // STORAGE
        uploadStorageFile,
        downloadStorageFile,
        deleteStorageFile,
        // LEAD CAPTURE / WAITLIST
        joinWaitlist,
        // ADMIN
        getAdminUserStats,
    };
};
