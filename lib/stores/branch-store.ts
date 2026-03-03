import { create } from 'zustand';

interface BranchStore {
  selectedBranch: string;
  setSelectedBranch: (branchId: string) => void;
}

export const useBranchStore = create<BranchStore>((set) => ({
  selectedBranch: 'branch-a',
  setSelectedBranch: (selectedBranch) => set({ selectedBranch })
}));
