import { Link } from "react-router-dom";
import { X } from "@phosphor-icons/react";
import {
  useLazyQuery,
  useMutation,
  useQuery,
} from "@animaapp/playground-react-sdk";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { formatPrice } from "@/lib/utils";
import type { CartItem, Product, ProductVariant } from "@/types/store";

type CartPanelProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function CartPanel({ open, onOpenChange }: CartPanelProps) {
  const {
    data: cartItems = [],
    isPending,
    error,
  } = useQuery("CartItem", {
    orderBy: { createdAt: "desc" },
  }) as { data: CartItem[]; isPending: boolean; error: Error | null };
  const { query: queryVariants } = useLazyQuery("ProductVariant");
  const { query: queryProducts } = useLazyQuery("Product");
  const { update, remove, isPending: isMutating } = useMutation("CartItem");

  const [lines, setLines] = [
    [] as Array<{
      cartItem: CartItem;
      variant?: ProductVariant;
      product?: Product;
    }>,
    () => undefined,
  ] as const;

  React.useEffect(() => {
    let cancelled = false;

    const load = async () => {
      if (!cartItems.length) return;
      const variantIds = cartItems.map((item) => item.variantId);
      const fetchedVariants = await queryVariants({
        where: { id: { in: variantIds } },
      });
      const productIds = fetchedVariants.map((variant) => variant.productId);
      const fetchedProducts = await queryProducts({
        where: { id: { in: productIds } },
      });

      if (cancelled) return;

      const nextLines = cartItems.map((cartItem) => {
        const variant = fetchedVariants.find(
          (entry) => entry.id === cartItem.variantId,
        );
        const product = fetchedProducts.find(
          (entry) => entry.id === variant?.productId,
        );
        return { cartItem, variant, product };
      });

      (setResolvedLinesRef.current || (() => undefined))(nextLines);
    };

    load();

    return () => {
      cancelled = true;
    };
  }, [cartItems, queryProducts, queryVariants]);

  const [resolvedLines, setResolvedLines] = React.useState<
    Array<{ cartItem: CartItem; variant?: ProductVariant; product?: Product }>
  >([]);
  const setResolvedLinesRef = React.useRef(setResolvedLines);
  setResolvedLinesRef.current = setResolvedLines;

  const subtotal = resolvedLines.reduce(
    (sum, line) => sum + (line.product?.price || 0) * line.cartItem.quantity,
    0,
  );

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full border-border bg-primary text-primary-foreground sm:max-w-lg">
        <SheetHeader>
          <SheetTitle className="text-primary-foreground">Your cart</SheetTitle>
        </SheetHeader>

        <div className="mt-8 flex h-full flex-col">
          {isPending ? (
            <p className="text-sm text-gray-100">Loading cart...</p>
          ) : error ? (
            <p className="text-sm text-gray-100">
              Unable to load your cart right now.
            </p>
          ) : resolvedLines.length === 0 ? (
            <div className="space-y-4">
              <p className="text-sm text-gray-100">
                Your cart is currently empty.
              </p>
              <Button
                asChild
                className="bg-secondary text-secondary-foreground hover:bg-tertiary"
              >
                <Link to="/shop" onClick={() => onOpenChange(false)}>
                  Continue shopping
                </Link>
              </Button>
            </div>
          ) : (
            <>
              <div className="flex-1 space-y-4 overflow-y-auto pr-2">
                {resolvedLines.map((line) => (
                  <div
                    key={line.cartItem.id}
                    className="rounded-xl border border-border p-4"
                  >
                    <div className="flex gap-4">
                      <img
                        src={
                          line.variant?.imageUrl || line.product?.mainImageUrl
                        }
                        alt={line.product?.name || "Cart product"}
                        className="h-28 w-24 rounded-lg object-cover"
                      />
                      <div className="flex flex-1 flex-col gap-3">
                        <div>
                          <p className="text-sm text-primary-foreground">
                            {line.product?.name}
                          </p>
                          <p className="mt-1 text-sm text-gray-100">
                            {line.variant?.colorName} / {line.variant?.size}
                          </p>
                          <p className="mt-1 text-sm text-primary-foreground">
                            {formatPrice(line.product?.price || 0)}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <Button
                            type="button"
                            onClick={() =>
                              update(line.cartItem.id, {
                                quantity: Math.max(
                                  1,
                                  line.cartItem.quantity - 1,
                                ),
                              })
                            }
                            disabled={isMutating}
                            className="h-10 w-10 bg-neutral text-neutral-foreground hover:bg-gray-200"
                          >
                            -
                          </Button>
                          <span className="text-sm text-primary-foreground">
                            {line.cartItem.quantity}
                          </span>
                          <Button
                            type="button"
                            onClick={() =>
                              update(line.cartItem.id, {
                                quantity: Math.min(
                                  10,
                                  line.cartItem.quantity + 1,
                                ),
                              })
                            }
                            disabled={isMutating}
                            className="h-10 w-10 bg-neutral text-neutral-foreground hover:bg-gray-200"
                          >
                            +
                          </Button>
                          <button
                            type="button"
                            onClick={() => remove(line.cartItem.id)}
                            className="ml-auto inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-primary text-primary-foreground hover:bg-secondary"
                            aria-label="Remove item"
                          >
                            <X size={32} weight="regular" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 border-t border-border pt-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm text-gray-100">Subtotal</span>
                  <span className="text-base text-primary-foreground">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <div className="grid gap-3">
                  <Button
                    asChild
                    className="bg-secondary text-secondary-foreground hover:bg-tertiary"
                  >
                    <Link to="/checkout" onClick={() => onOpenChange(false)}>
                      Checkout
                    </Link>
                  </Button>
                  <Button
                    asChild
                    className="bg-neutral text-neutral-foreground hover:bg-gray-200"
                  >
                    <Link to="/cart" onClick={() => onOpenChange(false)}>
                      View cart
                    </Link>
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}

import * as React from "react";
