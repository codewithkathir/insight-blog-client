'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { PublicLayout } from '@/components/layouts/public-layout';
import { Button } from '@/components/ui/button';
import { BlogCard } from '@/components/blog/blog-card';
import { BlogPostListWidget } from '@/components/blog/widgets/blog-post-list-widget';
import { NewsletterForm } from '@/components/blog/widgets/newsletter-form';
import { blogsService } from '@/services/blogs.service';
import { blogFromApi } from '@/lib/blog-display';
import { ROUTES } from '@/constants/routes';
import type { Blog } from '@/types/api';
import { ArrowRight } from 'lucide-react';

export default function HomePage() {
  const [featured, setFeatured] = useState<Blog[]>([]);

  useEffect(() => {
    blogsService
      .list({ status: 'published', limit: 3, sortBy: 'published_at', sortOrder: 'desc' })
      .then((res) => {
        if (res.data.data) setFeatured(res.data.data);
      });
  }, []);

  return (
    <PublicLayout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-blue-800 text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-40" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 md:py-28">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-200">AI Blog Platform</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
            Stories that inform, inspire, and grow with you
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-blue-100">
            Discover curated articles on technology, product, and creativity — with a premium reading
            experience built for modern publishers.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button size="lg" className="bg-white text-blue-700 hover:bg-blue-50" asChild>
              <Link href={ROUTES.PUBLIC_BLOGS}>
                Explore all articles
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10" asChild>
              <Link href={ROUTES.LOGIN}>Write for us</Link>
            </Button>
          </div>
          <div className="mt-10">
            <NewsletterForm variant="hero" />
          </div>
        </div>
      </section>

      {/* Featured */}
      {featured.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-16">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Latest stories</h2>
              <p className="mt-1 text-slate-500">Fresh from our editorial team</p>
            </div>
            <Link href={ROUTES.PUBLIC_BLOGS} className="text-sm font-medium text-blue-600 hover:underline">
              View all →
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {featured[0] && (
              <div className="md:col-span-2">
                <BlogCard post={blogFromApi(featured[0])} variant="featured" />
              </div>
            )}
            <div className="space-y-6">
              {featured.slice(1, 3).map((b) => (
                <BlogCard key={b.id} post={blogFromApi(b)} variant="horizontal" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Sidebar-style row on home */}
      <section className="border-t border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-3">
          <BlogPostListWidget variant="recent" limit={4} />
          <BlogPostListWidget variant="popular" limit={4} />
          <NewsletterForm />
        </div>
      </section>
    </PublicLayout>
  );
}
