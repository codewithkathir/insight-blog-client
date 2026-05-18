import { z } from 'zod';
import type { BlogInput } from '@/services/blogs.service';

export const blogFormSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  slug: z.string().optional(),
  content: z.string().refine((html) => {
    const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    return text.length > 0;
  }, 'Content is required'),
  excerpt: z.string().optional(),
  featured_image: z.string().optional(),
  status: z.enum(['draft', 'published', 'archived']),
  seo_title: z.string().optional(),
  seo_description: z.string().optional(),
  seo_keywords: z.string().optional(),
  meta_robots: z.string().optional(),
  canonical_url: z.string().optional(),
  og_title: z.string().optional(),
  og_description: z.string().optional(),
  og_image: z.string().optional(),
  twitter_card: z.string().optional(),
  schema_type: z.string().optional(),
  schema_json: z.string().optional(),
  category_ids: z.array(z.string()).optional(),
  tag_ids: z.array(z.string()).optional(),
});

export type BlogFormData = z.infer<typeof blogFormSchema>;

export function slugifyTitle(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function buildBlogApiPayload(data: BlogFormData): BlogInput | null {
  let schemaJson: Record<string, unknown> | undefined;
  if (data.schema_json?.trim()) {
    try {
      schemaJson = JSON.parse(data.schema_json) as Record<string, unknown>;
    } catch {
      return null;
    }
  }

  const { schema_json: _raw, ...rest } = data;

  return {
    ...rest,
    slug: data.slug?.trim() || undefined,
    excerpt: data.excerpt?.trim() || undefined,
    featured_image: data.featured_image?.trim() || undefined,
    canonical_url: data.canonical_url?.trim() || undefined,
    og_title: data.og_title?.trim() || undefined,
    og_description: data.og_description?.trim() || undefined,
    og_image: data.og_image?.trim() || undefined,
    seo_title: data.seo_title?.trim() || undefined,
    seo_description: data.seo_description?.trim() || undefined,
    seo_keywords: data.seo_keywords?.trim() || undefined,
    schema_json: schemaJson,
  };
}

export const blogFormDefaults: BlogFormData = {
  title: '',
  slug: '',
  content: '',
  excerpt: '',
  featured_image: '',
  status: 'draft',
  seo_title: '',
  seo_description: '',
  seo_keywords: '',
  meta_robots: 'index,follow',
  canonical_url: '',
  og_title: '',
  og_description: '',
  og_image: '',
  twitter_card: 'summary_large_image',
  schema_type: 'BlogPosting',
  schema_json: '',
  category_ids: [],
  tag_ids: [],
};
