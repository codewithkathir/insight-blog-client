import { normalizeContentMediaUrls } from '@/lib/media-url';
import { cn } from '@/lib/utils';

interface BlogPostBodyProps {
  content: string;
  className?: string;
}

export function BlogPostBody({ content, className }: BlogPostBodyProps) {
  return (
    <div
      className={cn('blog-preview-content prose prose-lg max-w-none prose-headings:scroll-mt-20', className)}
      dangerouslySetInnerHTML={{
        __html: normalizeContentMediaUrls(content || '<p>No content yet.</p>'),
      }}
    />
  );
}
