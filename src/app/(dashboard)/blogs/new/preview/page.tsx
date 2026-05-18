import { BlogPreviewPage } from '@/modules/blogs/blog-preview-page';
import { ROUTES } from '@/constants/routes';

export default function Page() {
  return <BlogPreviewPage backHref={ROUTES.BLOG_NEW} />;
}
