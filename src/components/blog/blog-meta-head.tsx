'use client';

import { useEffect } from 'react';
import Script from 'next/script';
import type { BlogPostDisplay } from '@/lib/blog-display';
import { buildArticleSchema, resolveBlogMeta } from '@/lib/blog-schema';

interface BlogMetaHeadProps {
  post: BlogPostDisplay;
}

function upsertMeta(name: string, content: string, attr: 'name' | 'property' = 'name') {
  if (!content || typeof document === 'undefined') return;
  let el = document.querySelector(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  if (!href || typeof document === 'undefined') return;
  let el = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.rel = rel;
    document.head.appendChild(el);
  }
  el.href = href;
}

export function BlogMetaHead({ post }: BlogMetaHeadProps) {
  const meta = resolveBlogMeta(post);
  const schema = buildArticleSchema(post);
  const schemaId = `blog-schema-${post.slug || post.id || 'preview'}`;

  useEffect(() => {
    document.title = meta.title;

    upsertMeta('description', meta.description);
    if (meta.keywords.length) upsertMeta('keywords', meta.keywords.join(', '));
    upsertMeta('robots', meta.robots);

    upsertMeta('og:title', meta.title, 'property');
    upsertMeta('og:description', meta.description, 'property');
    upsertMeta('og:type', 'article', 'property');
    upsertMeta('og:url', meta.url, 'property');
    if (meta.image) upsertMeta('og:image', meta.image, 'property');

    upsertMeta('twitter:card', meta.twitterCard);
    upsertMeta('twitter:title', meta.title);
    upsertMeta('twitter:description', meta.description);
    if (meta.image) upsertMeta('twitter:image', meta.image);

    upsertLink('canonical', meta.url);
  }, [meta, post]);

  return (
    <Script
      id={schemaId}
      type="application/ld+json"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
