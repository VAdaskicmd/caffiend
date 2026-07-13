import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@animaapp/playground-react-sdk";
import { SeoHead } from "@/components/seo-head";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProductGrid } from "@/components/product-grid";
import { ProductMediaGallery } from "@/components/product-media-gallery";
import { ProductOptionsPanel } from "@/components/product-options-panel";
import type { Product, ProductVariant } from "@/types/store";

type ProductPageProps = {
  onCartOpen: () => void;
};

export function ProductPage({ onCartOpen }: ProductPageProps) {
  const { slug = "" } = useParams();
  const { data: products = [], isPending: productsPending } = useQuery(
    "Product",
  ) as { data: Product[]; isPending: boolean };
  const { data: variants = [] } = useQuery("ProductVariant") as {
    data: ProductVariant[];
  };
  const product = useMemo(
    () => products.find((entry) => entry.slug === slug),
    [products, slug],
  );
  const productVariants = useMemo(
    () => variants.filter((variant) => variant.productId === product?.id),
    [product?.id, variants],
  );
  const [selectedVariant, setSelectedVariant] = useState<
    ProductVariant | undefined
  >(undefined);

  useEffect(() => {
    if (productVariants.length) {
      setSelectedVariant(productVariants[0]);
    }
  }, [productVariants]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter(
        (entry) =>
          entry.id !== product.id && entry.collection === product.collection,
      )
      .slice(0, 4);
  }, [product, products]);

  if (productsPending) {
    return (
      <div className="px-8 py-16">
        <p className="text-sm text-gray-100">Loading product...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="px-8 py-16">
        <p className="text-base text-primary-foreground">Product not found.</p>
        <Link
          to="/shop"
          className="mt-4 inline-flex text-sm text-tertiary underline underline-offset-4 hover:text-primary-foreground"
        >
          Return to shop
        </Link>
      </div>
    );
  }

  return (
    <div className="px-8 py-16 md:py-24">
      <SeoHead
        title={`CAFFIEND | ${product.name}`}
        description={product.shortDescriptor}
        canonicalPath={`/product/${product.slug}`}
      />

      <div className="mx-auto max-w-7xl space-y-12">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Shop", href: "/shop" },
            {
              label: product.collection,
              href: `/collection/${product.collection.toLowerCase().replace(/\s+/g, "-")}`,
            },
            { label: product.name },
          ]}
        />

        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <ProductMediaGallery
            variants={productVariants}
            selectedVariant={selectedVariant}
            onSelectVariant={setSelectedVariant}
          />
          <ProductOptionsPanel
            product={product}
            variants={productVariants}
            selectedVariant={selectedVariant}
            onVariantChange={setSelectedVariant}
            onAdded={onCartOpen}
          />
        </div>

        <section className="space-y-6">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.16em] text-gray-200">
              Related products
            </p>
            <h2 className="text-3xl text-primary-foreground">
              More from {product.collection}
            </h2>
          </div>
          <ProductGrid
            products={relatedProducts}
            variants={variants}
            onAdded={onCartOpen}
          />
        </section>
      </div>
    </div>
  );
}
