'use client';

import { useAppSelector } from '@/store/hooks';
import { BlogsListPage } from '@/modules/blogs/blogs-list-page';
import { PublicBlogsPage } from '@/modules/blogs/public-blogs-page';
import { PageLoader } from '@/components/shared/loader';

export default function BlogsPage() {
  const { isAuthenticated, isLoading } = useAppSelector((s) => s.auth);

  if (isLoading) return <PageLoader />;

  if (isAuthenticated) return <BlogsListPage />;

  return <PublicBlogsPage />;
}
