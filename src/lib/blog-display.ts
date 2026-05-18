import type { Blog, Category, Tag } from '@/types/api';
import type { BlogDraftPreview } from '@/lib/blog-draft-storage';

export interface BlogAuthorDisplay {
  id: string;
  name: string;
  avatar: string | null;
  bio?: string | null;
}

export interface BlogChip {
  id?: string;
  name: string;
  slug?: string;
}

export interface BlogPostDisplay {
  id?: string;
  title: string;
  slug?: string;
  content: string;
  excerpt?: string | null;
  featured_image?: string | null;
  status?: string;
  published_at?: string | null;
  created_at?: string | null;
  view_count?: number;
  categories?: BlogChip[];
  tags?: BlogChip[];
  author?: BlogAuthorDisplay | null;
  reading_time_minutes?: number;
  seo_title?: string | null;
  seo_description?: string | null;
  seo_keywords?: string | null;
  meta_robots?: string | null;
  canonical_url?: string | null;
  og_title?: string | null;
  og_description?: string | null;
  og_image?: string | null;
  twitter_card?: string | null;
  schema_type?: string | null;
  schema_json?: Record<string, unknown> | null;
  updated_at?: string | null;
  isPreview?: boolean;
}

export function computeReadingTimeMinutes(html: string): number {
  const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const words = text ? text.split(' ').length : 0;
  return Math.max(1, Math.ceil(words / 200));
}

export function formatBlogDate(date?: string | null): string {
  if (!date) return new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

export function blogFromApi(blog: Blog): BlogPostDisplay {
  return {
    id: blog.id,
    title: blog.title,
    slug: blog.slug,
    content: blog.content,
    excerpt: blog.excerpt,
    featured_image: blog.featured_image,
    status: blog.status,
    published_at: blog.published_at,
    created_at: blog.created_at,
    view_count: blog.view_count,
    categories: blog.categories?.map((c) => ({ id: c.id, name: c.name, slug: c.slug })),
    tags: blog.tags?.map((t) => ({ id: t.id, name: t.name, slug: t.slug })),
    author: blog.author
      ? { id: blog.author.id, name: blog.author.name, avatar: blog.author.avatar, bio: blog.author.bio }
      : null,
    reading_time_minutes: blog.reading_time_minutes ?? computeReadingTimeMinutes(blog.content),
    seo_title: blog.seo_title,
    seo_description: blog.seo_description,
    seo_keywords: blog.seo_keywords,
    meta_robots: blog.meta_robots,
    canonical_url: blog.canonical_url,
    og_title: blog.og_title,
    og_description: blog.og_description,
    og_image: blog.og_image,
    twitter_card: blog.twitter_card,
    schema_type: blog.schema_type,
    schema_json: blog.schema_json,
    updated_at: blog.updated_at,
    isPreview: false,
  };
}

export function blogFromDraft(draft: BlogDraftPreview): BlogPostDisplay {
  return {
    id: draft.blogId,
    title: draft.title,
    slug: draft.slug,
    content: draft.content,
    excerpt: draft.excerpt,
    featured_image: draft.featured_image,
    status: draft.status,
    published_at: null,
    created_at: new Date().toISOString(),
    view_count: 0,
    categories: draft.categoryNames?.map((name) => ({ name })),
    tags: draft.tagNames?.map((name) => ({ name })),
    author: draft.author,
    reading_time_minutes: computeReadingTimeMinutes(draft.content),
    seo_title: draft.seo_title,
    seo_description: draft.seo_description,
    seo_keywords: draft.seo_keywords,
    meta_robots: draft.meta_robots,
    canonical_url: draft.canonical_url,
    og_title: draft.og_title,
    og_description: draft.og_description,
    og_image: draft.og_image,
    twitter_card: draft.twitter_card,
    schema_type: draft.schema_type,
    schema_json:
      typeof draft.schema_json === 'string'
        ? (() => {
            try {
              return JSON.parse(draft.schema_json) as Record<string, unknown>;
            } catch {
              return null;
            }
          })()
        : draft.schema_json ?? null,
    isPreview: true,
  };
}

export function getDisplayDate(post: BlogPostDisplay): string {
  return formatBlogDate(post.published_at || post.created_at);
}
