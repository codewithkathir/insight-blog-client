'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Clock, TrendingUp, Sparkles } from 'lucide-react';
import { blogsService } from '@/services/blogs.service';
import { resolveMediaUrl } from '@/lib/media-url';
import { ROUTES } from '@/constants/routes';
import type { Blog } from '@/types/api';
import { cn } from '@/lib/utils';

interface BlogPostListWidgetProps {
  variant: 'recent' | 'popular';
  limit?: number;
  className?: string;
}

export function BlogPostListWidget({ variant, limit = 5, className }: BlogPostListWidgetProps) {
  const [posts, setPosts] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    blogsService
      .list({
        status: 'published',
        limit,
        sortBy: variant === 'popular' ? 'view_count' : 'published_at',
        sortOrder: 'desc',
      })
      .then((res) => {
        if (res.data.data) setPosts(res.data.data);
      })
      .finally(() => setLoading(false));
  }, [variant, limit]);

  const Icon = variant === 'popular' ? TrendingUp : Sparkles;
  const title = variant === 'popular' ? 'Popular posts' : 'Recent posts';

  return (
    <div className={cn('rounded-xl border border-slate-200 bg-white p-5 shadow-sm', className)}>
      <div className="mb-4 flex items-center gap-2">
        <Icon className="h-4 w-4 text-blue-600" />
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-700">{title}</h3>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-14 animate-pulse rounded-lg bg-slate-100" />
          ))}
        </div>
      ) : posts.length === 0 ? (
        <p className="text-sm text-slate-500">No posts yet.</p>
      ) : (
        <ul className="space-y-3">
          {posts.map((post, i) => (
            <li key={post.id}>
              <Link
                href={ROUTES.PUBLIC_BLOG(post.slug)}
                className="group flex gap-3 rounded-lg p-2 transition-colors hover:bg-slate-50"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-sm font-bold text-blue-600">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 text-sm font-medium text-slate-900 group-hover:text-blue-700">
                    {post.title}
                  </p>
                  <p className="mt-0.5 flex items-center gap-2 text-xs text-slate-400">
                    {variant === 'popular' && (
                      <span>{post.view_count} views</span>
                    )}
                    {post.published_at && (
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {new Date(post.published_at).toLocaleDateString()}
                      </span>
                    )}
                  </p>
                </div>
                {post.featured_image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={resolveMediaUrl(post.featured_image)}
                    alt=""
                    className="h-12 w-12 shrink-0 rounded-md object-cover"
                  />
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
