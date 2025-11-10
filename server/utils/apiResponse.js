export function apiSuccess(data = null, message = null) {
    return {
        success: true,
        data,
        message,
    };
}

export function apiError(message = 'An error occurred.', data = null) {
    return {
        success: false,
        data,
        message,
    };
}
