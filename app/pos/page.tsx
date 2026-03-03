'use client';

import { useEffect, useState } from 'react';
import { ProtectedPage } from '@/components/layout/protected-page';
import { Card } from '@/components/ui/card';
import { usePosStore } from '@/lib/stores/pos-store';
import { cacheProducts, searchCachedProducts } from '@/lib/cache/product-cache';
import type { Product } from '@/lib/types/domain';

const demoProducts: Product[] = [
  { id: '1', barcode: '8900001', sku: 'MILK-1L', name: 'Milk 1L', category: 'Dairy', cost: 0.9, sellingPrice: 1.2, reorderLevel: 20 },
  { id: '2', barcode: '8900002', sku: 'BREAD-W', name: 'Wheat Bread', category: 'Bakery', cost: 1, sellingPrice: 1.6, reorderLevel: 20 },
  { id: '3', barcode: '8900003', sku: 'RICE-5K', name: 'Rice 5kg', category: 'Groceries', cost: 8, sellingPrice: 10.5, reorderLevel: 10 }
];

export default function PosPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const cart = usePosStore((s) => s.cart);
  const addLine = usePosStore((s) => s.addLine);
  const updateQty = usePosStore((s) => s.updateQty);
  const removeLine = usePosStore((s) => s.removeLine);
  const subtotal = usePosStore((s) => s.subtotal);

  useEffect(() => {
    void cacheProducts(demoProducts);
  }, []);

  useEffect(() => {
    let active = true;
    const run = async () => {
      if (!query) return setResults([]);
      const found = await searchCachedProducts(query);
      if (active) setResults(found.slice(0, 10));
    };
    void run();
    return () => {
      active = false;
    };
  }, [query]);

  const total = subtotal().toFixed(2);

  return (
    <ProtectedPage page="pos">
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <h2 className="mb-3 text-xl font-semibold">Fast POS</h2>
          <input
            autoFocus
            placeholder="Scan barcode or search by SKU / name"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="mb-3 w-full rounded-md border p-2"
          />
          <div className="space-y-2">
            {results.map((product) => (
              <button
                key={product.id}
                onClick={() => addLine({ productId: product.id, name: product.name, price: product.sellingPrice })}
                className="flex w-full justify-between rounded-md border p-2 text-left hover:bg-muted"
              >
                <span>{product.name}</span>
                <span>${product.sellingPrice.toFixed(2)}</span>
              </button>
            ))}
          </div>
        </Card>
        <Card>
          <h3 className="mb-2 font-semibold">Cart</h3>
          <div className="space-y-2">
            {cart.map((line) => (
              <div key={line.productId} className="rounded border p-2">
                <div className="flex items-center justify-between">
                  <p className="text-sm">{line.name}</p>
                  <button onClick={() => removeLine(line.productId)} className="text-xs text-red-500">Remove</button>
                </div>
                <div className="mt-1 flex items-center justify-between">
                  <input
                    className="w-20 rounded border p-1"
                    type="number"
                    min={1}
                    value={line.qty}
                    onChange={(e) => updateQty(line.productId, Number(e.target.value))}
                  />
                  <p>${(line.price * line.qty).toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-lg font-bold">Total: ${total}</p>
          <div className="mt-3 grid grid-cols-3 gap-2 text-sm">
            <button className="rounded bg-primary px-2 py-2 text-white">Cash</button>
            <button className="rounded bg-primary px-2 py-2 text-white">Card</button>
            <button className="rounded bg-primary px-2 py-2 text-white">QR</button>
          </div>
          <div className="mt-3 flex gap-2 text-xs">
            <button className="rounded border px-2 py-1">Start Shift</button>
            <button className="rounded border px-2 py-1">End Shift</button>
            <button className="rounded border px-2 py-1">Refund (Mgr)</button>
          </div>
        </Card>
      </div>
    </ProtectedPage>
  );
}
