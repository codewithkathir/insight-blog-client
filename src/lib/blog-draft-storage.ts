export interface BlogDraftPreview {
  title: string;
  slug?: string;
  content: string;
  excerpt?: string;
  status?: string;
  seo_title?: string;
  seo_description?: string;
  seo_keywords?: string;
  meta_robots?: string;
  canonical_url?: string;
  og_title?: string;
  og_description?: string;
  og_image?: string;
  twitter_card?: string;
  schema_type?: string;
  schema_json?: Record<string, unknown> | string;
  featured_image?: string;
  categoryNames?: string[];
  tagNames?: string[];
  blogId?: string;
  author?: {
    id: string;
    name: string;
    avatar: string | null;
    bio?: string | null;
  };
}

const DRAFT_KEY = 'blog_preview_draft';

export const saveBlogDraft = (draft: BlogDraftPreview): void => {
  if (typeof window === 'undefined') return;
  sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
};

export const loadBlogDraft = (): BlogDraftPreview | null => {
  if (typeof window === 'undefined') return null;
  const raw = sessionStorage.getItem(DRAFT_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as BlogDraftPreview;
  } catch {
    return null;
  }
};

export const clearBlogDraft = (): void => {
  if (typeof window === 'undefined') return;
  sessionStorage.removeItem(DRAFT_KEY);
};
