import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getProduct, getProducts } from '@/lib/api';
import { ProductImageCarousel } from '@/components/ProductImageCarousel';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Star, Package, Truck, ShieldCheck } from 'lucide-react';

interface ProductPageProps {
  params: {
    id: string;
  };
}

export async function generateStaticParams() {
  const productsData = await getProducts(100);

  return productsData.products.map((product) => ({
    id: product.id.toString(),
  }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const product = await getProduct(Number(params.id));

  return {
    title: `${product.title} | Product Details`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProduct(Number(params.id));

  if (!product) {
    notFound();
  }

  const isInStock = product.availabilityStatus === 'In Stock';

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <Link href="/">
          <Button variant="ghost" className="mb-6 -ml-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Products
          </Button>
        </Link>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <div>
            <ProductImageCarousel images={product.images} title={product.title} />
          </div>

          <div className="space-y-6">
            <div>
              <Badge variant="secondary" className="mb-3">
                {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
              </Badge>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
                {product.title}
              </h1>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold text-lg">{product.rating.toFixed(1)}</span>
                </div>
                <span className="text-slate-500">
                  ({product.reviews?.length || 0} reviews)
                </span>
              </div>
              <p className="text-slate-600 leading-relaxed">{product.description}</p>
            </div>

            <Separator />

            <div className="space-y-4">
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold text-slate-900">
                  ${product.price.toFixed(2)}
                </span>
                {product.discountPercentage > 0 && (
                  <>
                    <span className="text-xl text-slate-500 line-through">
                      ${(product.price / (1 - product.discountPercentage / 100)).toFixed(2)}
                    </span>
                    <Badge className="bg-red-600 hover:bg-red-700">
                      Save {product.discountPercentage.toFixed(0)}%
                    </Badge>
                  </>
                )}
              </div>

              <div className="flex items-center gap-2">
                <Badge variant={isInStock ? 'default' : 'destructive'} className="text-sm">
                  {product.availabilityStatus}
                </Badge>
                {isInStock && (
                  <span className="text-sm text-slate-600">
                    {product.stock} units available
                  </span>
                )}
              </div>
            </div>

            <Separator />

            <Card>
              <CardContent className="pt-6 space-y-4">
                <div className="flex items-start gap-3">
                  <Package className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">Product Details</h3>
                    <p className="text-sm text-slate-600">Brand: {product.brand}</p>
                    <p className="text-sm text-slate-600">SKU: {product.sku}</p>
                    <p className="text-sm text-slate-600">Weight: {product.weight}g</p>
                  </div>
                </div>

                <Separator />

                <div className="flex items-start gap-3">
                  <Truck className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">Shipping Information</h3>
                    <p className="text-sm text-slate-600">{product.shippingInformation}</p>
                  </div>
                </div>

                <Separator />

                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">Warranty & Returns</h3>
                    <p className="text-sm text-slate-600 mb-1">{product.warrantyInformation}</p>
                    <p className="text-sm text-slate-600">{product.returnPolicy}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {product.reviews && product.reviews.length > 0 && (
              <>
                <Separator />
                <div>
                  <h2 className="text-2xl font-bold mb-4">Customer Reviews</h2>
                  <div className="space-y-4">
                    {product.reviews.slice(0, 3).map((review, index) => (
                      <Card key={index}>
                        <CardContent className="pt-6">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <span className="font-semibold">{review.rating}</span>
                            </div>
                            <span className="text-sm font-medium">{review.reviewerName}</span>
                          </div>
                          <p className="text-sm text-slate-600">{review.comment}</p>
                          <p className="text-xs text-slate-400 mt-2">
                            {new Date(review.date).toLocaleDateString()}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
