import { ZodError } from 'zod';
import mongoose from 'mongoose';
import { AppError } from '../utils/AppError.js';

export const notFound = (req, _res, next) => next(new AppError(`No route for ${req.method} ${req.originalUrl}`, 404));

// One place that maps every failure to the same JSON shape: { message, errors? }
// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, _req, res, _next) => {
  if (err instanceof ZodError) {
    const errors = err.issues.map((i) => ({ field: i.path.join('.') || 'body', message: i.message }));
    return res.status(400).json({ message: errors[0].message, errors });
  }
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ message: err.message, ...(err.details && { errors: err.details }) });
  }
  if (err instanceof mongoose.Error.CastError) {
    return res.status(400).json({ message: `Invalid ${err.path}` });
  }
  if (err.code === 11000) {
    return res.status(409).json({ message: 'That email is already registered' });
  }
  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    return res.status(401).json({ message: 'Your session has expired. Sign in again' });
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Request body is not valid JSON' });
  }

  console.error(err);
  res.status(500).json({ message: 'Something went wrong on our side' });
};
