import { getProducts, getCategories } from '@/lib/api';
import { ProductList } from '@/components/ProductList';
import { Store } from 'lucide-react';

export default async function Home() {
  const [productsData, categories] = await Promise.all([
    getProducts(100),
    getCategories()
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-white border-b sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <Store className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-slate-900">Product Store</h1>
          </div>
          <p className="text-slate-600 mt-2">
            Discover our collection of {productsData.total} premium products
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <ProductList
          initialProducts={productsData.products}
          categories={categories}
        />
      </main>

      <footer className="bg-slate-900 text-white py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-slate-400">
            © 2025 Product Store. Built with Next.js and Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
}
