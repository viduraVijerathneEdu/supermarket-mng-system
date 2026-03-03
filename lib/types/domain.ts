export type Role = 'OWNER' | 'MANAGER' | 'CASHIER';

export interface AppUser {
  uid: string;
  email: string;
  role: Role;
  assignedBranches: string[];
  orgId: string;
}

export interface Branch {
  id: string;
  name: string;
  code: string;
}

export interface Product {
  id: string;
  barcode: string;
  sku: string;
  name: string;
  category: string;
  cost: number;
  sellingPrice: number;
  reorderLevel: number;
  imageUrl?: string;
}
