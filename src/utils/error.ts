import type { AxiosError } from 'axios';
import type { ApiErrorPayload } from '@/Interfaces/api';

export class AppError extends Error {
  code?: string | number;
  details?: unknown;
  constructor(message: string, code?: string | number, details?: unknown) {
    super(message);
    this.name = 'AppError';
    this.code = code;
    this.details = details;
  }
}

export function handleAxiosError(error: AxiosError<ApiErrorPayload>): AppError {
  const message =
    error.response?.data?.message ||
    error.message ||
    'Ocurrió un error de red';
  return new AppError(message, error.response?.status, error.response?.data);
}
