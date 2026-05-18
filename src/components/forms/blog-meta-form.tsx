'use client';

import { useFormContext } from 'react-hook-form';
import { useMemo, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FormInput } from './form-input';
import { FormTextarea } from './form-textarea';
import { Label } from '@/components/ui/label';
import { buildArticleSchema, schemaToJsonString } from '@/lib/blog-schema';
import { blogFromDraft } from '@/lib/blog-display';
import type { BlogDraftPreview } from '@/lib/blog-draft-storage';
import { cn } from '@/lib/utils';

const TWITTER_CARDS = [
  { value: 'summary_large_image', label: 'Summary (large image)' },
  { value: 'summary', label: 'Summary' },
] as const;

const SCHEMA_TYPES = ['BlogPosting', 'Article', 'NewsArticle', 'TechArticle', 'WebPage'] as const;

function Section({
  title,
  defaultOpen = false,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50/50">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-semibold text-slate-800"
      >
        {title}
        <ChevronDown className={cn('h-4 w-4 transition-transform', open && 'rotate-180')} />
      </button>
      {open && <div className="space-y-4 border-t border-slate-200 px-4 pb-4 pt-3">{children}</div>}
    </div>
  );
}

export function BlogMetaForm() {
  const { register, watch } = useFormContext();
  const watched = watch();

  const generatedSchema = useMemo(() => {
    try {
      const draft: BlogDraftPreview = {
        title: watched.title || '',
        slug: watched.slug,
        content: watched.content || '',
        excerpt: watched.excerpt,
        featured_image: watched.featured_image,
        seo_title: watched.seo_title,
        seo_description: watched.seo_description,
        seo_keywords: watched.seo_keywords,
        meta_robots: watched.meta_robots,
        canonical_url: watched.canonical_url,
        og_title: watched.og_title,
        og_description: watched.og_description,
        og_image: watched.og_image,
        twitter_card: watched.twitter_card,
        schema_type: watched.schema_type,
      };
      if (watched.schema_json?.trim()) return watched.schema_json;
      return schemaToJsonString(buildArticleSchema(blogFromDraft(draft)));
    } catch {
      return '{}';
    }
  }, [watched]);

  return (
    <div className="space-y-4">
      <Section title="Basic SEO" defaultOpen>
        <FormInput name="seo_title" label="Meta title" placeholder="Defaults to post title" />
        <FormTextarea name="seo_description" label="Meta description" rows={2} />
        <FormInput name="seo_keywords" label="Keywords" placeholder="comma-separated" />
        <FormInput name="meta_robots" label="Robots" placeholder="index,follow" />
        <FormInput name="canonical_url" label="Canonical URL" placeholder="https://..." />
      </Section>

      <Section title="Open Graph & Twitter">
        <FormInput name="og_title" label="OG title" />
        <FormTextarea name="og_description" label="OG description" rows={2} />
        <FormInput name="og_image" label="OG image URL" placeholder="Uses featured image if empty" />
        <div>
          <Label>Twitter card</Label>
          <select
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            {...register('twitter_card')}
          >
            {TWITTER_CARDS.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
      </Section>

      <Section title="JSON-LD Schema">
        <div>
          <Label>Schema type</Label>
          <select
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            {...register('schema_type')}
          >
            {SCHEMA_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div>
          <Label>Custom JSON (optional)</Label>
          <textarea
            className="mt-1 min-h-[120px] w-full rounded-lg border border-slate-200 bg-white p-3 font-mono text-xs"
            placeholder="Leave empty for auto-generated schema"
            {...register('schema_json')}
          />
        </div>
        <div>
          <Label className="text-slate-500">Preview</Label>
          <pre className="mt-1 max-h-40 overflow-auto rounded-lg border border-dashed border-slate-200 bg-white p-3 text-xs">
            {generatedSchema}
          </pre>
        </div>
      </Section>
    </div>
  );
}
