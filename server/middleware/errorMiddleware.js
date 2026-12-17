const notFound = (req, res, next) => {
  const error = new Error(`Not found - ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

const errorHandler = (error, req, res, next) => {
  let statusCode = error.statusCode || (res.statusCode !== 200 ? res.statusCode : 500);
  let message = error.message || 'Something went wrong on the server';

  // Invalid MongoDB ObjectId -> CastError
  if (error.name === 'CastError') {
    statusCode = 400;
    message = `Invalid id format: ${error.value}`;
  }

  // Mongoose validation error -> collect field messages
  if (error.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(error.errors)
      .map((e) => e.message)
      .join('. ');
  }

  // Duplicate key
  if (error.code === 11000) {
    statusCode = 400;
    message = 'Duplicate field value entered';
  }

  console.error(error.message);
  res.status(statusCode).json({
    success: false,
    error: message,
  });
};

module.exports = { notFound, errorHandler };
