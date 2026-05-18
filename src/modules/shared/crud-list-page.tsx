'use client';

import { useCallback, useEffect, useState } from 'react';
import { ColumnDef } from '@tanstack/react-table';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { AdminLayout } from '@/components/layouts/admin-layout';
import { DataTable } from '@/components/tables/data-table';
import { SearchFilterBar } from '@/components/shared/search-filter-bar';
import { Pagination } from '@/components/shared/pagination';
import { ConfirmDialog } from '@/components/shared/confirm-dialog';
import { PageLoader } from '@/components/shared/loader';
import { EmptyState } from '@/components/shared/empty-state';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { PaginationMeta } from '@/types/api';
import { useDebounce } from '@/hooks/useDebounce';
import { handleApiError } from '@/utils/error-handler';
import { toast } from 'sonner';

interface CrudListPageProps<T extends { id: string }> {
  title: string;
  columns: ColumnDef<T>[];
  fetchList: (params: { page: number; limit: number; search?: string }) => Promise<{
    data: T[];
    meta?: PaginationMeta;
  }>;
  onCreate: (data: Record<string, string>) => Promise<void>;
  onUpdate: (id: string, data: Record<string, string>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  formFields: { name: string; label: string; type?: string }[];
  getEditValues: (item: T) => Record<string, string>;
}

export function CrudListPage<T extends { id: string }>({
  title,
  columns,
  fetchList,
  onCreate,
  onUpdate,
  onDelete,
  formFields,
  getEditValues,
}: CrudListPageProps<T>) {
  const [items, setItems] = useState<T[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>({ page: 1, limit: 10, total: 0, totalPages: 0 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<T | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [form, setForm] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const debouncedSearch = useDebounce(search);

  const load = useCallback(async (page = 1) => {
    setLoading(true);
    try {
      const result = await fetchList({ page, limit: 10, search: debouncedSearch || undefined });
      setItems(result.data);
      if (result.meta) setMeta(result.meta);
    } catch (e) {
      handleApiError(e);
    } finally {
      setLoading(false);
    }
  }, [fetchList, debouncedSearch]);

  useEffect(() => {
    load(meta.page);
  }, [load, meta.page]);

  const openCreate = () => {
    setEditItem(null);
    setForm(Object.fromEntries(formFields.map((f) => [f.name, ''])));
    setModalOpen(true);
  };

  const openEdit = (item: T) => {
    setEditItem(item);
    setForm(getEditValues(item));
    setModalOpen(true);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      if (editItem) {
        await onUpdate(editItem.id, form);
        toast.success('Updated');
      } else {
        await onCreate(form);
        toast.success('Created');
      }
      setModalOpen(false);
      load(meta.page);
    } catch (e) {
      handleApiError(e);
    } finally {
      setSaving(false);
    }
  };

  const actionColumns: ColumnDef<T>[] = [
    ...columns,
    {
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => (
        <div className="flex gap-1">
          <Button variant="ghost" size="icon" onClick={() => openEdit(row.original)}>
            <Pencil className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => setDeleteId(row.original.id)}>
            <Trash2 className="h-4 w-4 text-red-500" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <AdminLayout title={title}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <SearchFilterBar search={search} onSearchChange={setSearch} />
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" /> Add {title.slice(0, -1)}
        </Button>
      </div>
      {loading ? (
        <PageLoader />
      ) : items.length === 0 ? (
        <EmptyState actionLabel={`Add ${title.slice(0, -1)}`} onAction={openCreate} />
      ) : (
        <>
          <DataTable columns={actionColumns} data={items} />
          <Pagination meta={meta} onPageChange={(p) => setMeta((m) => ({ ...m, page: p }))} />
        </>
      )}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editItem ? 'Edit' : 'Create'} {title.slice(0, -1)}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
              {formFields.map((f) => (
                <div key={f.name}>
                  <Label>{f.label}</Label>
                  <Input
                    type={f.type || 'text'}
                    value={form[f.name] || ''}
                    onChange={(e) => setForm((prev) => ({ ...prev, [f.name]: e.target.value }))}
                    className="mt-1"
                  />
                </div>
              ))}
            </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} disabled={saving}>{saving ? 'Saving...' : 'Save'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={() => setDeleteId(null)}
        title="Delete"
        description="Are you sure?"
        confirmLabel="Delete"
        variant="destructive"
        onConfirm={async () => {
          if (deleteId) {
            await onDelete(deleteId);
            toast.success('Deleted');
            setDeleteId(null);
            load(meta.page);
          }
        }}
      />
    </AdminLayout>
  );
}
