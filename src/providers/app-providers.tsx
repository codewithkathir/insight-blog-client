'use client';

import { ThemeProvider } from 'next-themes';
import { Toaster } from 'sonner';
import { ReduxProvider } from '@/store/provider';
import { AuthProvider } from './auth-provider';

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ReduxProvider>
      <AuthProvider>
        <ThemeProvider attribute="class" defaultTheme="light" forcedTheme="light" enableSystem={false}>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              classNames: {
                toast: 'bg-white border border-slate-200 text-slate-900 shadow-lg',
                success: 'bg-white text-slate-900',
                error: 'bg-white text-red-700',
              },
            }}
          />
        </ThemeProvider>
      </AuthProvider>
    </ReduxProvider>
  );
}
