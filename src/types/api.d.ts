export interface ApiErrorPayload {
  message: string;
  code?: string | number;
  details?: unknown;
}