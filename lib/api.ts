import { Product, ProductsResponse } from '@/types/product';

const API_BASE = 'https://dummyjson.com';

export async function getProducts(limit: number = 100): Promise<ProductsResponse> {
  const res = await fetch(`${API_BASE}/products?limit=${limit}`, {
    next: { revalidate: 3600 }
  });

  if (!res.ok) {
    throw new Error('Failed to fetch products');
  }

  return res.json();
}

export async function getProductsByCategory(category: string): Promise<ProductsResponse> {
  const res = await fetch(`${API_BASE}/products/category/${category}`, {
    next: { revalidate: 3600 }
  });

  if (!res.ok) {
    throw new Error('Failed to fetch products by category');
  }

  return res.json();
}

export async function getCategories(): Promise<string[]> {
  const res = await fetch(`${API_BASE}/products/category-list`, {
    next: { revalidate: 3600 }
  });

  if (!res.ok) {
    throw new Error('Failed to fetch categories');
  }

  return res.json();
}

export async function getProduct(id: number): Promise<Product> {
  const res = await fetch(`${API_BASE}/products/${id}`, {
    next: { revalidate: 3600 }
  });

  if (!res.ok) {
    throw new Error('Failed to fetch product');
  }

  return res.json();
}
