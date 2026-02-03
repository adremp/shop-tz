import { fetchProducts } from '@/lib/api';
import { getErrorMessage } from '@/lib/errors';
import type { Product } from '@/lib/types';

export async function getProducts(limit = 12): Promise<{ products: Product[]; error: string | null }> {
  try {
    const data = await fetchProducts(limit);
    return { products: data.products, error: null };
  } catch (error) {
    return { products: [], error: getErrorMessage(error, 'Unable to load products right now.') };
  }
}
