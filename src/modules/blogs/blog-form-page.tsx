'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, FormProvider, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AdminLayout } from '@/components/layouts/admin-layout';
import { FormInput } from '@/components/forms/form-input';
import { FormImageUpload } from '@/components/forms/form-image-upload';
import { FormTextarea } from '@/components/forms/form-textarea';
import { FormEditor } from '@/components/forms/form-editor';
import { FormSubmitButton } from '@/components/forms/form-submit-button';
import { BlogMetaForm } from '@/components/forms/blog-meta-form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PageLoader } from '@/components/shared/loader';
import { blogsService } from '@/services/blogs.service';
import { categoriesService } from '@/services/categories.service';
import { tagsService } from '@/services/tags.service';
import { handleApiError } from '@/utils/error-handler';
import { toast } from 'sonner';
import { ROUTES } from '@/constants/routes';
import { saveBlogDraft } from '@/lib/blog-draft-storage';
import { useAuth } from '@/hooks/useAuth';
import {
  blogFormSchema,
  blogFormDefaults,
  buildBlogApiPayload,
  slugifyTitle,
  type BlogFormData,
} from '@/lib/blog-form-utils';
import type { Category, Tag } from '@/types/api';
import { Eye, FileText, Settings2, Sparkles } from 'lucide-react';

export function BlogFormPage({ blogId }: { blogId?: string }) {
  const router = useRouter();
  const { user } = useAuth();
  const [loading, setLoading] = useState(!!blogId);
  const [saving, setSaving] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [activeTab, setActiveTab] = useState('content');

  const methods = useForm<BlogFormData>({
    resolver: zodResolver(blogFormSchema),
    defaultValues: blogFormDefaults,
  });

  const title = methods.watch('title');

  useEffect(() => {
    Promise.all([
      categoriesService.list({ limit: 100 }),
      tagsService.list({ limit: 100 }),
    ]).then(([catRes, tagRes]) => {
      if (catRes.data.data) setCategories(catRes.data.data);
      if (tagRes.data.data) setTags(tagRes.data.data);
    });
  }, []);

  useEffect(() => {
    if (!blogId) return;
    blogsService
      .getById(blogId)
      .then((res) => {
        if (res.data.data) {
          const b = res.data.data;
          methods.reset({
            title: b.title,
            slug: b.slug,
            content: b.content,
            excerpt: b.excerpt || '',
            featured_image: b.featured_image || '',
            status: b.status,
            seo_title: b.seo_title || '',
            seo_description: b.seo_description || '',
            seo_keywords: b.seo_keywords || '',
            meta_robots: b.meta_robots || 'index,follow',
            canonical_url: b.canonical_url || '',
            og_title: b.og_title || '',
            og_description: b.og_description || '',
            og_image: b.og_image || '',
            twitter_card: b.twitter_card || 'summary_large_image',
            schema_type: b.schema_type || 'BlogPosting',
            schema_json: b.schema_json ? JSON.stringify(b.schema_json, null, 2) : '',
            category_ids: b.categories?.map((c) => c.id) || [],
            tag_ids: b.tags?.map((t) => t.id) || [],
          });
        }
      })
      .catch(handleApiError)
      .finally(() => setLoading(false));
  }, [blogId, methods]);

  const generateSlug = () => {
    if (title?.trim()) {
      methods.setValue('slug', slugifyTitle(title), { shouldDirty: true });
    }
  };

  const openPreview = () => {
    const values = methods.getValues();
    const categoryNames = categories
      .filter((c) => values.category_ids?.includes(c.id))
      .map((c) => c.name);
    const tagNames = tags.filter((t) => values.tag_ids?.includes(t.id)).map((t) => t.name);

    saveBlogDraft({
      ...values,
      categoryNames,
      tagNames,
      blogId,
      author: user
        ? { id: user.id, name: user.name, avatar: user.avatar, bio: user.bio }
        : undefined,
    });
    router.push(blogId ? ROUTES.BLOG_EDIT_PREVIEW(blogId) : ROUTES.BLOG_NEW_PREVIEW);
  };

  const onSubmit = async (data: BlogFormData) => {
    const payload = buildBlogApiPayload(data);
    if (!payload) {
      toast.error('Schema JSON is invalid');
      setActiveTab('seo');
      return;
    }

    setSaving(true);
    try {
      if (blogId) {
        await blogsService.update(blogId, payload);
        toast.success('Blog updated');
      } else {
        await blogsService.create(payload);
        toast.success('Blog created');
      }
      router.push(ROUTES.BLOGS);
    } catch (e) {
      handleApiError(e);
    } finally {
      setSaving(false);
    }
  };

  const onInvalid = () => {
    toast.error('Please fix the highlighted fields');
    const errors = methods.formState.errors;
    if (errors.content || errors.title) setActiveTab('content');
    else if (errors.seo_title || errors.schema_json) setActiveTab('seo');
  };

  if (loading) {
    return (
      <AdminLayout title="Loading...">
        <PageLoader />
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title={blogId ? 'Edit Blog' : 'New Blog'}>
      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmit, onInvalid)}>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-500">
              Tabbed editor — content, SEO/schema, then publish settings.
            </p>
            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={openPreview}>
                <Eye className="h-4 w-4" />
                Preview
              </Button>
              <FormSubmitButton isLoading={saving} label={blogId ? 'Save' : 'Publish'} />
            </div>
          </div>

          <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
            <div className="min-w-0">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="mb-2">
                  <TabsTrigger value="content" className="gap-1.5">
                    <FileText className="h-4 w-4" />
                    Content
                  </TabsTrigger>
                  <TabsTrigger value="seo" className="gap-1.5">
                    <Sparkles className="h-4 w-4" />
                    SEO & Schema
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="content">
                  <Card>
                    <CardHeader>
                      <CardTitle>Article</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <FormInput name="title" label="Title" placeholder="Enter blog title" />
                      <div className="flex gap-2">
                        <div className="flex-1">
                          <FormInput
                            name="slug"
                            label="URL slug"
                            placeholder="auto-generated-from-title"
                          />
                        </div>
                        <Button
                          type="button"
                          variant="outline"
                          className="mt-7 shrink-0"
                          onClick={generateSlug}
                        >
                          Generate
                        </Button>
                      </div>
                      <FormTextarea
                        name="excerpt"
                        label="Excerpt"
                        rows={2}
                        placeholder="Short summary for cards and search"
                      />
                      <Controller
                        name="featured_image"
                        control={methods.control}
                        render={({ field, fieldState }) => (
                          <FormImageUpload
                            value={field.value}
                            onChange={field.onChange}
                            error={fieldState.error?.message}
                          />
                        )}
                      />
                      <Controller
                        name="content"
                        control={methods.control}
                        render={({ field, fieldState }) => (
                          <FormEditor
                            value={field.value}
                            onChange={field.onChange}
                            error={fieldState.error?.message}
                          />
                        )}
                      />
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="seo">
                  <Card>
                    <CardHeader>
                      <CardTitle>Meta & structured data</CardTitle>
                      <p className="text-sm text-slate-500">
                        Search engines, social sharing, and JSON-LD schema.
                      </p>
                    </CardHeader>
                    <CardContent>
                      <BlogMetaForm />
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

            <aside className="space-y-4">
              <Card className="sticky top-20 border-blue-100 shadow-md">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Settings2 className="h-4 w-4" />
                    Publish
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-slate-700">Status</label>
                    <select
                      className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                      {...methods.register('status')}
                    >
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>

                  <div>
                    <p className="mb-2 text-sm font-medium text-slate-700">Categories</p>
                    <div className="max-h-36 space-y-2 overflow-y-auto rounded-lg border border-slate-100 p-2">
                      <Controller
                        name="category_ids"
                        control={methods.control}
                        render={({ field }) => (
                          <>
                            {categories.length === 0 ? (
                              <p className="text-xs text-slate-400">No categories yet</p>
                            ) : (
                              categories.map((c) => (
                                <label
                                  key={c.id}
                                  className="flex cursor-pointer items-center gap-2 text-sm"
                                >
                                  <input
                                    type="checkbox"
                                    checked={field.value?.includes(c.id)}
                                    onChange={(e) => {
                                      const next = e.target.checked
                                        ? [...(field.value || []), c.id]
                                        : (field.value || []).filter((id) => id !== c.id);
                                      field.onChange(next);
                                    }}
                                  />
                                  {c.name}
                                </label>
                              ))
                            )}
                          </>
                        )}
                      />
                    </div>
                  </div>

                  <div>
                    <p className="mb-2 text-sm font-medium text-slate-700">Tags</p>
                    <div className="max-h-36 space-y-2 overflow-y-auto rounded-lg border border-slate-100 p-2">
                      <Controller
                        name="tag_ids"
                        control={methods.control}
                        render={({ field }) => (
                          <>
                            {tags.length === 0 ? (
                              <p className="text-xs text-slate-400">No tags yet</p>
                            ) : (
                              tags.map((t) => (
                                <label
                                  key={t.id}
                                  className="flex cursor-pointer items-center gap-2 text-sm"
                                >
                                  <input
                                    type="checkbox"
                                    checked={field.value?.includes(t.id)}
                                    onChange={(e) => {
                                      const next = e.target.checked
                                        ? [...(field.value || []), t.id]
                                        : (field.value || []).filter((id) => id !== t.id);
                                      field.onChange(next);
                                    }}
                                  />
                                  {t.name}
                                </label>
                              ))
                            )}
                          </>
                        )}
                      />
                    </div>
                  </div>

                  <Button type="button" variant="outline" className="w-full" onClick={openPreview}>
                    <Eye className="h-4 w-4" />
                    Full preview
                  </Button>
                  <div className="w-full [&_button]:w-full">
                    <FormSubmitButton
                      isLoading={saving}
                      label={blogId ? 'Update blog' : 'Create blog'}
                    />
                  </div>
                </CardContent>
              </Card>
            </aside>
          </div>
        </form>
      </FormProvider>
    </AdminLayout>
  );
}
