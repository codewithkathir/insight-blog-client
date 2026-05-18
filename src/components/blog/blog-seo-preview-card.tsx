import { Card, CardContent } from '@/components/ui/card';
import type { BlogPostDisplay } from '@/lib/blog-display';

interface BlogSeoPreviewCardProps {
  post: BlogPostDisplay;
}

export function BlogSeoPreviewCard({ post }: BlogSeoPreviewCardProps) {
  if (!post.seo_title && !post.seo_description) return null;

  return (
    <Card className="mt-10 border-dashed">
      <CardContent className="space-y-2 p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">SEO preview</p>
        <p className="text-lg font-medium text-blue-700 line-clamp-1">
          {post.seo_title || post.title}
        </p>
        <p className="text-sm text-slate-500 line-clamp-2">
          {post.seo_description || post.excerpt || 'No description'}
        </p>
      </CardContent>
    </Card>
  );
}
