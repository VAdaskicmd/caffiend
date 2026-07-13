import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  useLazyQuery,
  useMutation,
  useQuery,
} from "@animaapp/playground-react-sdk";
import { Button } from "@/components/ui/button";
import { SeoHead } from "@/components/seo-head";
import { formatPrice } from "@/lib/utils";
import type { CartItem, Product, ProductVariant } from "@/types/store";

export function CartPage() {
  const { data: cartItems = [], isPending } = useQuery("CartItem", {
    orderBy: { createdAt: "desc" },
  }) as { data: CartItem[]; isPending: boolean };
  const { query: queryVariants } = useLazyQuery("ProductVariant");
  const { query: queryProducts } = useLazyQuery("Product");
  const { update, remove, isPending: isMutating } = useMutation("CartItem");
  const [lines, setLines] = useState<
    Array<{ cartItem: CartItem; variant?: ProductVariant; product?: Product }>
  >([]);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      if (!cartItems.length) {
        setLines([]);
        return;
      }

      const variantIds = cartItems.map((item) => item.variantId);
      const fetchedVariants = await queryVariants({
        where: { id: { in: variantIds } },
      });
      const productIds = fetchedVariants.map((variant) => variant.productId);
      const fetchedProducts = await queryProducts({
        where: { id: { in: productIds } },
      });

      if (cancelled) return;

      setLines(
        cartItems.map((cartItem) => {
          const variant = fetchedVariants.find(
            (entry) => entry.id === cartItem.variantId,
          );
          const product = fetchedProducts.find(
            (entry) => entry.id === variant?.productId,
          );
          return { cartItem, variant, product };
        }),
      );
    };

    load();

    return () => {
      cancelled = true;
    };
  }, [cartItems, queryProducts, queryVariants]);

  const subtotal = useMemo(
    () =>
      lines.reduce(
        (sum, line) =>
          sum + (line.product?.price || 0) * line.cartItem.quantity,
        0,
      ),
    [lines],
  );

  return (
    <div className="px-8 py-16 md:py-24">
      <SeoHead
        title="CAFFIEND | Cart"
        description="Review items in your CAFFIEND cart and continue to checkout."
        canonicalPath="/cart"
      />
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.16em] text-gray-200">
            Cart
          </p>
          <h1 className="text-4xl text-primary-foreground">
            Your selected pieces
          </h1>
        </div>

        {isPending ? (
          <p className="text-sm text-gray-100">Loading cart...</p>
        ) : lines.length === 0 ? (
          <div className="rounded-xl border border-border bg-primary p-8">
            <p className="text-base text-primary-foreground">
              Your cart is empty.
            </p>
            <Button
              asChild
              className="mt-4 bg-secondary text-secondary-foreground hover:bg-tertiary"
            >
              <Link to="/shop">Start shopping</Link>
            </Button>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
            <div className="space-y-4">
              {lines.map((line) => (
                <div
                  key={line.cartItem.id}
                  className="rounded-xl border border-border bg-primary p-5"
                >
                  <div className="flex gap-4">
                    <img
                      src={line.variant?.imageUrl || line.product?.mainImageUrl}
                      alt={line.product?.name || "Cart item"}
                      className="h-32 w-28 rounded-lg object-cover"
                    />
                    <div className="flex flex-1 flex-col gap-4">
                      <div>
                        <p className="text-base text-primary-foreground">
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
                              quantity: Math.max(1, line.cartItem.quantity - 1),
                            })
                          }
                          disabled={isMutating}
                          className="h-11 w-11 bg-neutral text-neutral-foreground hover:bg-gray-200"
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
                          className="h-11 w-11 bg-neutral text-neutral-foreground hover:bg-gray-200"
                        >
                          +
                        </Button>
                        <button
                          type="button"
                          onClick={() => remove(line.cartItem.id)}
                          className="ml-auto rounded-lg border border-border bg-primary px-4 py-3 text-sm text-primary-foreground hover:bg-secondary"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="h-fit rounded-xl border border-border bg-primary p-6">
              <h2 className="text-xl text-primary-foreground">Order summary</h2>
              <div className="mt-6 space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-100">Subtotal</span>
                  <span className="text-sm text-primary-foreground">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-100">Shipping</span>
                  <span className="text-sm text-primary-foreground">
                    {subtotal >= 120 ? "Free" : "$12.00"}
                  </span>
                </div>
              </div>
              <div className="mt-6 border-t border-border pt-6">
                <div className="flex justify-between">
                  <span className="text-base text-primary-foreground">
                    Total
                  </span>
                  <span className="text-base text-primary-foreground">
                    {formatPrice(subtotal >= 120 ? subtotal : subtotal + 12)}
                  </span>
                </div>
              </div>
              <Button
                asChild
                className="mt-6 w-full bg-secondary text-secondary-foreground hover:bg-tertiary"
              >
                <Link to="/checkout">Proceed to checkout</Link>
              </Button>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
