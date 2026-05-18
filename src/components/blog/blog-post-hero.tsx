import { resolveMediaUrl } from '@/lib/media-url';
import { cn } from '@/lib/utils';

interface BlogPostHeroProps {
  src?: string | null;
  alt: string;
  variant?: 'default' | 'cinematic';
  className?: string;
}

export function BlogPostHero({ src, alt, variant = 'default', className }: BlogPostHeroProps) {
  if (!src) return null;
  const url = resolveMediaUrl(src);

  if (variant === 'cinematic') {
    return (
      <div className={cn('relative -mx-4 mb-10 h-[280px] overflow-hidden sm:mx-0 sm:rounded-2xl md:h-[420px]', className)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={url} alt={alt} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent" />
      </div>
    );
  }

  return (
    <div className={cn('mb-8 overflow-hidden rounded-2xl shadow-md', className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={url} alt={alt} className="h-56 w-full object-cover md:h-80" />
    </div>
  );
}
