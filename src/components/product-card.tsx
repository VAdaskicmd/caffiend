import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CheckCircle, ShoppingBag } from "@phosphor-icons/react";
import { useMutation } from "@animaapp/playground-react-sdk";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import type { Product, ProductVariant } from "@/types/store";

type ProductCardProps = {
  product: Product;
  variants: ProductVariant[];
  onAdded?: () => void;
};

export function ProductCard({ product, variants, onAdded }: ProductCardProps) {
  const navigate = useNavigate();
  const { create, isPending } = useMutation("CartItem");
  const colors = useMemo(() => {
    const map = new Map<string, ProductVariant>();
    variants.forEach((variant) => {
      if (!map.has(variant.colorName)) {
        map.set(variant.colorName, variant);
      }
    });
    return Array.from(map.values());
  }, [variants]);

  const [selectedColor, setSelectedColor] = useState<
    ProductVariant | undefined
  >(colors[0]);
  const [added, setAdded] = useState(false);

  const handleQuickAdd = async () => {
    const quickVariant = variants.find((variant) => variant.stockQuantity > 0);
    if (!quickVariant) {
      navigate(`/product/${product.slug}`);
      return;
    }

    try {
      await create({ variantId: quickVariant.id, quantity: 1 });
      setAdded(true);
      onAdded?.();
      window.setTimeout(() => setAdded(false), 1400);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-primary">
      <Link to={`/product/${product.slug}`} className="block overflow-hidden">
        <img
          src={selectedColor?.imageUrl || product.mainImageUrl}
          alt={product.name}
          loading="lazy"
          className="aspect-[4/5] w-full object-cover transition-transform duration-200 ease-in group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex flex-wrap gap-2">
          {product.isNew && (
            <Badge className="bg-tertiary text-tertiary-foreground hover:bg-tertiary">
              New
            </Badge>
          )}
          {product.isBestSeller && (
            <Badge className="bg-secondary text-secondary-foreground hover:bg-secondary">
              Best Seller
            </Badge>
          )}
        </div>

        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.12em] text-gray-300">
            {product.collection}
          </p>
          <Link
            to={`/product/${product.slug}`}
            className="text-lg text-primary-foreground hover:text-tertiary"
          >
            {product.name}
          </Link>
          <p className="text-sm text-gray-100">{product.shortDescriptor}</p>
          <p className="text-base text-primary-foreground">
            {formatPrice(product.price)}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {colors.map((variant) => {
            const active = selectedColor?.colorName === variant.colorName;
            return (
              <button
                key={variant.id}
                type="button"
                aria-label={`Select ${variant.colorName}`}
                aria-pressed={active}
                onClick={() => setSelectedColor(variant)}
                className="flex h-11 w-11 items-center justify-center rounded-pill border border-border bg-secondary/20"
              >
                <span
                  className={
                    active
                      ? "h-6 w-6 rounded-full border-2 border-neutral"
                      : "h-6 w-6 rounded-full border border-gray-200"
                  }
                  style={{ backgroundColor: variant.colorHex }}
                />
              </button>
            );
          })}
        </div>

        <div className="mt-auto">
          <Button
            type="button"
            onClick={handleQuickAdd}
            disabled={isPending || !product.inStock}
            className="w-full bg-secondary text-secondary-foreground hover:bg-tertiary"
          >
            {added ? (
              <span className="flex items-center justify-center gap-2">
                <CheckCircle size={32} weight="regular" />
                Added
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <ShoppingBag size={32} weight="regular" />
                {product.inStock ? "Quick add" : "View options"}
              </span>
            )}
          </Button>
        </div>
      </div>
    </article>
  );
}
