'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useAuth } from '@/lib/auth/provider';
import { canAccessPage } from '@/lib/auth/rules';
import { AppShell } from '@/components/layout/app-shell';

export function ProtectedPage({ page, children }: { page: string; children: React.ReactNode }) {
  const { appUser, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!appUser) router.replace('/login');
    else if (!canAccessPage(appUser.role, page)) router.replace('/unauthorized');
  }, [appUser, loading, page, router]);

  if (loading || !appUser || !canAccessPage(appUser.role, page)) {
    return <div className="p-6 text-sm">Loading...</div>;
  }

  return <AppShell>{children}</AppShell>;
}
