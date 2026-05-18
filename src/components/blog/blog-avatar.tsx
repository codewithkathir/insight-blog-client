import { cn } from '@/lib/utils';
import { resolveMediaUrl } from '@/lib/media-url';

interface BlogAvatarProps {
  name: string;
  avatar?: string | null;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeMap = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-14 w-14 text-base',
};

export function BlogAvatar({ name, avatar, size = 'md', className }: BlogAvatarProps) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  if (avatar) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={resolveMediaUrl(avatar)}
        alt={name}
        className={cn('rounded-full object-cover ring-2 ring-white', sizeMap[size], className)}
      />
    );
  }

  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full bg-blue-600 font-semibold text-white ring-2 ring-white',
        sizeMap[size],
        className
      )}
    >
      {initials}
    </span>
  );
}
