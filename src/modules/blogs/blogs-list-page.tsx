'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ColumnDef } from '@tanstack/react-table';
import { Plus, Pencil, Trash2, Copy } from 'lucide-react';
import { AdminLayout } from '@/components/layouts/admin-layout';
import { DataTable } from '@/components/tables/data-table';
import { SearchFilterBar } from '@/components/shared/search-filter-bar';
import { Pagination } from '@/components/shared/pagination';
import { StatusBadge } from '@/components/shared/status-badge';
import { ConfirmDialog } from '@/components/shared/confirm-dialog';
import { PageLoader } from '@/components/shared/loader';
import { EmptyState } from '@/components/shared/empty-state';
import { Button } from '@/components/ui/button';
import { blogsService } from '@/services/blogs.service';
import type { Blog, PaginationMeta } from '@/types/api';
import { useDebounce } from '@/hooks/useDebounce';
import { handleApiError } from '@/utils/error-handler';
import { toast } from 'sonner';
import { ROUTES } from '@/constants/routes';

export function BlogsListPage() {
  const router = useRouter();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>({ page: 1, limit: 10, total: 0, totalPages: 0 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const debouncedSearch = useDebounce(search);

  const fetchBlogs = useCallback(async (page = 1) => {
    setLoading(true);
    try {
      const { data } = await blogsService.list({
        page,
        limit: 10,
        search: debouncedSearch || undefined,
        status: status || undefined,
      });
      if (data.success) {
        setBlogs(data.data || []);
        if (data.meta) setMeta(data.meta as PaginationMeta);
      }
    } catch (e) {
      handleApiError(e);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, status]);

  useEffect(() => {
    fetchBlogs(meta.page);
  }, [fetchBlogs, meta.page]);

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await blogsService.delete(deleteId);
      toast.success('Blog deleted');
      setDeleteId(null);
      fetchBlogs(meta.page);
    } catch (e) {
      handleApiError(e);
    }
  };

  const handleDuplicate = async (id: string) => {
    try {
      await blogsService.duplicate(id);
      toast.success('Blog duplicated');
      fetchBlogs(meta.page);
    } catch (e) {
      handleApiError(e);
    }
  };

  const columns: ColumnDef<Blog>[] = [
    { accessorKey: 'title', header: 'Title' },
    { accessorKey: 'slug', header: 'Slug' },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => <StatusBadge status={row.original.status} />,
    },
    { accessorKey: 'view_count', header: 'Views' },
    {
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => (
        <div className="flex gap-1">
          <Button variant="ghost" size="icon" onClick={() => router.push(ROUTES.BLOG_EDIT(row.original.id))}>
            <Pencil className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => handleDuplicate(row.original.id)}>
            <Copy className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => setDeleteId(row.original.id)}>
            <Trash2 className="h-4 w-4 text-red-500" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <AdminLayout title="Blogs">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <SearchFilterBar search={search} onSearchChange={setSearch} placeholder="Search blogs...">
          <select
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm  "
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="">All statuses</option>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </select>
        </SearchFilterBar>
        <Button asChild>
          <Link href={ROUTES.BLOG_NEW}>
            <Plus className="h-4 w-4" /> New Blog
          </Link>
        </Button>
      </div>
      {loading ? (
        <PageLoader />
      ) : blogs.length === 0 ? (
        <EmptyState
          title="No blogs yet"
          actionLabel="Create blog"
          onAction={() => router.push(ROUTES.BLOG_NEW)}
        />
      ) : (
        <>
          <DataTable columns={columns} data={blogs} />
          <Pagination meta={meta} onPageChange={(p) => setMeta((m) => ({ ...m, page: p }))} />
        </>
      )}
      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={() => setDeleteId(null)}
        title="Delete blog"
        description="This action cannot be undone."
        confirmLabel="Delete"
        variant="destructive"
        onConfirm={handleDelete}
      />
    </AdminLayout>
  );
}
