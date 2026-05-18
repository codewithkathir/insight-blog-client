'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  FileText,
  FolderOpen,
  Tags,
  Users,
  MessageSquare,
  BarChart3,
  Settings,
  ChevronLeft,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ROUTES } from '@/constants/routes';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { toggleSidebar } from '@/store/slices/ui.slice';

const navItems = [
  { href: ROUTES.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
  { href: ROUTES.BLOGS, label: 'Blogs', icon: FileText },
  { href: ROUTES.CATEGORIES, label: 'Categories', icon: FolderOpen },
  { href: ROUTES.TAGS, label: 'Tags', icon: Tags },
  { href: ROUTES.USERS, label: 'Users', icon: Users },
  { href: ROUTES.COMMENTS, label: 'Comments', icon: MessageSquare },
  { href: ROUTES.ANALYTICS, label: 'Analytics', icon: BarChart3 },
  { href: ROUTES.SETTINGS, label: 'Settings', icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const open = useAppSelector((s) => s.ui.sidebarOpen);

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-slate-200 bg-white shadow-sm transition-all',
        open ? 'w-56' : 'w-16'
      )}
    >
      <div
        className={cn(
          'flex h-12 shrink-0 items-center border-b border-slate-200 bg-white',
          open ? 'justify-between px-3' : 'justify-center px-1'
        )}
      >
        {open && (
          <Link
            href={ROUTES.DASHBOARD}
            className="truncate text-sm font-bold tracking-tight text-blue-600 transition-colors hover:text-blue-700"
          >
            AI Blog
          </Link>
        )}
        <button
          type="button"
          onClick={() => dispatch(toggleSidebar())}
          className="rounded-md p-1.5 text-slate-500 transition-colors hover:bg-blue-50 hover:text-blue-700"
          aria-label="Toggle sidebar"
        >
          <ChevronLeft className={cn('h-4 w-4 transition-transform', !open && 'rotate-180')} />
        </button>
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto p-2">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active =
            pathname === href ||
            (href !== ROUTES.DASHBOARD && pathname.startsWith(`${href}/`)) ||
            (href === ROUTES.BLOGS && pathname.startsWith('/blogs'));

          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'group flex items-center gap-2.5 rounded-md px-2 py-2 text-sm font-medium transition-colors duration-150',
                !open && 'justify-center px-0',
                active
                  ? 'bg-blue-600 text-white shadow-md hover:bg-blue-700'
                  : 'text-slate-600 hover:bg-blue-50 hover:text-blue-700'
              )}
            >
              <Icon
                className={cn(
                  'h-5 w-5 shrink-0 transition-colors',
                  active ? 'text-white' : 'text-slate-500 group-hover:text-blue-600'
                )}
              />
              {open && (
                <span className={cn(active ? 'text-white' : 'text-inherit')}>{label}</span>
              )}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
