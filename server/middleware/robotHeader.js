import { defineEventHandler, setHeader } from 'h3';

export default defineEventHandler((event) => {
    const status = event.node.res.statusCode;
    if (status >= 400) {
        setHeader(event, 'X-Robots-Tag', 'noindex, nofollow, noimageindex');
    }
});
