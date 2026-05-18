import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Loader({ className }: { className?: string }) {
  return <Loader2 className={cn('h-6 w-6 animate-spin text-blue-600', className)} />;
}

export function PageLoader() {
  return (
    <div className="flex min-h-[200px] items-center justify-center bg-white">
      <Loader className="h-8 w-8" />
    </div>
  );
}
