'use client';

import { useRouter } from 'next/navigation';
import { Bell, LogOut, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/hooks/useAuth';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setGlobalSearch } from '@/store/slices/ui.slice';

export function AdminHeader({ title }: { title: string }) {
  const { user, logout } = useAuth();
  const dispatch = useAppDispatch();
  const search = useAppSelector((s) => s.ui.globalSearch);
  const router = useRouter();

  return (
    <header className="sticky top-0 z-30 flex h-12 shrink-0 items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 shadow-sm">
      <h1 className="truncate text-base font-semibold text-slate-900">{title}</h1>
      <div className="flex items-center gap-2">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            className="h-8 w-52 border-slate-200 bg-slate-50 pl-9 text-sm hover:bg-white"
            placeholder="Search..."
            value={search}
            onChange={(e) => dispatch(setGlobalSearch(e.target.value))}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && search) {
                router.push(`/blogs?search=${encodeURIComponent(search)}`);
              }
            }}
          />
        </div>
        <Button variant="ghost" size="icon" className="text-slate-500">
          <Bell className="h-4 w-4" />
        </Button>
        <span className="hidden text-sm font-medium text-slate-600 sm:inline">{user?.name}</span>
        <Button
          variant="outline"
          size="sm"
          onClick={logout}
          className="text-slate-700"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>
    </header>
  );
}
