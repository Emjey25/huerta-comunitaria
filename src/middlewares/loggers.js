const loggersMiddleware = (req, res, next) => {
    const timestamp = new Date().toISOString();

    console.log(`${timestamp} - ${req.method} ${req.url}`);

    const start = Date.now();

    res.on('finish', () => {
        const duration = Date.now() - start;
        console.log(`${timestamp} - ${req.method} ${req.url} ${res.statusCode} ${duration}ms`);
    });
    next();
}

export default loggersMiddleware;