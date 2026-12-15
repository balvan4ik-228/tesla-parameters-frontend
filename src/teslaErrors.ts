import { isAxiosError } from 'axios';

export function teslaRequestError(error: unknown, fallback: string): string {
  if (typeof error === 'string') return error;
  if (isAxiosError<{ message?: string | string[] }>(error)) {
    const message = error.response?.data?.message;
    if (message) return Array.isArray(message) ? message.join(' ') : message;
    if (error.response?.status === 401) return 'Войди в аккаунт водителя ещё раз.';
    if (isTeslaBackendUnavailable(error)) return 'Сервер Tesla недоступен.';
    return fallback;
  }
  return error instanceof Error ? error.message : fallback;
}

export function isTeslaBackendUnavailable(error: unknown): boolean {
  if (!isAxiosError(error) || error.code === 'ERR_CANCELED') return false;
  return !error.response || [502, 503, 504].includes(error.response.status);
}
