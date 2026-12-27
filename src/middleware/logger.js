function logger(req, res, next) {
  const start = Date.now();

  res.on('finish', () => {
    const ms = Date.now() - start;
    const shortId = req.id.slice(0, 8);
    console.log(
      `[${new Date().toISOString()}] ${shortId} ${req.method} ${req.originalUrl} ${res.statusCode} - ${ms}ms`
    );
  });

  next();
}

module.exports = logger;