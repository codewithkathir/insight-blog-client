'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/constants/routes';

export function PublicNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link
          href={ROUTES.HOME}
          className="text-xl font-bold text-slate-900 transition-colors hover:text-slate-700"
        >
          AI Blog
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          <Link
            href={ROUTES.HOME}
            className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
          >
            Home
          </Link>
          <Link
            href="/blogs"
            className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
          >
            Blogs
          </Link>
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <Button variant="ghost" size="icon" className="text-slate-500">
            <Search className="h-4 w-4" />
          </Button>
          <Button variant="outline" asChild>
            <Link href={ROUTES.LOGIN}>Login</Link>
          </Button>
          <Button asChild>
            <Link href={ROUTES.DASHBOARD}>Dashboard</Link>
          </Button>
        </div>
        <button
          type="button"
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>
      {mobileOpen && (
        <nav className="border-t border-slate-200 bg-white p-4 md:hidden">
          <Link
            href={ROUTES.HOME}
            className="block py-2 text-slate-700 hover:text-slate-900"
            onClick={() => setMobileOpen(false)}
          >
            Home
          </Link>
          <Link
            href="/blogs"
            className="block py-2 text-slate-700 hover:text-slate-900"
            onClick={() => setMobileOpen(false)}
          >
            Blogs
          </Link>
          <Link
            href={ROUTES.LOGIN}
            className="block py-2 text-slate-700 hover:text-slate-900"
            onClick={() => setMobileOpen(false)}
          >
            Login
          </Link>
        </nav>
      )}
    </header>
  );
}
