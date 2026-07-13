import { FunnelSimple, MagnifyingGlass, X } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import type { FilterState, ProductVariant } from "@/types/store";

type FilterBarProps = {
  filters: FilterState;
  variants: ProductVariant[];
  onSearchChange: (value: string) => void;
  onCollectionChange: (value: string) => void;
  onSizesChange: (value: string[]) => void;
  onColorsChange: (value: string[]) => void;
  onPriceRangeChange: (value: [number, number]) => void;
  onSortChange: (value: string) => void;
  onInStockChange: (value: boolean) => void;
  onClearAll: () => void;
};

const sizes = ["S", "M", "L", "XL", "XXL"];
const collections = ["All", "Coffeehouse", "Dark Roast"];
const sorts = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

export function FilterBar({
  filters,
  variants,
  onSearchChange,
  onCollectionChange,
  onSizesChange,
  onColorsChange,
  onPriceRangeChange,
  onSortChange,
  onInStockChange,
  onClearAll,
}: FilterBarProps) {
  const colorOptions = Array.from(
    new Map(variants.map((variant) => [variant.colorName, variant])).values(),
  );

  const toggleValue = (
    list: string[],
    value: string,
    handler: (values: string[]) => void,
  ) => {
    handler(
      list.includes(value)
        ? list.filter((item) => item !== value)
        : [...list, value],
    );
  };

  const activeChips = [
    ...(filters.collection !== "All"
      ? [{ key: "collection", label: filters.collection }]
      : []),
    ...filters.sizes.map((size) => ({ key: `size-${size}`, label: size })),
    ...filters.colors.map((color) => ({ key: `color-${color}`, label: color })),
    ...(filters.inStockOnly ? [{ key: "stock", label: "In stock" }] : []),
  ];

  return (
    <section className="rounded-xl border border-border bg-primary p-6">
      <div className="mb-6 flex items-center gap-3">
        <FunnelSimple size={32} weight="regular" className="text-tertiary" />
        <h2 className="text-xl text-primary-foreground">Filter and sort</h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        <label className="flex flex-col gap-2 lg:col-span-2">
          <span className="text-sm text-primary-foreground">
            Search products
          </span>
          <div className="flex h-12 items-center gap-3 rounded-lg border border-border bg-neutral px-4">
            <MagnifyingGlass
              size={32}
              weight="regular"
              className="text-gray-600"
            />
            <input
              value={filters.search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search hoodies, tees, and accessories"
              className="w-full bg-transparent text-sm text-neutral-foreground outline-none placeholder:text-gray-500"
            />
          </div>
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-sm text-primary-foreground">Collection</span>
          <select
            value={filters.collection}
            onChange={(event) => onCollectionChange(event.target.value)}
            className="h-12 rounded-lg border border-border bg-neutral px-4 text-sm text-neutral-foreground"
          >
            {collections.map((collection) => (
              <option key={collection} value={collection}>
                {collection}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-sm text-primary-foreground">Sort by</span>
          <select
            value={filters.sort}
            onChange={(event) => onSortChange(event.target.value)}
            className="h-12 rounded-lg border border-border bg-neutral px-4 text-sm text-neutral-foreground"
          >
            {sorts.map((sort) => (
              <option key={sort.value} value={sort.value}>
                {sort.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-4">
        <div>
          <p className="mb-3 text-sm text-primary-foreground">Sizes</p>
          <div className="grid grid-cols-2 gap-3">
            {sizes.map((size) => (
              <label
                key={size}
                className="flex items-center gap-3 rounded-lg border border-border px-4 py-3"
              >
                <Checkbox
                  checked={filters.sizes.includes(size)}
                  onCheckedChange={() =>
                    toggleValue(filters.sizes, size, onSizesChange)
                  }
                  className="border-border data-[state=checked]:bg-secondary data-[state=checked]:text-secondary-foreground"
                />
                <span className="text-sm text-gray-100">{size}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-3 text-sm text-primary-foreground">Colors</p>
          <div className="flex flex-wrap gap-3">
            {colorOptions.map((color) => {
              const active = filters.colors.includes(color.colorName);
              return (
                <button
                  key={color.id}
                  type="button"
                  onClick={() =>
                    toggleValue(filters.colors, color.colorName, onColorsChange)
                  }
                  className={cn(
                    "flex items-center gap-3 rounded-pill border px-4 py-3",
                    active
                      ? "border-tertiary bg-secondary text-secondary-foreground"
                      : "border-border bg-primary text-primary-foreground",
                  )}
                >
                  <span
                    className="h-5 w-5 rounded-full border border-gray-100"
                    style={{ backgroundColor: color.colorHex }}
                  />
                  <span className="text-sm">{color.colorName}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="mb-3 text-sm text-primary-foreground">Price range</p>
          <div className="rounded-lg border border-border px-4 py-5">
            <Slider
              value={filters.priceRange}
              min={0}
              max={200}
              step={5}
              onValueChange={(value) =>
                onPriceRangeChange([value[0], value[1]] as [number, number])
              }
            />
            <div className="mt-4 flex items-center justify-between text-sm text-gray-100">
              <span>${filters.priceRange[0]}</span>
              <span>${filters.priceRange[1]}</span>
            </div>
          </div>
        </div>

        <div>
          <p className="mb-3 text-sm text-primary-foreground">Availability</p>
          <div className="flex items-center justify-between rounded-lg border border-border px-4 py-4">
            <span className="text-sm text-gray-100">In stock only</span>
            <Switch
              checked={filters.inStockOnly}
              onCheckedChange={onInStockChange}
            />
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {activeChips.map((chip) => (
          <span
            key={chip.key}
            className="inline-flex items-center gap-2 rounded-pill bg-secondary px-4 py-2 text-sm text-secondary-foreground"
          >
            {chip.label}
            <X size={32} weight="regular" />
          </span>
        ))}
        <Button
          type="button"
          onClick={onClearAll}
          className="bg-neutral text-neutral-foreground hover:bg-gray-200"
        >
          Clear all
        </Button>
      </div>
    </section>
  );
}
