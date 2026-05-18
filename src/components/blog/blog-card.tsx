import Link from 'next/link';
import { ArrowUpRight, Clock } from 'lucide-react';
import type { BlogPostDisplay } from '@/lib/blog-display';
import { getDisplayDate } from '@/lib/blog-display';
import { resolveMediaUrl } from '@/lib/media-url';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/lib/utils';

interface BlogCardProps {
  post: BlogPostDisplay;
  variant?: 'default' | 'featured' | 'horizontal';
  className?: string;
}

export function BlogCard({ post, variant = 'default', className }: BlogCardProps) {
  const href = post.slug ? ROUTES.PUBLIC_BLOG(post.slug) : '#';
  const imageUrl = post.featured_image ? resolveMediaUrl(post.featured_image) : null;
  const category = post.categories?.[0];

  if (variant === 'featured') {
    return (
      <Link
        href={href}
        className={cn(
          'group relative block overflow-hidden rounded-2xl bg-slate-900 shadow-xl transition-transform hover:scale-[1.01]',
          className
        )}
      >
        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={imageUrl} alt={post.title} className="h-[360px] w-full object-cover opacity-90 transition-opacity group-hover:opacity-100 md:h-[420px]" />
        ) : (
          <div className="h-[360px] bg-gradient-to-br from-blue-600 to-blue-900 md:h-[420px]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          {category && (
            <span className="mb-3 inline-block rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
              {category.name}
            </span>
          )}
          <h2 className="text-2xl font-bold text-white md:text-4xl">{post.title}</h2>
          {post.excerpt && (
            <p className="mt-3 line-clamp-2 max-w-2xl text-slate-200">{post.excerpt}</p>
          )}
          <div className="mt-4 flex items-center gap-4 text-sm text-slate-300">
            <span>{getDisplayDate(post)}</span>
            {post.reading_time_minutes && (
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {post.reading_time_minutes} min
              </span>
            )}
          </div>
        </div>
      </Link>
    );
  }

  if (variant === 'horizontal') {
    return (
      <Link
        href={href}
        className={cn(
          'group flex gap-5 overflow-hidden rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md',
          className
        )}
      >
        <div className="relative h-28 w-36 shrink-0 overflow-hidden rounded-lg bg-slate-100 md:h-32 md:w-44">
          {imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={imageUrl} alt={post.title} className="h-full w-full object-cover transition-transform group-hover:scale-105" />
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 text-blue-300">
              <span className="text-3xl font-bold">AI</span>
            </div>
          )}
        </div>
        <div className="flex min-w-0 flex-1 flex-col justify-center">
          {category && (
            <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">{category.name}</span>
          )}
          <h3 className="mt-1 line-clamp-2 text-lg font-semibold text-slate-900 group-hover:text-blue-700">
            {post.title}
          </h3>
          {post.excerpt && <p className="mt-1 line-clamp-2 text-sm text-slate-500">{post.excerpt}</p>}
          <p className="mt-2 text-xs text-slate-400">{getDisplayDate(post)}</p>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className={cn(
        'group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg',
        className
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl}
            alt={post.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50">
            <span className="text-4xl font-bold text-blue-200">AI</span>
          </div>
        )}
        <span className="absolute right-3 top-3 rounded-full bg-white/90 p-1.5 opacity-0 shadow transition-opacity group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4 text-blue-600" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        {category && (
          <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">{category.name}</span>
        )}
        <h3 className="mt-2 line-clamp-2 text-lg font-semibold text-slate-900 group-hover:text-blue-700">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm text-slate-500">
          {post.excerpt || 'Read the full story...'}
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-400">
          <span>{getDisplayDate(post)}</span>
          {post.reading_time_minutes && (
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {post.reading_time_minutes} min
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
