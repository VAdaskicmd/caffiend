import { useEffect, useState } from "react";
import type { ProductVariant } from "@/types/store";
import { cn } from "@/lib/utils";

type ProductMediaGalleryProps = {
  variants: ProductVariant[];
  selectedVariant?: ProductVariant;
  onSelectVariant: (variant: ProductVariant) => void;
};

export function ProductMediaGallery({
  variants,
  selectedVariant,
  onSelectVariant,
}: ProductMediaGalleryProps) {
  const [active, setActive] = useState<ProductVariant | undefined>(
    selectedVariant || variants[0],
  );

  useEffect(() => {
    setActive(selectedVariant || variants[0]);
  }, [selectedVariant, variants]);

  if (!active) {
    return (
      <div className="rounded-xl border border-border bg-primary p-8">
        <p className="text-sm text-gray-100">No media available.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-xl border border-border bg-primary">
        <img
          src={active.imageUrl}
          alt={active.colorName}
          className="aspect-[4/5] w-full object-cover"
        />
      </div>
      <div className="grid grid-cols-4 gap-4">
        {variants.map((variant) => (
          <button
            key={variant.id}
            type="button"
            onClick={() => {
              setActive(variant);
              onSelectVariant(variant);
            }}
            className={cn(
              "overflow-hidden rounded-lg border bg-primary",
              active.id === variant.id ? "border-tertiary" : "border-border",
            )}
            aria-label={`View ${variant.colorName} ${variant.size}`}
          >
            <img
              src={variant.imageUrl}
              alt={variant.colorName}
              loading="lazy"
              className="aspect-square w-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
