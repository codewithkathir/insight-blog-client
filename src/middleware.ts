import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const authPaths = ['/login', '/register'];
const adminPaths = [
  '/dashboard',
  '/blogs/new',
  '/categories',
  '/tags',
  '/users',
  '/comments',
  '/settings',
  '/analytics',
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('auth_token')?.value;

  const isAuthPage = authPaths.some((p) => pathname.startsWith(p));
  const isAdminPage =
    adminPaths.some((p) => pathname === p || pathname.startsWith(`${p}/`)) ||
    pathname.startsWith('/blogs/edit/') ||
    pathname === '/blogs/new/preview' ||
    pathname.includes('/preview');

  if (token && isAuthPage) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  if (!token && isAdminPage) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if (!token && pathname.startsWith('/blogs/new')) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|uploads).*)'],
};
