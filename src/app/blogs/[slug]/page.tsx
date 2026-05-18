'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { PublicLayout } from '@/components/layouts/public-layout';
import { PageLoader } from '@/components/shared/loader';
import { ErrorState } from '@/components/shared/error-state';
import { blogsService } from '@/services/blogs.service';
import { blogFromApi } from '@/lib/blog-display';
import { BlogDetailTemplate } from '@/components/blog';
import type { Blog } from '@/types/api';
import { handleApiError } from '@/utils/error-handler';

export default function BlogDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!slug) return;
    blogsService
      .getBySlug(slug)
      .then((res) => {
        if (res.data.data) setBlog(res.data.data);
      })
      .catch((e) => setError(handleApiError(e, true)))
      .finally(() => setLoading(false));
  }, [slug]);

  return (
    <PublicLayout>
      {loading && (
        <div className="px-4 py-12">
          <PageLoader />
        </div>
      )}
      {error && (
        <div className="px-4 py-12">
          <ErrorState message={error} />
        </div>
      )}
      {blog && <BlogDetailTemplate post={blogFromApi(blog)} />}
    </PublicLayout>
  );
}
