import { Calendar, Clock, Eye } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { BlogPostDisplay } from '@/lib/blog-display';
import { getDisplayDate } from '@/lib/blog-display';

interface BlogMetaBarProps {
  post: BlogPostDisplay;
  className?: string;
}

export function BlogMetaBar({ post, className }: BlogMetaBarProps) {
  return (
    <div className={cn('flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500', className)}>
      <span className="flex items-center gap-1.5">
        <Calendar className="h-4 w-4" />
        {getDisplayDate(post)}
      </span>
      {post.reading_time_minutes != null && (
        <span className="flex items-center gap-1.5">
          <Clock className="h-4 w-4" />
          {post.reading_time_minutes} min read
        </span>
      )}
      {post.isPreview ? (
        <span className="rounded-md bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">
          Preview
        </span>
      ) : (
        post.view_count != null && (
          <span className="flex items-center gap-1.5">
            <Eye className="h-4 w-4" />
            {post.view_count.toLocaleString()} views
          </span>
        )
      )}
    </div>
  );
}
