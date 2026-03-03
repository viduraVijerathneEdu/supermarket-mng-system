'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth/provider';
import { canAccessPage } from '@/lib/auth/rules';

const navItems = [
  'dashboard',
  'pos',
  'inventory',
  'purchases',
  'expenses',
  'reports',
  'settings'
];

export function Sidebar() {
  const pathname = usePathname();
  const { appUser } = useAuth();
  if (!appUser) return null;

  return (
    <aside className="w-60 border-r border-muted p-4">
      <h2 className="mb-6 text-lg font-semibold">Supermarket OS</h2>
      <nav className="space-y-2">
        {navItems
          .filter((item) => canAccessPage(appUser.role, item))
          .map((item) => {
            const href = `/${item}`;
            const active = pathname.startsWith(href);
            return (
              <Link
                key={item}
                href={href}
                className={`block rounded px-3 py-2 text-sm capitalize ${
                  active ? 'bg-primary text-white' : 'hover:bg-muted'
                }`}
              >
                {item}
              </Link>
            );
          })}
      </nav>
    </aside>
  );
}
