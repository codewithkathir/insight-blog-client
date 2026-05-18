import { Badge } from '@/components/ui/badge';

const statusMap: Record<string, 'default' | 'success' | 'warning' | 'danger' | 'secondary'> = {
  active: 'success',
  published: 'success',
  approved: 'success',
  draft: 'secondary',
  pending: 'warning',
  inactive: 'secondary',
  archived: 'secondary',
  suspended: 'danger',
  rejected: 'danger',
  spam: 'danger',
};

export function StatusBadge({ status }: { status: string }) {
  const variant = statusMap[status.toLowerCase()] || 'default';
  return (
    <Badge variant={variant} className="capitalize">
      {status}
    </Badge>
  );
}
