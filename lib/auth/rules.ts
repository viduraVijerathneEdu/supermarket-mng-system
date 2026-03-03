import type { Role } from '@/lib/types/domain';

export const rolePermissions: Record<Role, string[]> = {
  OWNER: ['dashboard', 'pos', 'inventory', 'purchases', 'expenses', 'reports', 'settings'],
  MANAGER: ['dashboard', 'inventory', 'purchases', 'expenses', 'reports', 'pos'],
  CASHIER: ['dashboard', 'pos']
};

export const canAccessPage = (role: Role, page: string) => rolePermissions[role].includes(page);

export const canAccessBranch = (role: Role, requestedBranch: string, assigned: string[]) =>
  role === 'OWNER' || assigned.includes(requestedBranch);
