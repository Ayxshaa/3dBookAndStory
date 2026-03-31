/**
 * Error handling utilities
 */

export class LuminaError extends Error {
  constructor(
    public code: string,
    message: string,
    public details?: Record<string, any>
  ) {
    super(message);
    this.name = 'LuminaError';
  }
}

export class FileUploadError extends LuminaError {
  constructor(message: string, details?: Record<string, any>) {
    super('FILE_UPLOAD_ERROR', message, details);
    this.name = 'FileUploadError';
  }
}

export class TransformationError extends LuminaError {
  constructor(message: string, details?: Record<string, any>) {
    super('TRANSFORMATION_ERROR', message, details);
    this.name = 'TransformationError';
  }
}

export class ApiError extends LuminaError {
  constructor(
    public statusCode: number,
    message: string,
    details?: Record<string, any>
  ) {
    super('API_ERROR', message, details);
    this.name = 'ApiError';
  }
}

export function getErrorMessage(error: unknown): string {
  if (error instanceof LuminaError) {
    return error.message;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return 'An unexpected error occurred';
}
