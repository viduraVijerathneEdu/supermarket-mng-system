import { create } from 'zustand';

export interface CartLine {
  productId: string;
  name: string;
  price: number;
  qty: number;
  discount: number;
}

interface PosState {
  cart: CartLine[];
  addLine: (line: Omit<CartLine, 'qty' | 'discount'>) => void;
  updateQty: (productId: string, qty: number) => void;
  removeLine: (productId: string) => void;
  clear: () => void;
  subtotal: () => number;
}

export const usePosStore = create<PosState>((set, get) => ({
  cart: [],
  addLine: (line) =>
    set((state) => {
      const existing = state.cart.find((c) => c.productId === line.productId);
      if (existing) {
        return {
          cart: state.cart.map((c) =>
            c.productId === line.productId ? { ...c, qty: c.qty + 1 } : c
          )
        };
      }
      return { cart: [...state.cart, { ...line, qty: 1, discount: 0 }] };
    }),
  updateQty: (productId, qty) =>
    set((state) => ({
      cart: state.cart.map((c) => (c.productId === productId ? { ...c, qty } : c))
    })),
  removeLine: (productId) =>
    set((state) => ({ cart: state.cart.filter((c) => c.productId !== productId) })),
  clear: () => set({ cart: [] }),
  subtotal: () => get().cart.reduce((acc, line) => acc + line.price * line.qty - line.discount, 0)
}));
