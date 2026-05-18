'use client';

import { ColumnDef } from '@tanstack/react-table';
import { CrudListPage } from '@/modules/shared/crud-list-page';
import { categoriesService } from '@/services/categories.service';
import type { Category, PaginationMeta } from '@/types/api';

const columns: ColumnDef<Category>[] = [
  { accessorKey: 'name', header: 'Name' },
  { accessorKey: 'slug', header: 'Slug' },
];

export function CategoriesPage() {
  return (
    <CrudListPage<Category>
      title="Categories"
      columns={columns}
      formFields={[
        { name: 'name', label: 'Name' },
        { name: 'description', label: 'Description' },
      ]}
      getEditValues={(c) => ({ name: c.name, description: c.description || '' })}
      fetchList={async (params) => {
        const { data } = await categoriesService.list(params);
        return { data: data.data || [], meta: data.meta as PaginationMeta };
      }}
      onCreate={async (form) => {
        await categoriesService.create({ name: form.name, description: form.description });
      }}
      onUpdate={async (id, form) => {
        await categoriesService.update(id, { name: form.name, description: form.description });
      }}
      onDelete={async (id) => {
        await categoriesService.delete(id);
      }}
    />
  );
}
