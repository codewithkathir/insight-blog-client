import apiClient from './api/client';
import type { ApiResponse, Comment, PaginationParams } from '@/types/api';

export const commentsService = {
  getByBlog: (blogId: string, params?: PaginationParams) =>
    apiClient.get<ApiResponse<Comment[]>>(`/comments/blog/${blogId}`, { params }),

  create: (data: {
    blog_id: string;
    content: string;
    author_name?: string;
    author_email?: string;
    parent_id?: string;
  }) => apiClient.post<ApiResponse<Comment>>('/comments', data),

  update: (id: string, data: { content: string }) =>
    apiClient.put<ApiResponse<Comment>>(`/comments/${id}`, data),

  delete: (id: string) =>
    apiClient.delete<ApiResponse<null>>(`/comments/${id}`),

  updateStatus: (id: string, status: string) =>
    apiClient.patch<ApiResponse<Comment>>(`/comments/${id}/status`, { status }),
};
