import apiClient from './api/client';
import type { ApiResponse, Blog, PaginationParams } from '@/types/api';

export interface BlogInput {
  title: string;
  slug?: string;
  content: string;
  excerpt?: string;
  featured_image?: string;
  status?: string;
  seo_title?: string;
  seo_description?: string;
  seo_keywords?: string;
  meta_robots?: string;
  canonical_url?: string;
  og_title?: string;
  og_description?: string;
  og_image?: string;
  twitter_card?: string;
  schema_type?: string;
  schema_json?: Record<string, unknown>;
  category_ids?: string[];
  tag_ids?: string[];
}

export const blogsService = {
  list: (params?: PaginationParams) =>
    apiClient.get<ApiResponse<Blog[]>>('/blogs', { params }),

  getById: (id: string) => apiClient.get<ApiResponse<Blog>>(`/blogs/${id}`),

  getBySlug: (slug: string) =>
    apiClient.get<ApiResponse<Blog>>(`/blogs/slug/${slug}`),

  create: (data: BlogInput) => apiClient.post<ApiResponse<Blog>>('/blogs', data),

  update: (id: string, data: Partial<BlogInput>) =>
    apiClient.put<ApiResponse<Blog>>(`/blogs/${id}`, data),

  delete: (id: string) => apiClient.delete<ApiResponse<null>>(`/blogs/${id}`),

  updateStatus: (id: string, status: string) =>
    apiClient.patch<ApiResponse<Blog>>(`/blogs/${id}/status`, { status }),

  duplicate: (id: string) =>
    apiClient.post<ApiResponse<Blog>>(`/blogs/${id}/duplicate`),
};
