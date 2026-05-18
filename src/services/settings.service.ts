import apiClient from './api/client';
import type { ApiResponse, SettingsMap } from '@/types/api';

export const settingsService = {
  getAll: () => apiClient.get<ApiResponse<SettingsMap>>('/settings'),

  update: (settings: { key: string; value: string; type?: string }[]) =>
    apiClient.put<ApiResponse<SettingsMap>>('/settings', { settings }),
};
