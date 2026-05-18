'use client';

import { useEffect, useState } from 'react';
import type { Blog } from '@/types/api';
import { blogsService } from '@/services/blogs.service';
import { blogFromApi } from '@/lib/blog-display';
import { BlogCard } from './blog-card';

interface BlogRelatedPostsProps {
  excludeId?: string;
  categoryId?: string;
}

export function BlogRelatedPosts({ excludeId, categoryId }: BlogRelatedPostsProps) {
  const [posts, setPosts] = useState<Blog[]>([]);

  useEffect(() => {
    blogsService
      .list({
        status: 'published',
        limit: 4,
        category_id: categoryId,
        sortBy: 'published_at',
        sortOrder: 'desc',
      })
      .then((res) => {
        if (res.data.data) {
          setPosts(res.data.data.filter((b) => b.id !== excludeId).slice(0, 3));
        }
      })
      .catch(() => setPosts([]));
  }, [excludeId, categoryId]);

  if (posts.length === 0) return null;

  return (
    <section className="mt-16 border-t border-slate-200 pt-12">
      <h2 className="mb-6 text-2xl font-bold text-slate-900">Related articles</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((blog) => (
          <BlogCard key={blog.id} post={blogFromApi(blog)} />
        ))}
      </div>
    </section>
  );
}
