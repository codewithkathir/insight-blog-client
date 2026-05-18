'use client';

import { AdminSidebar } from './admin-sidebar';
import { AdminHeader } from './admin-header';
import { useAppSelector } from '@/store/hooks';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/useAuth';
import { PageLoader } from '@/components/shared/loader';

export function AdminLayout({
  children,
  title,
}: {
  children: React.ReactNode;
  title: string;
}) {
  const sidebarOpen = useAppSelector((s) => s.ui.sidebarOpen);
  const { isLoading } = useAuth();

  if (isLoading) return <PageLoader />;

  return (
    <div className="min-h-screen bg-slate-50">
      <AdminSidebar />
      <div className={cn('transition-[margin] duration-200', sidebarOpen ? 'ml-56' : 'ml-16')}>
        <AdminHeader title={title} />
        <main className="p-4 text-slate-900">{children}</main>
      </div>
    </div>
  );
}
