'use client';

import { useCallback, useEffect, useState } from 'react';
import { ColumnDef } from '@tanstack/react-table';
import { AdminLayout } from '@/components/layouts/admin-layout';
import { DataTable } from '@/components/tables/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { PageLoader } from '@/components/shared/loader';
import { Button } from '@/components/ui/button';
import { blogsService } from '@/services/blogs.service';
import { commentsService } from '@/services/comments.service';
import type { Blog, Comment } from '@/types/api';
import { handleApiError } from '@/utils/error-handler';
import { toast } from 'sonner';

export function CommentsPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [blogId, setBlogId] = useState('');
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    blogsService.list({ limit: 100 }).then((res) => {
      if (res.data.data) {
        setBlogs(res.data.data);
        if (res.data.data[0]) setBlogId(res.data.data[0].id);
      }
    });
  }, []);

  const loadComments = useCallback(async () => {
    if (!blogId) return;
    setLoading(true);
    try {
      const { data } = await commentsService.getByBlog(blogId);
      setComments(data.data || []);
    } catch (e) {
      handleApiError(e);
    } finally {
      setLoading(false);
    }
  }, [blogId]);

  useEffect(() => {
    loadComments();
  }, [loadComments]);

  const moderate = async (id: string, status: string) => {
    try {
      await commentsService.updateStatus(id, status);
      toast.success('Comment updated');
      loadComments();
    } catch (e) {
      handleApiError(e);
    }
  };

  const columns: ColumnDef<Comment>[] = [
    { accessorKey: 'content', header: 'Content', cell: ({ row }) => <span className="line-clamp-2 max-w-md">{row.original.content}</span> },
    { accessorKey: 'author_name', header: 'Author' },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => <StatusBadge status={row.original.status} />,
    },
    {
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => (
        <div className="flex gap-1">
          {row.original.status !== 'approved' && (
            <Button size="sm" variant="outline" onClick={() => moderate(row.original.id, 'approved')}>
              Approve
            </Button>
          )}
          <Button size="sm" variant="destructive" onClick={() => moderate(row.original.id, 'rejected')}>
            Reject
          </Button>
        </div>
      ),
    },
  ];

  return (
    <AdminLayout title="Comments">
      <div className="mb-4">
        <select
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm  "
          value={blogId}
          onChange={(e) => setBlogId(e.target.value)}
        >
          {blogs.map((b) => (
            <option key={b.id} value={b.id}>{b.title}</option>
          ))}
        </select>
      </div>
      {loading ? <PageLoader /> : <DataTable columns={columns} data={comments} />}
    </AdminLayout>
  );
}
