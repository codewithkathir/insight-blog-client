import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import type { BlogChip } from '@/lib/blog-display';
import { ROUTES } from '@/constants/routes';

interface BlogChipListProps {
  categories?: BlogChip[];
  tags?: BlogChip[];
  showStatus?: string;
  className?: string;
}

export function BlogChipList({ categories, tags, showStatus, className }: BlogChipListProps) {
  const hasItems = (categories?.length ?? 0) > 0 || (tags?.length ?? 0) > 0 || showStatus;
  if (!hasItems) return null;

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className || ''}`}>
      {showStatus && (
        <Badge variant={showStatus === 'published' ? 'success' : 'secondary'}>{showStatus}</Badge>
      )}
      {categories?.map((c) =>
        c.slug ? (
          <Link key={c.slug} href={ROUTES.PUBLIC_CATEGORY(c.slug)}>
            <Badge variant="default" className="cursor-pointer hover:bg-blue-700">
              {c.name}
            </Badge>
          </Link>
        ) : (
          <Badge key={c.name} variant="default">
            {c.name}
          </Badge>
        )
      )}
      {tags?.map((t) => (
        <span
          key={t.slug || t.name}
          className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
        >
          #{t.name}
        </span>
      ))}
    </div>
  );
}
