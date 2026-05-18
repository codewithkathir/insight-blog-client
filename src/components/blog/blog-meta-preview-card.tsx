'use client';

import { Card, CardContent } from '@/components/ui/card';
import type { BlogPostDisplay } from '@/lib/blog-display';
import { resolveBlogMeta } from '@/lib/blog-schema';
import { buildArticleSchema, schemaToJsonString } from '@/lib/blog-schema';

interface BlogMetaPreviewCardProps {
  post: BlogPostDisplay;
}

export function BlogMetaPreviewCard({ post }: BlogMetaPreviewCardProps) {
  const meta = resolveBlogMeta(post);
  const schema = buildArticleSchema(post);

  return (
    <Card className="mt-10 border-dashed">
      <CardContent className="space-y-4 p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Meta & schema preview
        </p>

        <div className="rounded-lg border border-slate-100 bg-white p-4">
          <p className="text-lg font-medium text-blue-700 line-clamp-1">{meta.title}</p>
          <p className="mt-1 text-sm text-green-700 line-clamp-1">{meta.url}</p>
          <p className="mt-2 text-sm text-slate-500 line-clamp-2">{meta.description}</p>
          {meta.keywords.length > 0 && (
            <p className="mt-2 text-xs text-slate-400">{meta.keywords.join(' · ')}</p>
          )}
        </div>

        <div className="grid gap-2 text-xs text-slate-600 sm:grid-cols-2">
          <p>
            <span className="font-medium text-slate-500">Robots:</span> {meta.robots}
          </p>
          <p>
            <span className="font-medium text-slate-500">Twitter:</span> {meta.twitterCard}
          </p>
          <p>
            <span className="font-medium text-slate-500">Schema:</span> {meta.schemaType}
          </p>
          {meta.image && (
            <p className="truncate">
              <span className="font-medium text-slate-500">Image:</span> {meta.image}
            </p>
          )}
        </div>

        <div>
          <p className="mb-2 text-xs font-medium text-slate-500">JSON-LD</p>
          <pre className="max-h-40 overflow-auto rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
            {schemaToJsonString(schema)}
          </pre>
        </div>
      </CardContent>
    </Card>
  );
}
