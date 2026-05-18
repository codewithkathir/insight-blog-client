'use client';

import { useEffect, useState } from 'react';
import { FileText, Users, MessageSquare, Eye } from 'lucide-react';
import { AdminLayout } from '@/components/layouts/admin-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PageLoader } from '@/components/shared/loader';
import { ErrorState } from '@/components/shared/error-state';
import { analyticsService } from '@/services/analytics.service';
import type { DashboardAnalytics } from '@/types/api';
import { handleApiError } from '@/utils/error-handler';
import { StatusBadge } from '@/components/shared/status-badge';

export function DashboardPage() {
  const [data, setData] = useState<DashboardAnalytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    analyticsService
      .dashboard()
      .then((res) => {
        if (res.data.success && res.data.data) setData(res.data.data);
      })
      .catch((e) => setError(handleApiError(e, true)))
      .finally(() => setLoading(false));
  }, []);

  const stats = [
    { label: 'Total Blogs', value: data?.totalBlogs ?? 0, icon: FileText },
    { label: 'Total Users', value: data?.totalUsers ?? 0, icon: Users },
    { label: 'Comments', value: data?.totalComments ?? 0, icon: MessageSquare },
    { label: 'Total Views', value: data?.totalViews ?? 0, icon: Eye },
  ];

  return (
    <AdminLayout title="Dashboard">
      {loading && <PageLoader />}
      {error && <ErrorState message={error} onRetry={() => window.location.reload()} />}
      {!loading && !error && data && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map(({ label, value, icon: Icon }) => (
              <Card key={label}>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-zinc-500">{label}</CardTitle>
                  <Icon className="h-4 w-4 text-slate-900" />
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold">{value}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Recent Blogs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {data.recentBlogs?.map((blog) => (
                  <div
                    key={blog.id}
                    className="flex items-center justify-between rounded-lg border border-slate-100 p-3 "
                  >
                    <div>
                      <p className="font-medium">{blog.title}</p>
                      <p className="text-xs text-zinc-500">{blog.view_count} views</p>
                    </div>
                    <StatusBadge status={blog.status} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </AdminLayout>
  );
}
