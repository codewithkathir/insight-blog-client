import { BlogFormPage } from '@/modules/blogs/blog-form-page';

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <BlogFormPage blogId={id} />;
}
