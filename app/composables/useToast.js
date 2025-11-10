const visible = ref(false);
const message = ref('');
const alertType = ref('alert-info');

const showToast = (msg, type = 'info', duration = 5000) => {
    message.value = msg;
    alertType.value = 'alert-' + type;
    visible.value = true;
    setTimeout(() => {
        visible.value = false;
    }, duration);
};

export const useToast = () => ({ visible, message, alertType, showToast });
