import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  useLazyQuery,
  useMutation,
  useQuery,
} from "@animaapp/playground-react-sdk";
import { Button } from "@/components/ui/button";
import { SeoHead } from "@/components/seo-head";
import { formatPrice } from "@/lib/utils";
import type { CartItem, Product, ProductVariant } from "@/types/store";

export function CheckoutPage() {
  const { data: cartItems = [], isPending } = useQuery("CartItem") as {
    data: CartItem[];
    isPending: boolean;
  };
  const { query: queryVariants } = useLazyQuery("ProductVariant");
  const { query: queryProducts } = useLazyQuery("Product");
  const { create: createOrder, isPending: isOrdering } = useMutation("Order");
  const { remove: removeCartItem } = useMutation("CartItem");
  const [lines, setLines] = useState<
    Array<{ cartItem: CartItem; variant?: ProductVariant; product?: Product }>
  >([]);
  const [shippingAddress, setShippingAddress] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [placed, setPlaced] = useState(false);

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

      if (!cancelled) {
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
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [cartItems, queryProducts, queryVariants]);

  const total = useMemo(
    () =>
      lines.reduce(
        (sum, line) =>
          sum + (line.product?.price || 0) * line.cartItem.quantity,
        0,
      ),
    [lines],
  );

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!shippingAddress || !contactEmail || lines.length === 0) return;

    await createOrder({
      totalAmount: total,
      status: "processing",
      shippingAddress,
      contactEmail,
    });

    for (const line of lines) {
      await removeCartItem(line.cartItem.id);
    }

    setPlaced(true);
    setShippingAddress("");
    setContactEmail("");
  };

  return (
    <div className="px-8 py-16 md:py-24">
      <SeoHead
        title="CAFFIEND | Checkout"
        description="Complete your CAFFIEND purchase securely."
        canonicalPath="/checkout"
      />

      <div className="mx-auto max-w-7xl space-y-8">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.16em] text-gray-200">
            Checkout
          </p>
          <h1 className="text-4xl text-primary-foreground">
            Secure your order
          </h1>
        </div>

        {placed ? (
          <div className="rounded-xl border border-border bg-primary p-8">
            <p className="text-xl text-primary-foreground">
              Order placed successfully.
            </p>
            <p className="mt-2 text-sm text-gray-100">
              You will receive updates by email as your order progresses.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
            <form
              onSubmit={handleSubmit}
              className="space-y-6 rounded-xl border border-border bg-primary p-8"
            >
              <label className="flex flex-col gap-2">
                <span className="text-sm text-primary-foreground">
                  Contact email
                </span>
                <input
                  type="email"
                  required
                  value={contactEmail}
                  onChange={(event) => setContactEmail(event.target.value)}
                  className="h-12 rounded-lg border border-border bg-neutral px-4 text-sm text-neutral-foreground"
                />
              </label>

              <label className="flex flex-col gap-2">
                <span className="text-sm text-primary-foreground">
                  Shipping address
                </span>
                <textarea
                  required
                  value={shippingAddress}
                  onChange={(event) => setShippingAddress(event.target.value)}
                  className="min-h-[160px] rounded-lg border border-border bg-neutral px-4 py-3 text-sm text-neutral-foreground"
                />
              </label>

              <Button
                type="submit"
                disabled={isOrdering || isPending || lines.length === 0}
                className="bg-secondary text-secondary-foreground hover:bg-tertiary"
              >
                {isOrdering ? "Placing order..." : "Place order"}
              </Button>
            </form>

            <aside className="h-fit rounded-xl border border-border bg-primary p-6">
              <h2 className="text-xl text-primary-foreground">Summary</h2>
              <div className="mt-6 space-y-4">
                {lines.map((line) => (
                  <div
                    key={line.cartItem.id}
                    className="flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-sm text-primary-foreground">
                        {line.product?.name}
                      </p>
                      <p className="text-sm text-gray-100">
                        Qty {line.cartItem.quantity}
                      </p>
                    </div>
                    <p className="text-sm text-primary-foreground">
                      {formatPrice(
                        (line.product?.price || 0) * line.cartItem.quantity,
                      )}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-6 border-t border-border pt-6">
                <div className="flex items-center justify-between">
                  <span className="text-base text-primary-foreground">
                    Total
                  </span>
                  <span className="text-base text-primary-foreground">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
