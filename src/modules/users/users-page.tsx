'use client';

import { ColumnDef } from '@tanstack/react-table';
import { CrudListPage } from '@/modules/shared/crud-list-page';
import { usersService } from '@/services/users.service';
import { StatusBadge } from '@/components/shared/status-badge';
import type { User, PaginationMeta } from '@/types/api';

const columns: ColumnDef<User>[] = [
  { accessorKey: 'name', header: 'Name' },
  { accessorKey: 'email', header: 'Email' },
  { accessorKey: 'role', header: 'Role' },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => <StatusBadge status={row.original.status} />,
  },
];

export function UsersPage() {
  return (
    <CrudListPage<User>
      title="Users"
      columns={columns}
      formFields={[
        { name: 'name', label: 'Name' },
        { name: 'email', label: 'Email' },
        { name: 'password', label: 'Password', type: 'password' },
        { name: 'role', label: 'Role' },
      ]}
      getEditValues={(u) => ({ name: u.name, email: u.email, password: '', role: u.role })}
      fetchList={async (params) => {
        const { data } = await usersService.list(params);
        return { data: data.data || [], meta: data.meta as PaginationMeta };
      }}
      onCreate={async (form) => {
        await usersService.create(form as { name: string; email: string; password: string; role?: string });
      }}
      onUpdate={async (id, form) => {
        const payload: { name: string; email: string; role?: string; password?: string } = {
          name: form.name,
          email: form.email,
          role: form.role,
        };
        if (form.password) payload.password = form.password;
        await usersService.update(id, payload);
      }}
      onDelete={async (id) => { await usersService.delete(id); }}
    />
  );
}
