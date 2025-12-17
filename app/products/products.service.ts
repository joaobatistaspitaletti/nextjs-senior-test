import { unstable_cache } from 'next/cache';

const cachedProducts: any[] = [];

const getCachedProducts = unstable_cache(async () => {
  const res = await fetch('https://fakestoreapi.com/products');
  const data = await res.json();

  cachedProducts.push(...data);

  return cachedProducts;
}, ['products']);

export async function getProducts() {
  return getCachedProducts();
}
