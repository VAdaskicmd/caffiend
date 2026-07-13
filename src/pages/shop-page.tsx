import { useMemo, useState } from "react";
import { useQuery } from "@animaapp/playground-react-sdk";
import { Button } from "@/components/ui/button";
import { SeoHead } from "@/components/seo-head";
import { FilterBar } from "@/components/filter-bar";
import { ProductGrid } from "@/components/product-grid";
import { useCatalogFilters } from "@/hooks/useCatalogFilters";
import type { Product, ProductVariant } from "@/types/store";

type ShopPageProps = {
  collection?: string;
};

export function ShopPage({ collection }: ShopPageProps) {
  const {
    data: products = [],
    isPending: productsPending,
    error: productsError,
  } = useQuery("Product", {
    orderBy: { createdAt: "desc" },
  }) as { data: Product[]; isPending: boolean; error: Error | null };
  const { data: variants = [] } = useQuery("ProductVariant") as {
    data: ProductVariant[];
  };
  const { filters, filteredProducts, updateFilters } = useCatalogFilters(
    products,
    variants,
  );
  const [visibleCount, setVisibleCount] = useState(8);

  const routeAwareProducts = useMemo(() => {
    if (!collection) return filteredProducts;
    return filteredProducts.filter(
      (product) =>
        product.collection.toLowerCase().replace(/\s+/g, "-") === collection,
    );
  }, [collection, filteredProducts]);

  return (
    <div className="px-8 py-16 md:py-24">
      <SeoHead
        title={
          collection
            ? `CAFFIEND | ${collection === "coffeehouse" ? "Coffeehouse Collection" : "Dark Roast Collection"}`
            : "CAFFIEND | Shop"
        }
        description="Browse CAFFIEND's premium catalog with collection, size, color, price, and availability filters."
        canonicalPath={collection ? `/collection/${collection}` : "/shop"}
      />

      <div className="mx-auto max-w-7xl space-y-8">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.16em] text-gray-200">
            {collection ? "Collection" : "Catalog"}
          </p>
          <h1 className="text-4xl text-primary-foreground">
            {collection
              ? collection === "coffeehouse"
                ? "Coffeehouse Collection"
                : "Dark Roast Collection"
              : "Shop all products"}
          </h1>
          <p className="text-base text-gray-100">
            {routeAwareProducts.length} results
          </p>
        </div>

        <FilterBar
          filters={{
            ...filters,
            collection: collection
              ? collection === "coffeehouse"
                ? "Coffeehouse"
                : "Dark Roast"
              : filters.collection,
          }}
          variants={variants}
          onSearchChange={updateFilters.setSearch}
          onCollectionChange={updateFilters.setCollection}
          onSizesChange={updateFilters.setSizes}
          onColorsChange={updateFilters.setColors}
          onPriceRangeChange={updateFilters.setPriceRange}
          onSortChange={updateFilters.setSort}
          onInStockChange={updateFilters.setInStockOnly}
          onClearAll={updateFilters.clearAll}
        />

        {productsPending ? (
          <p className="text-sm text-gray-100">Loading catalog...</p>
        ) : productsError ? (
          <p className="text-sm text-gray-100">
            We could not load the catalog right now.
          </p>
        ) : routeAwareProducts.length === 0 ? (
          <div className="rounded-xl border border-border bg-primary p-8">
            <p className="text-base text-primary-foreground">
              No products match your filters.
            </p>
          </div>
        ) : (
          <>
            <ProductGrid
              products={routeAwareProducts.slice(0, visibleCount)}
              variants={variants}
            />
            {visibleCount < routeAwareProducts.length && (
              <div className="flex justify-center">
                <Button
                  type="button"
                  onClick={() => setVisibleCount((current) => current + 8)}
                  className="bg-secondary text-secondary-foreground hover:bg-tertiary"
                >
                  Load more
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
