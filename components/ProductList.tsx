'use client';

import { useState, useMemo } from 'react';
import { Product, SortOrder } from '@/types/product';
import { ProductCard } from './ProductCard';
import { ProductFilters } from './ProductFilters';

interface ProductListProps {
  initialProducts: Product[];
  categories: string[];
}

export function ProductList({ initialProducts, categories }: ProductListProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = initialProducts;

    if (selectedCategory !== 'all') {
      filtered = initialProducts.filter(
        (product) => product.category === selectedCategory
      );
    }

    const sorted = [...filtered].sort((a, b) => {
      if (sortOrder === 'asc') {
        return a.price - b.price;
      } else {
        return b.price - a.price;
      }
    });

    return sorted;
  }, [initialProducts, selectedCategory, sortOrder]);

  return (
    <div>
      <ProductFilters
        categories={categories}
        selectedCategory={selectedCategory}
        sortOrder={sortOrder}
        onCategoryChange={setSelectedCategory}
        onSortOrderChange={setSortOrder}
      />

      {filteredAndSortedProducts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-slate-500 text-lg">No products found in this category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredAndSortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
