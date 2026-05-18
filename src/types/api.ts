export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  meta?: PaginationMeta;
  errors?: ApiError[];
}

export interface ApiError {
  field?: string;
  message: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  status?: string;
  category_id?: string;
  tag_id?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  avatar: string | null;
  bio: string | null;
  created_at: string;
  updated_at: string;
}

export interface AuthData {
  user: User;
  token: string;
}

export interface BlogAuthor {
  id: string;
  name: string;
  avatar: string | null;
  bio: string | null;
}

export interface Blog {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string | null;
  featured_image: string | null;
  status: 'draft' | 'published' | 'archived';
  seo_title: string | null;
  seo_description: string | null;
  seo_keywords: string | null;
  meta_robots: string | null;
  canonical_url: string | null;
  og_title: string | null;
  og_description: string | null;
  og_image: string | null;
  twitter_card: string | null;
  schema_type: string | null;
  schema_json: Record<string, unknown> | null;
  author_id: string;
  view_count: number;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  categories?: Category[];
  tags?: Tag[];
  author?: BlogAuthor | null;
  reading_time_minutes?: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  parent_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
  created_at: string;
  updated_at: string;
}

export interface Comment {
  id: string;
  blog_id: string;
  user_id: string | null;
  author_name: string | null;
  author_email: string | null;
  content: string;
  status: string;
  parent_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface Media {
  id: string;
  filename: string;
  original_name: string;
  mime_type: string;
  size: number;
  url: string;
  publicUrl?: string;
  uploaded_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface DashboardAnalytics {
  totalUsers: number;
  totalBlogs: number;
  totalComments: number;
  totalViews: number;
  blogsByStatus: { status: string; count: number }[];
  recentBlogs: Blog[];
}

export type SettingsMap = Record<string, string>;
