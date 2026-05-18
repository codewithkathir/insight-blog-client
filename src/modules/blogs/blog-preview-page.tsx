'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AdminLayout } from '@/components/layouts/admin-layout';
import { BlogPreviewView } from '@/components/blogs/blog-preview-view';
import { Button } from '@/components/ui/button';
import { PageLoader } from '@/components/shared/loader';
import { EmptyState } from '@/components/shared/empty-state';
import { loadBlogDraft, type BlogDraftPreview } from '@/lib/blog-draft-storage';
import { ROUTES } from '@/constants/routes';
import { ArrowLeft, Monitor, Smartphone } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BlogPreviewPageProps {
  blogId?: string;
  backHref: string;
}

export function BlogPreviewPage({ blogId, backHref }: BlogPreviewPageProps) {
  const router = useRouter();
  const [draft, setDraft] = useState<BlogDraftPreview | null>(null);
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');

  useEffect(() => {
    const data = loadBlogDraft();
    if (data) {
      setDraft(data);
    }
  }, []);

  if (!draft) {
    return (
      <AdminLayout title="Blog Preview">
        <EmptyState
          title="No preview data"
          description="Go back to the editor and click Full Preview to see your blog."
          actionLabel="Back to editor"
          onAction={() => router.push(backHref)}
        />
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title="Blog Preview">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <Button variant="outline" onClick={() => router.push(backHref)}>
          <ArrowLeft className="h-4 w-4" />
          Back to editor
        </Button>

        <div className="flex items-center gap-2 rounded-lg border border-slate-200 p-1 ">
          <Button
            type="button"
            size="sm"
            variant={viewport === 'desktop' ? 'default' : 'ghost'}
            onClick={() => setViewport('desktop')}
          >
            <Monitor className="h-4 w-4" />
            Desktop
          </Button>
          <Button
            type="button"
            size="sm"
            variant={viewport === 'mobile' ? 'default' : 'ghost'}
            onClick={() => setViewport('mobile')}
          >
            <Smartphone className="h-4 w-4" />
            Mobile
          </Button>
        </div>
      </div>

      <div
        className={cn(
          'mx-auto overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg transition-all',
          viewport === 'mobile' ? 'max-w-[390px]' : 'max-w-6xl'
        )}
      >
        <div className="border-b border-slate-100 bg-slate-50 px-4 py-2 text-center text-xs font-medium text-slate-500">
          Live template preview — matches public blog detail page
        </div>
        <BlogPreviewView draft={{ ...draft, blogId }} />
      </div>
    </AdminLayout>
  );
}
