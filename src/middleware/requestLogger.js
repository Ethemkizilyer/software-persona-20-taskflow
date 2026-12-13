export function requestLogger(write = console.log) {
  return (req, _res, next) => {
    const timestamp = new Date().toISOString();
    write(`[${timestamp}] ${req.method} ${req.originalUrl}`);
    next();
  };
}
