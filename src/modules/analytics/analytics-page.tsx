'use client';

import { useEffect, useState } from 'react';
import { AdminLayout } from '@/components/layouts/admin-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PageLoader } from '@/components/shared/loader';
import { analyticsService } from '@/services/analytics.service';
import type { DashboardAnalytics } from '@/types/api';
import { handleApiError } from '@/utils/error-handler';

export function AnalyticsPage() {
  const [data, setData] = useState<DashboardAnalytics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    analyticsService
      .dashboard()
      .then((res) => {
        if (res.data.data) setData(res.data.data);
      })
      .catch(handleApiError)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <AdminLayout title="Analytics"><PageLoader /></AdminLayout>;

  return (
    <AdminLayout title="Analytics">
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Blogs by Status</CardTitle></CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {data?.blogsByStatus?.map((item) => (
                <li key={item.status} className="flex justify-between text-sm">
                  <span className="capitalize">{item.status}</span>
                  <span className="font-medium">{item.count}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Overview</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>Total blogs: <strong>{data?.totalBlogs}</strong></p>
            <p>Total users: <strong>{data?.totalUsers}</strong></p>
            <p>Total comments: <strong>{data?.totalComments}</strong></p>
            <p>Total views: <strong>{data?.totalViews}</strong></p>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
