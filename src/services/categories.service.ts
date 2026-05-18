import apiClient from './api/client';
import type { ApiResponse, Category, PaginationParams } from '@/types/api';

export const categoriesService = {
  list: (params?: PaginationParams) =>
    apiClient.get<ApiResponse<Category[]>>('/categories', { params }),

  getById: (id: string) =>
    apiClient.get<ApiResponse<Category>>(`/categories/${id}`),

  create: (data: { name: string; slug?: string; description?: string; parent_id?: string }) =>
    apiClient.post<ApiResponse<Category>>('/categories', data),

  update: (id: string, data: Partial<{ name: string; slug?: string; description?: string }>) =>
    apiClient.put<ApiResponse<Category>>(`/categories/${id}`, data),

  delete: (id: string) =>
    apiClient.delete<ApiResponse<null>>(`/categories/${id}`),
};
