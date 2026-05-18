import { AxiosError } from 'axios';
import { toast } from 'sonner';
import type { ApiResponse } from '@/types/api';

export function getErrorMessage(error: unknown): string {
  if (error instanceof AxiosError) {
    const data = error.response?.data as ApiResponse | undefined;
    if (data?.message) return data.message;
    if (error.response?.status === 401) return 'Session expired. Please login again.';
    if (error.response?.status === 403) return 'You do not have permission.';
    if (error.response?.status === 404) return 'Resource not found.';
    if (error.response?.status === 500) return 'Server error. Please try again.';
    if (!error.response) return 'Network error. Check your connection.';
    return error.message;
  }
  if (error instanceof Error) return error.message;
  return 'Something went wrong';
}

export function handleApiError(error: unknown, silent = false): string {
  const message = getErrorMessage(error);
  if (!silent) toast.error(message);
  return message;
}

export function getValidationErrors(error: unknown): Record<string, string> {
  if (error instanceof AxiosError) {
    const data = error.response?.data as ApiResponse | undefined;
    if (data?.errors?.length) {
      return data.errors.reduce(
        (acc, e) => {
          if (e.field) acc[e.field] = e.message;
          return acc;
        },
        {} as Record<string, string>
      );
    }
  }
  return {};
}
