import apiClient from './api/client';
import type { ApiResponse, DashboardAnalytics } from '@/types/api';

export const analyticsService = {
  dashboard: () =>
    apiClient.get<ApiResponse<DashboardAnalytics>>('/analytics/dashboard'),

  blogAnalytics: (id: string) =>
    apiClient.get<ApiResponse<unknown>>(`/analytics/blogs/${id}`),
};
