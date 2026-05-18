'use client';

import { PublicLayout } from '@/components/layouts/public-layout';
import { BlogListingTemplate } from '@/components/blog';

export function PublicBlogsPage() {
  return (
    <PublicLayout>
      <BlogListingTemplate />
    </PublicLayout>
  );
}
