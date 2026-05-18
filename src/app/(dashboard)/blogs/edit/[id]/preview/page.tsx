import { BlogPreviewPage } from '@/modules/blogs/blog-preview-page';
import { ROUTES } from '@/constants/routes';

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <BlogPreviewPage blogId={id} backHref={ROUTES.BLOG_EDIT(id)} />;
}
