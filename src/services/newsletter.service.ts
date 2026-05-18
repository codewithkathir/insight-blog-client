import apiClient from './api/client';
import type { ApiResponse } from '@/types/api';

export const newsletterService = {
  subscribe: (data: { email: string; name?: string; source?: string }) =>
    apiClient.post<ApiResponse<{ email: string }>>('/newsletter/subscribe', data),
};
