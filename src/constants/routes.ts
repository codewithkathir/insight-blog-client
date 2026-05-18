export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  BLOGS: '/blogs',
  BLOG_NEW: '/blogs/new',
  BLOG_NEW_PREVIEW: '/blogs/new/preview',
  BLOG_EDIT: (id: string) => `/blogs/edit/${id}`,
  BLOG_EDIT_PREVIEW: (id: string) => `/blogs/edit/${id}/preview`,
  CATEGORIES: '/categories',
  TAGS: '/tags',
  USERS: '/users',
  COMMENTS: '/comments',
  SETTINGS: '/settings',
  ANALYTICS: '/analytics',
  PUBLIC_BLOGS: '/blogs',
  PUBLIC_BLOG: (slug: string) => `/blogs/${slug}`,
  PUBLIC_CATEGORY: (slug: string) => `/categories/${slug}`,
} as const;

export const ADMIN_ROLES = ['SUPER_ADMIN', 'ADMIN', 'EDITOR', 'WRITER'];

export const TOKEN_KEY = 'auth_token';
