import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import type { FilterState, Product, ProductVariant } from "@/types/store";

const DEFAULT_MIN = 0;
const DEFAULT_MAX = 200;

export function useCatalogFilters(
  products: Product[] = [],
  variants: ProductVariant[] = [],
) {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters: FilterState = {
    search: searchParams.get("search") || "",
    collection: searchParams.get("collection") || "All",
    sizes: searchParams.get("sizes")?.split(",").filter(Boolean) || [],
    colors: searchParams.get("colors")?.split(",").filter(Boolean) || [],
    priceRange: [
      Number(searchParams.get("min") || DEFAULT_MIN),
      Number(searchParams.get("max") || DEFAULT_MAX),
    ],
    sort: searchParams.get("sort") || "featured",
    inStockOnly: searchParams.get("stock") === "1",
  };

  const variantMap = useMemo(() => {
    return variants.reduce<Record<string, ProductVariant[]>>((acc, variant) => {
      acc[variant.productId] = acc[variant.productId] || [];
      acc[variant.productId].push(variant);
      return acc;
    }, {});
  }, [variants]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (filters.search.trim()) {
      const query = filters.search.trim().toLowerCase();
      result = result.filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.shortDescriptor.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query),
      );
    }

    if (filters.collection !== "All") {
      result = result.filter(
        (product) => product.collection === filters.collection,
      );
    }

    result = result.filter(
      (product) =>
        product.price >= filters.priceRange[0] &&
        product.price <= filters.priceRange[1],
    );

    if (filters.inStockOnly) {
      result = result.filter((product) => product.inStock);
    }

    if (filters.sizes.length || filters.colors.length) {
      result = result.filter((product) => {
        const productVariants = variantMap[product.id] || [];
        const matchesSize =
          !filters.sizes.length ||
          productVariants.some((variant) =>
            filters.sizes.includes(variant.size),
          );
        const matchesColor =
          !filters.colors.length ||
          productVariants.some((variant) =>
            filters.colors.includes(variant.colorName),
          );
        return matchesSize && matchesColor;
      });
    }

    switch (filters.sort) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        result.sort(
          (a, b) =>
            Number(new Date(b.createdAt)) - Number(new Date(a.createdAt)),
        );
        break;
      default:
        result.sort(
          (a, b) =>
            Number(b.isBestSeller) - Number(a.isBestSeller) ||
            Number(b.isNew) - Number(a.isNew),
        );
    }

    return result;
  }, [filters, products, variantMap]);

  const setParam = (key: string, value?: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next);
  };

  const updateFilters = {
    setSearch: (value: string) => setParam("search", value || undefined),
    setCollection: (value: string) =>
      setParam("collection", value === "All" ? undefined : value),
    setSizes: (values: string[]) =>
      setParam("sizes", values.length ? values.join(",") : undefined),
    setColors: (values: string[]) =>
      setParam("colors", values.length ? values.join(",") : undefined),
    setPriceRange: (value: [number, number]) => {
      setParam("min", String(value[0]));
      setParam("max", String(value[1]));
    },
    setSort: (value: string) =>
      setParam("sort", value === "featured" ? undefined : value),
    setInStockOnly: (value: boolean) =>
      setParam("stock", value ? "1" : undefined),
    clearAll: () => setSearchParams(new URLSearchParams()),
  };

  return { filters, filteredProducts, updateFilters };
}
