'use client';

import { useBranchStore } from '@/lib/stores/branch-store';
import { useAuth } from '@/lib/auth/provider';

const branchOptions = [
  { id: 'branch-a', name: 'Branch A' },
  { id: 'branch-b', name: 'Branch B' },
  { id: 'branch-c', name: 'Branch C' }
];

export function BranchSelector() {
  const { selectedBranch, setSelectedBranch } = useBranchStore();
  const { appUser } = useAuth();

  const allowed = appUser?.role === 'OWNER'
    ? branchOptions
    : branchOptions.filter((b) => appUser?.assignedBranches.includes(b.id));

  return (
    <select
      value={selectedBranch}
      onChange={(e) => setSelectedBranch(e.target.value)}
      className="rounded-md border border-muted bg-transparent px-2 py-1 text-sm"
    >
      {allowed.map((branch) => (
        <option key={branch.id} value={branch.id} className="text-black">
          {branch.name}
        </option>
      ))}
      {appUser?.role === 'OWNER' && <option value="overall">Overall</option>}
    </select>
  );
}
