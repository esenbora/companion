import { toWebRequest } from 'h3';
import { useServerAuth } from '~~/server/auth';

export default defineEventHandler((event) => {
    const serverAuth = useServerAuth();
    return serverAuth.handler(toWebRequest(event));
});
