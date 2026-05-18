import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import type { BlogPostDisplay } from '@/lib/blog-display';
import { BlogChipList } from './blog-chip-list';
import { BlogMetaBar } from './blog-meta-bar';
import { BlogAvatar } from './blog-avatar';
import { ROUTES } from '@/constants/routes';

interface BlogPostHeaderProps {
  post: BlogPostDisplay;
  showBreadcrumb?: boolean;
}

export function BlogPostHeader({ post, showBreadcrumb = true }: BlogPostHeaderProps) {
  return (
    <header className="space-y-5">
      {showBreadcrumb && (
        <nav className="flex flex-wrap items-center gap-1 text-sm text-slate-500">
          <Link href={ROUTES.HOME} className="hover:text-blue-600">
            Home
          </Link>
          <ChevronRight className="h-4 w-4" />
          <Link href={ROUTES.PUBLIC_BLOGS} className="hover:text-blue-600">
            Blog
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="truncate font-medium text-slate-700">{post.title || 'Article'}</span>
        </nav>
      )}

      <BlogChipList
        categories={post.categories}
        tags={post.tags}
        showStatus={post.isPreview ? post.status : undefined}
      />

      <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-5xl md:leading-tight">
        {post.title || 'Untitled post'}
      </h1>

      {post.excerpt && (
        <p className="text-lg leading-relaxed text-slate-600 md:text-xl">{post.excerpt}</p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="flex items-center gap-3">
          {post.author && (
            <>
              <BlogAvatar name={post.author.name} avatar={post.author.avatar} />
              <span className="text-sm font-medium text-slate-800">{post.author.name}</span>
            </>
          )}
        </div>
        <BlogMetaBar post={post} />
      </div>
    </header>
  );
}
