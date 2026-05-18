import apiClient from './api/client';
import type { ApiResponse, PaginationParams, User } from '@/types/api';

export const usersService = {
  list: (params?: PaginationParams) =>
    apiClient.get<ApiResponse<User[]>>('/users', { params }),

  getById: (id: string) => apiClient.get<ApiResponse<User>>(`/users/${id}`),

  create: (data: {
    name: string;
    email: string;
    password: string;
    role?: string;
    status?: string;
  }) => apiClient.post<ApiResponse<User>>('/users', data),

  update: (id: string, data: Partial<{ name: string; email: string; password?: string; role?: string }>) =>
    apiClient.put<ApiResponse<User>>(`/users/${id}`, data),

  delete: (id: string) => apiClient.delete<ApiResponse<null>>(`/users/${id}`),

  updateStatus: (id: string, status: string) =>
    apiClient.patch<ApiResponse<User>>(`/users/${id}/status`, { status }),

  updateRole: (id: string, role: string) =>
    apiClient.patch<ApiResponse<User>>(`/users/${id}/role`, { role }),
};
