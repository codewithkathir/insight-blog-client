'use client';

import { useCallback, useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import type { Blog, Category, PaginationMeta } from '@/types/api';
import { blogsService } from '@/services/blogs.service';
import { categoriesService } from '@/services/categories.service';
import { blogFromApi } from '@/lib/blog-display';
import { BlogCard } from '../blog-card';
import { Pagination } from '@/components/shared/pagination';
import { PageLoader } from '@/components/shared/loader';
import { EmptyState } from '@/components/shared/empty-state';
import { Input } from '@/components/ui/input';
import { handleApiError } from '@/utils/error-handler';
import { useDebounce } from '@/hooks/useDebounce';
import { BlogSidebar } from '../widgets/blog-sidebar';

const PAGE_SIZE = 9;

export function BlogListingTemplate() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>({ page: 1, limit: PAGE_SIZE, total: 0, totalPages: 0 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryId, setCategoryId] = useState<string | undefined>();
  const debouncedSearch = useDebounce(search, 400);

  const loadBlogs = useCallback(
    async (page: number) => {
      setLoading(true);
      try {
        const res = await blogsService.list({
          status: 'published',
          page,
          limit: PAGE_SIZE,
          search: debouncedSearch || undefined,
          category_id: categoryId,
          sortBy: 'published_at',
          sortOrder: 'desc',
        });
        if (res.data.data) setBlogs(res.data.data);
        if (res.data.meta) setMeta(res.data.meta);
      } catch (e) {
        handleApiError(e);
      } finally {
        setLoading(false);
      }
    },
    [debouncedSearch, categoryId]
  );

  useEffect(() => {
    categoriesService.list({ limit: 50 }).then((res) => {
      if (res.data.data) setCategories(res.data.data);
    });
  }, []);

  useEffect(() => {
    loadBlogs(1);
  }, [loadBlogs]);

  const featured = blogs[0];
  const rest = blogs.slice(1);

  return (
    <div className="bg-gradient-to-b from-blue-50/80 via-white to-slate-50">
      <section className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">Magazine</p>
          <h1 className="mt-2 max-w-2xl text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Stories, ideas & insights
          </h1>
          <p className="mt-4 max-w-xl text-lg text-slate-600">
            Curated articles on technology, product, and creativity — designed for comfortable reading.
          </p>
          <div className="relative mt-8 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              className="h-11 border-slate-200 bg-white pl-10 shadow-sm"
              placeholder="Search articles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="flex flex-col gap-10 lg:flex-row">
          <div className="min-w-0 flex-1">
            {loading ? (
              <PageLoader />
            ) : blogs.length === 0 ? (
              <EmptyState title="No articles found" description="Try a different search or category." />
            ) : (
              <>
                {featured && (
                  <div className="mb-10">
                    <BlogCard post={blogFromApi(featured)} variant="featured" />
                  </div>
                )}
                {rest.length > 0 && (
                  <div className="grid gap-6 sm:grid-cols-2">
                    {rest.map((blog) => (
                      <BlogCard key={blog.id} post={blogFromApi(blog)} />
                    ))}
                  </div>
                )}
                <Pagination meta={meta} onPageChange={(p) => loadBlogs(p)} />
              </>
            )}
          </div>

          <BlogSidebar
            categories={categories}
            categoryId={categoryId}
            onCategoryChange={setCategoryId}
          />
        </div>
      </div>
    </div>
  );
}
