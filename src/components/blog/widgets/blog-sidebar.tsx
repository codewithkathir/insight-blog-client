'use client';

import { BlogPostListWidget } from './blog-post-list-widget';
import { NewsletterForm } from './newsletter-form';
import type { Category } from '@/types/api';
import { Button } from '@/components/ui/button';

interface BlogSidebarProps {
  categories: Category[];
  categoryId?: string;
  onCategoryChange: (id: string | undefined) => void;
}

export function BlogSidebar({ categories, categoryId, onCategoryChange }: BlogSidebarProps) {
  return (
    <aside className="w-full shrink-0 space-y-6 lg:w-80">
      <div className="sticky top-24 space-y-6">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Categories</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button
              type="button"
              size="sm"
              variant={!categoryId ? 'default' : 'outline'}
              onClick={() => onCategoryChange(undefined)}
            >
              All
            </Button>
            {categories.map((c) => (
              <Button
                key={c.id}
                type="button"
                size="sm"
                variant={categoryId === c.id ? 'default' : 'outline'}
                onClick={() => onCategoryChange(c.id)}
              >
                {c.name}
              </Button>
            ))}
          </div>
        </div>

        <BlogPostListWidget variant="recent" limit={5} />
        <BlogPostListWidget variant="popular" limit={5} />
        <NewsletterForm />
      </div>
    </aside>
  );
}
