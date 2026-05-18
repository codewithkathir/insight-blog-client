'use client';

import { ColumnDef } from '@tanstack/react-table';
import { CrudListPage } from '@/modules/shared/crud-list-page';
import { tagsService } from '@/services/tags.service';
import type { Tag, PaginationMeta } from '@/types/api';

const columns: ColumnDef<Tag>[] = [
  { accessorKey: 'name', header: 'Name' },
  { accessorKey: 'slug', header: 'Slug' },
];

export function TagsPage() {
  return (
    <CrudListPage<Tag>
      title="Tags"
      columns={columns}
      formFields={[{ name: 'name', label: 'Name' }]}
      getEditValues={(t) => ({ name: t.name })}
      fetchList={async (params) => {
        const { data } = await tagsService.list(params);
        return { data: data.data || [], meta: data.meta as PaginationMeta };
      }}
      onCreate={async (form) => { await tagsService.create({ name: form.name }); }}
      onUpdate={async (id, form) => { await tagsService.update(id, { name: form.name }); }}
      onDelete={async (id) => { await tagsService.delete(id); }}
    />
  );
}
