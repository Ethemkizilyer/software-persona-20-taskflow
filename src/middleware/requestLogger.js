export function requestLogger(write = console.log) {
  return (req, res, next) => {
    const startedAt = process.hrtime.bigint();
    res.on("finish", () => {
      const elapsedMs = Number(process.hrtime.bigint() - startedAt) / 1_000_000;
      const timestamp = new Date().toISOString();
      const path = `${req.baseUrl}${req.path}`.replace(/\/$/, "") || "/";
      write(`[${timestamp}] ${req.method} ${path} ${res.statusCode} ${elapsedMs.toFixed(1)}ms`);
    });
    next();
  };
}
