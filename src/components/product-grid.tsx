import type { Product, ProductVariant } from "@/types/store";
import { ProductCard } from "@/components/product-card";

type ProductGridProps = {
  products: Product[];
  variants: ProductVariant[];
  onAdded?: () => void;
};

export function ProductGrid({ products, variants, onAdded }: ProductGridProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          variants={variants.filter(
            (variant) => variant.productId === product.id,
          )}
          onAdded={onAdded}
        />
      ))}
    </div>
  );
}
