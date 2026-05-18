'use client';

import type { BlogPostDisplay } from '@/lib/blog-display';
import { BlogPostHero } from '../blog-post-hero';
import { BlogPostHeader } from '../blog-post-header';
import { BlogPostBody } from '../blog-post-body';
import { BlogAuthorCard } from '../blog-author-card';
import { BlogMetaHead } from '../blog-meta-head';
import { BlogMetaPreviewCard } from '../blog-meta-preview-card';
import { BlogRelatedPosts } from '../blog-related-posts';
import { BlogPostListWidget } from '../widgets/blog-post-list-widget';
import { NewsletterForm } from '../widgets/newsletter-form';
import { cn } from '@/lib/utils';

interface BlogDetailTemplateProps {
  post: BlogPostDisplay;
  showRelated?: boolean;
  className?: string;
}

export function BlogDetailTemplate({
  post,
  showRelated = true,
  className,
}: BlogDetailTemplateProps) {
  const categoryId = post.categories?.[0]?.id;

  return (
    <article className={cn('mx-auto max-w-7xl px-4 py-8 md:py-12', className)}>
      <BlogMetaHead post={post} />
      <BlogPostHero src={post.featured_image} alt={post.title} variant="cinematic" />

      <div className="mx-auto max-w-4xl">
        <BlogPostHeader post={post} />
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_280px]">
        <div className="min-w-0">
          <BlogPostBody content={post.content} />
          {post.isPreview && <BlogMetaPreviewCard post={post} />}
        </div>

        <aside className="space-y-6">
          <BlogPostListWidget variant="recent" limit={4} />
          <BlogPostListWidget variant="popular" limit={4} />
          <NewsletterForm />
          {post.author && <BlogAuthorCard author={post.author} />}
          {post.tags && post.tags.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Tags</p>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((t) => (
                  <span
                    key={t.slug || t.name}
                    className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
                  >
                    #{t.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>

      {showRelated && !post.isPreview && post.id && (
        <BlogRelatedPosts excludeId={post.id} categoryId={categoryId} />
      )}
    </article>
  );
}
