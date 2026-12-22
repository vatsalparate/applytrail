// Errors we throw on purpose. The error handler turns them into clean JSON responses.
export class AppError extends Error {
  constructor(message, statusCode = 500, details) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
  }
}
