import { useMemo, useState } from "react";
import { WarningCircle, ShoppingBag } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import { useMutation, useQuery } from "@animaapp/playground-react-sdk";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatPrice } from "@/lib/utils";
import { ReviewSummary } from "@/components/review-summary";
import type { Product, ProductVariant, Review } from "@/types/store";

type ProductOptionsPanelProps = {
  product: Product;
  variants: ProductVariant[];
  selectedVariant?: ProductVariant;
  onVariantChange: (variant: ProductVariant) => void;
  onAdded: () => void;
};

export function ProductOptionsPanel({
  product,
  variants,
  selectedVariant,
  onVariantChange,
  onAdded,
}: ProductOptionsPanelProps) {
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState(selectedVariant?.size || "");
  const [color, setColor] = useState(selectedVariant?.colorName || "");
  const [localError, setLocalError] = useState("");
  const { create, isPending } = useMutation("CartItem");
  const { data: reviews = [] } = useQuery("Review", {
    where: { productId: product.id },
  }) as { data: Review[] };

  const colors = useMemo(
    () => Array.from(new Set(variants.map((variant) => variant.colorName))),
    [variants],
  );
  const sizes = useMemo(
    () => Array.from(new Set(variants.map((variant) => variant.size))),
    [variants],
  );

  const currentVariant = useMemo(() => {
    return (
      variants.find(
        (variant) => variant.colorName === color && variant.size === size,
      ) || selectedVariant
    );
  }, [color, selectedVariant, size, variants]);

  const handleColorChange = (value: string) => {
    setColor(value);
    const nextVariant = variants.find(
      (variant) =>
        variant.colorName === value && (size ? variant.size === size : true),
    );
    if (nextVariant) {
      onVariantChange(nextVariant);
      setSize(nextVariant.size);
    }
  };

  const handleSizeChange = (value: string) => {
    setSize(value);
    const nextVariant = variants.find(
      (variant) =>
        variant.size === value && (color ? variant.colorName === color : true),
    );
    if (nextVariant) {
      onVariantChange(nextVariant);
      setColor(nextVariant.colorName);
    }
  };

  const handleAddToCart = async () => {
    if (!currentVariant || !size || !color) {
      setLocalError("Please choose a color and size before adding to cart.");
      return;
    }

    if (currentVariant.stockQuantity < quantity) {
      setLocalError("Selected quantity is not available.");
      return;
    }

    try {
      await create({ variantId: currentVariant.id, quantity });
      setLocalError("");
      onAdded();
    } catch (error) {
      console.error(error);
      setLocalError("We could not add this item to your cart.");
    }
  };

  return (
    <div className="space-y-6 rounded-xl border border-border bg-primary p-8">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.12em] text-gray-300">
          {product.collection}
        </p>
        <h1 className="text-4xl text-primary-foreground">{product.name}</h1>
        <p className="text-2xl text-primary-foreground">
          {formatPrice(product.price)}
        </p>
        <p className="text-base text-gray-100">{product.shortDescriptor}</p>
        <ReviewSummary reviews={reviews} />
      </div>

      <div className="space-y-4">
        <div>
          <p className="mb-3 text-sm text-primary-foreground">Color</p>
          <div className="flex flex-wrap gap-3">
            {colors.map((option) => {
              const sample = variants.find(
                (variant) => variant.colorName === option,
              );
              const active =
                color === option ||
                (!color && selectedVariant?.colorName === option);
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleColorChange(option)}
                  className={
                    active
                      ? "flex items-center gap-3 rounded-pill border border-tertiary bg-secondary px-4 py-3 text-sm text-secondary-foreground"
                      : "flex items-center gap-3 rounded-pill border border-border bg-primary px-4 py-3 text-sm text-primary-foreground"
                  }
                >
                  <span
                    className="h-5 w-5 rounded-full border border-gray-100"
                    style={{ backgroundColor: sample?.colorHex }}
                  />
                  <span>{option}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div className="mb-3 flex items-center justify-between gap-4">
            <p className="text-sm text-primary-foreground">Size</p>
            <Dialog>
              <DialogTrigger asChild>
                <button
                  type="button"
                  className="text-sm text-tertiary underline underline-offset-4 hover:text-primary-foreground"
                >
                  Size Guide
                </button>
              </DialogTrigger>
              <DialogContent className="border-border bg-primary text-primary-foreground">
                <DialogHeader>
                  <DialogTitle className="text-primary-foreground">
                    Size guide
                  </DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <p className="text-sm text-gray-100">
                    Oversized fit by design. Choose your standard size for a
                    relaxed silhouette or size down for a cleaner fit.
                  </p>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="rounded-lg border border-border p-4 text-gray-100">
                      S: Chest 40–42"
                    </div>
                    <div className="rounded-lg border border-border p-4 text-gray-100">
                      M: Chest 42–44"
                    </div>
                    <div className="rounded-lg border border-border p-4 text-gray-100">
                      L: Chest 44–46"
                    </div>
                    <div className="rounded-lg border border-border p-4 text-gray-100">
                      XL: Chest 46–48"
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          <Select value={size} onValueChange={handleSizeChange}>
            <SelectTrigger className="h-12 border-border bg-neutral text-neutral-foreground">
              <SelectValue placeholder="Choose a size" />
            </SelectTrigger>
            <SelectContent className="border-border bg-primary text-primary-foreground">
              {sizes.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <p className="mb-3 text-sm text-primary-foreground">Quantity</p>
          <div className="flex items-center gap-3">
            <Button
              type="button"
              onClick={() => setQuantity((current) => Math.max(1, current - 1))}
              className="h-11 w-11 bg-neutral text-neutral-foreground hover:bg-gray-200"
            >
              -
            </Button>
            <div className="flex h-11 min-w-[64px] items-center justify-center rounded-lg border border-border bg-neutral text-sm text-neutral-foreground">
              {quantity}
            </div>
            <Button
              type="button"
              onClick={() =>
                setQuantity((current) => Math.min(10, current + 1))
              }
              className="h-11 w-11 bg-neutral text-neutral-foreground hover:bg-gray-200"
            >
              +
            </Button>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <Button
            type="button"
            onClick={handleAddToCart}
            disabled={isPending}
            className="bg-secondary text-secondary-foreground hover:bg-tertiary"
          >
            <span className="flex items-center justify-center gap-2">
              <ShoppingBag size={32} weight="regular" />
              {isPending ? "Adding..." : "Add to cart"}
            </span>
          </Button>
          <Link
            to="/checkout"
            className="inline-flex h-11 items-center justify-center rounded-lg border border-border bg-neutral px-5 text-sm text-neutral-foreground transition-all duration-200 ease-in hover:bg-gray-200"
          >
            Checkout now
          </Link>
        </div>

        {(localError ||
          (currentVariant && currentVariant.stockQuantity <= 2)) && (
          <div className="flex items-start gap-3 rounded-lg border border-border bg-secondary/20 p-4">
            <WarningCircle
              size={32}
              weight="regular"
              className="text-warning"
            />
            <p className="text-sm text-primary-foreground">
              {localError ||
                `Low stock: only ${currentVariant?.stockQuantity} left in this variant.`}
            </p>
          </div>
        )}
      </div>

      <div className="grid gap-3 border-y border-border py-5 sm:grid-cols-3">
        <div>
          <p className="text-sm text-primary-foreground">Secure checkout</p>
          <p className="mt-1 text-sm text-gray-100">Protected payment flow</p>
        </div>
        <div>
          <p className="text-sm text-primary-foreground">Free shipping</p>
          <p className="mt-1 text-sm text-gray-100">On orders over $120</p>
        </div>
        <div>
          <p className="text-sm text-primary-foreground">Returns</p>
          <p className="mt-1 text-sm text-gray-100">30-day window</p>
        </div>
      </div>

      <div className="space-y-4">
        <p className="text-base text-gray-100">{product.description}</p>
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="details" className="border-border">
            <AccordionTrigger className="text-primary-foreground">
              Technical details
            </AccordionTrigger>
            <AccordionContent className="text-sm text-gray-100">
              Heavyweight construction, premium screen print process, washed
              hand feel, and fit tuned for layering over late-night work
              sessions.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="shipping" className="border-border">
            <AccordionTrigger className="text-primary-foreground">
              Delivery and returns
            </AccordionTrigger>
            <AccordionContent className="text-sm text-gray-100">
              Standard delivery in 3 to 7 business days. Returns accepted within
              30 days on unworn items with original packaging.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="inspiration" className="border-border">
            <AccordionTrigger className="text-primary-foreground">
              Inspiration
            </AccordionTrigger>
            <AccordionContent className="text-sm text-gray-100">
              Designed around ritual: first pour, late train, backroom espresso,
              and the energy that keeps creative work moving.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}
