// Centralized error handler to avoid crashing the app
export default (err, req, res, next) => {
  const status = err.status || err.statusCode || 500;
  const message = err.message || "Internal Server Error";
  const errors = err.errors || undefined;

  res.status(status).json({
    success: false,
    message,
    ...(errors ? { errors } : {}),
  });
};
