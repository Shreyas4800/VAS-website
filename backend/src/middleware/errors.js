class AppError extends Error {
  constructor(statusCode, message, code, details) {
    super(message);
    this.statusCode = statusCode;
    this.code = code || 'REQUEST_FAILED';
    this.details = details;
  }
}

function notFound(req, res, next) {
  next(new AppError(404, `Route ${req.method} ${req.originalUrl} was not found`, 'NOT_FOUND'));
}

function errorHandler(error, req, res, next) {
  let statusCode = error.statusCode || (error.name === 'ValidationError' ? 400 : 500);
  let message = error.message || 'An unexpected error occurred';
  let code = error.code || 'INTERNAL_ERROR';

  if (error.code === 11000) {
    statusCode = 409;
    message = 'A record with that value already exists';
    code = 'DUPLICATE_RECORD';
  }

  if (error.name === 'CastError') {
    message = 'The requested record does not exist';
    code = 'INVALID_ID';
  }

  if (statusCode >= 500) {
    console.error(`[${req.method} ${req.originalUrl}]`, error.message);
    message = 'An unexpected server error occurred';
  }

  if (res.headersSent) return next(error);
  const payload = { error: { code, message } };
  if (error.details) payload.error.details = error.details;
  return res.status(statusCode).json(payload);
}

module.exports = { AppError, notFound, errorHandler };
