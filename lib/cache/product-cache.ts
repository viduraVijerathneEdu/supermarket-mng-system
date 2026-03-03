import { openDB } from 'idb';
import type { Product } from '@/lib/types/domain';

const DB_NAME = 'supermarket-pos-cache';

export const getProductDb = () =>
  openDB(DB_NAME, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains('products')) {
        db.createObjectStore('products', { keyPath: 'id' });
      }
    }
  });

export const cacheProducts = async (products: Product[]) => {
  const db = await getProductDb();
  const tx = db.transaction('products', 'readwrite');
  await Promise.all(products.map((p) => tx.store.put(p)));
  await tx.done;
};

export const searchCachedProducts = async (query: string) => {
  const db = await getProductDb();
  const all = (await db.getAll('products')) as Product[];
  const q = query.trim().toLowerCase();
  return all.filter(
    (product) =>
      product.name.toLowerCase().includes(q) ||
      product.barcode.toLowerCase().includes(q) ||
      product.sku.toLowerCase().includes(q)
  );
};
