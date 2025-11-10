import forgotPassword from './forgotPassword';
import magicLink from './magicLink';
import verifyEmail from './verifyEmail';
import waitlistNotification from './waitlistNotification';
import waitlistConfirmation from './waitlistConfirmation';
// add new templates here…

const TEMPLATES = {
    forgotPassword,
    magicLink,
    verifyEmail,
    waitlistNotification,
    waitlistConfirmation,
};

export function getEmailTemplate(name) {
    return TEMPLATES[name] ?? null;
}
