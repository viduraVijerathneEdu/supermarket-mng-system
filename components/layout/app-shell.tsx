'use client';

import { Sidebar } from '@/components/layout/sidebar';
import { ThemeToggle } from '@/components/layout/theme-toggle';
import { BranchSelector } from '@/components/layout/branch-selector';
import { useAuth } from '@/lib/auth/provider';

export function AppShell({ children }: { children: React.ReactNode }) {
  const { logout } = useAuth();

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1">
        <header className="flex items-center justify-between border-b border-muted p-4">
          <BranchSelector />
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button onClick={() => logout()} className="rounded-md border border-muted px-3 py-1 text-sm">
              Sign out
            </button>
          </div>
        </header>
        <section className="p-4">{children}</section>
      </main>
    </div>
  );
}
