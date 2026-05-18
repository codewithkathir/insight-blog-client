'use client';

import type { BlogDraftPreview } from '@/lib/blog-draft-storage';
import { blogFromDraft } from '@/lib/blog-display';
import { BlogDetailTemplate } from '@/components/blog';

interface BlogPreviewViewProps {
  draft: BlogDraftPreview;
}

/** Admin editor preview — uses the same detail template as the public site */
export function BlogPreviewView({ draft }: BlogPreviewViewProps) {
  return <BlogDetailTemplate post={blogFromDraft(draft)} showRelated={false} />;
}
