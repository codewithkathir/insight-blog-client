import { BlogAvatar } from './blog-avatar';
import type { BlogAuthorDisplay } from '@/lib/blog-display';

interface BlogAuthorCardProps {
  author: BlogAuthorDisplay;
  compact?: boolean;
}

export function BlogAuthorCard({ author, compact }: BlogAuthorCardProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Written by</p>
      <div className="flex items-start gap-3">
        <BlogAvatar name={author.name} avatar={author.avatar} size={compact ? 'md' : 'lg'} />
        <div>
          <p className="font-semibold text-slate-900">{author.name}</p>
          {author.bio && !compact && (
            <p className="mt-1 text-sm leading-relaxed text-slate-600">{author.bio}</p>
          )}
        </div>
      </div>
    </div>
  );
}
