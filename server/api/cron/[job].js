export default defineEventHandler(async (event) => {
    // 1. Security check
    const secret = event.req.headers['x-cron-secret'] || event.node.req.headers['x-cron-secret'];
    const { cronSecret } = useRuntimeConfig();

    if (!cronSecret) {
        throw createError({ statusCode: 500, statusMessage: 'Cron is not configured on the server.' });
    }

    if (secret !== cronSecret) {
        throw createError({ statusCode: 401, statusMessage: 'Unauthorized' });
    }

    // 2. Get job name from URL
    const jobName = event.context.params.job;

    // 3. Validate jobName to prevent path traversal attacks!
    if (!/^[a-zA-Z0-9_-]+$/.test(jobName)) {
        throw createError({ statusCode: 400, statusMessage: 'Invalid job name' });
    }

    // 4. Try to dynamically import the job function
    let jobModule;
    try {
        jobModule = await import(`~~/server/jobs/${jobName}.js`);
    } catch {
        throw createError({ statusCode: 404, statusMessage: `Job '${jobName}' not found` });
    }

    // 5. Check that the job function exists and is callable
    const jobFn = jobModule[jobName];
    if (typeof jobFn !== 'function') {
        throw createError({ statusCode: 500, statusMessage: `Job function '${jobName}' not exported` });
    }

    // 6. Run the job
    await jobFn();

    return { ok: true, job: jobName, ran: new Date().toISOString() };
});
