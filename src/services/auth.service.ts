import apiClient from './api/client';
import type { ApiResponse, AuthData, User } from '@/types/api';

export const authService = {
  login: (email: string, password: string) =>
    apiClient.post<ApiResponse<AuthData>>('/auth/login', { email, password }),

  register: (data: { name: string; email: string; password: string }) =>
    apiClient.post<ApiResponse<AuthData>>('/auth/register', data),

  logout: () => apiClient.post<ApiResponse<null>>('/auth/logout'),

  me: () => apiClient.get<ApiResponse<User>>('/auth/me'),

  changePassword: (currentPassword: string, newPassword: string) =>
    apiClient.post<ApiResponse<null>>('/auth/change-password', {
      currentPassword,
      newPassword,
    }),
};
