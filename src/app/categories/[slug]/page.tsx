'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { PublicLayout } from '@/components/layouts/public-layout';
import { BlogCard } from '@/components/blog';
import { PageLoader } from '@/components/shared/loader';
import { EmptyState } from '@/components/shared/empty-state';
import { categoriesService } from '@/services/categories.service';
import { blogsService } from '@/services/blogs.service';
import { blogFromApi } from '@/lib/blog-display';
import { ROUTES } from '@/constants/routes';
import type { Category, Blog } from '@/types/api';
import { handleApiError } from '@/utils/error-handler';

export default function CategoryArchivePage() {
  const params = useParams();
  const slug = params.slug as string;
  const [category, setCategory] = useState<Category | null>(null);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    categoriesService
      .list({ limit: 100 })
      .then(async (res) => {
        const cats = res.data.data || [];
        const match = cats.find((c) => c.slug === slug);
        if (!match) {
          setLoading(false);
          return;
        }
        setCategory(match);
        const blogRes = await blogsService.list({
          status: 'published',
          category_id: match.id,
          limit: 20,
          sortBy: 'published_at',
          sortOrder: 'desc',
        });
        if (blogRes.data.data) setBlogs(blogRes.data.data);
      })
      .catch(handleApiError)
      .finally(() => setLoading(false));
  }, [slug]);

  return (
    <PublicLayout>
      <div className="mx-auto max-w-7xl px-4 py-12">
        <nav className="mb-6 text-sm text-slate-500">
          <Link href={ROUTES.PUBLIC_BLOGS} className="hover:text-blue-600">
            ← All articles
          </Link>
        </nav>
        <h1 className="text-3xl font-bold text-slate-900">
          {category ? category.name : 'Category'}
        </h1>
        {category?.description && (
          <p className="mt-2 max-w-2xl text-slate-600">{category.description}</p>
        )}
        <div className="mt-10">
          {loading ? (
            <PageLoader />
          ) : blogs.length === 0 ? (
            <EmptyState title="No articles in this category" />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {blogs.map((blog) => (
                <BlogCard key={blog.id} post={blogFromApi(blog)} />
              ))}
            </div>
          )}
        </div>
      </div>
    </PublicLayout>
  );
}
