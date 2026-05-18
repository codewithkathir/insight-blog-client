import apiClient from './api/client';
import type { ApiResponse, Tag, PaginationParams } from '@/types/api';

export const tagsService = {
  list: (params?: PaginationParams) =>
    apiClient.get<ApiResponse<Tag[]>>('/tags', { params }),

  getById: (id: string) => apiClient.get<ApiResponse<Tag>>(`/tags/${id}`),

  create: (data: { name: string; slug?: string }) =>
    apiClient.post<ApiResponse<Tag>>('/tags', data),

  update: (id: string, data: Partial<{ name: string; slug?: string }>) =>
    apiClient.put<ApiResponse<Tag>>(`/tags/${id}`, data),

  delete: (id: string) =>
    apiClient.delete<ApiResponse<null>>(`/tags/${id}`),
};
