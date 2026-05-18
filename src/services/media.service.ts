import apiClient from './api/client';
import type { ApiResponse, Media, PaginationParams } from '@/types/api';

export const mediaService = {
  list: (params?: PaginationParams) =>
    apiClient.get<ApiResponse<Media[]>>('/media', { params }),

  getById: (id: string) => apiClient.get<ApiResponse<Media>>(`/media/${id}`),

  upload: (file: File, onProgress?: (pct: number) => void) => {
    const formData = new FormData();
    formData.append('image', file);
    return apiClient.post<ApiResponse<Media>>('/media/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress: (e) => {
        if (e.total && onProgress) {
          onProgress(Math.round((e.loaded * 100) / e.total));
        }
      },
    });
  },

  delete: (id: string) => apiClient.delete<ApiResponse<null>>(`/media/${id}`),
};
