import type { BlogPostDisplay } from '@/lib/blog-display';
import { resolveMediaUrl } from '@/lib/media-url';

export type SchemaType =
  | 'Article'
  | 'BlogPosting'
  | 'NewsArticle'
  | 'TechArticle'
  | 'WebPage';

export function getSiteUrl(): string {
  if (typeof window !== 'undefined') return window.location.origin;
  return process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3001';
}

export function buildBlogPostUrl(slug?: string): string {
  if (!slug) return getSiteUrl();
  return `${getSiteUrl()}/blogs/${slug}`;
}

/** Resolved Open Graph / Twitter values with fallbacks */
export function resolveBlogMeta(post: BlogPostDisplay) {
  const title = post.seo_title || post.og_title || post.title;
  const description = post.seo_description || post.og_description || post.excerpt || '';
  const image = resolveMediaUrl(post.og_image || post.featured_image);
  const url = post.canonical_url || buildBlogPostUrl(post.slug);
  const keywords = post.seo_keywords
    ? post.seo_keywords.split(',').map((k) => k.trim()).filter(Boolean)
    : [];

  return {
    title,
    description,
    image,
    url,
    keywords,
    robots: post.meta_robots || 'index,follow',
    twitterCard: post.twitter_card || 'summary_large_image',
    schemaType: (post.schema_type as SchemaType) || 'BlogPosting',
  };
}

/** Generate JSON-LD Article/BlogPosting schema */
export function buildArticleSchema(
  post: BlogPostDisplay,
  siteName = 'AI Blog'
): Record<string, unknown> {
  if (post.schema_json && typeof post.schema_json === 'object') {
    return post.schema_json;
  }

  const meta = resolveBlogMeta(post);
  const schemaType = meta.schemaType;

  return {
    '@context': 'https://schema.org',
    '@type': schemaType,
    headline: post.title,
    description: meta.description,
    image: meta.image ? [meta.image] : undefined,
    datePublished: post.published_at || post.created_at,
    dateModified: post.updated_at || post.published_at || post.created_at,
    author: post.author
      ? {
          '@type': 'Person',
          name: post.author.name,
          ...(post.author.avatar
            ? { image: resolveMediaUrl(post.author.avatar) }
            : {}),
        }
      : undefined,
    publisher: {
      '@type': 'Organization',
      name: siteName,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': meta.url,
    },
    keywords: meta.keywords.length ? meta.keywords.join(', ') : undefined,
    articleSection: post.categories?.[0]?.name,
  };
}

export function schemaToJsonString(schema: Record<string, unknown>): string {
  return JSON.stringify(schema, null, 2);
}
