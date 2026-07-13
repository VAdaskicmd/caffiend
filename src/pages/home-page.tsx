import { Link } from "react-router-dom";
import { useQuery } from "@animaapp/playground-react-sdk";
import { ArrowRight } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { SeoHead } from "@/components/seo-head";
import { CollectionCard } from "@/components/collection-card";
import { NewsletterForm } from "@/components/newsletter-form";
import { ProductGrid } from "@/components/product-grid";
import { TrustBadges } from "@/components/trust-badges";
import type { Product, ProductVariant } from "@/types/store";

export function HomePage() {
  const { data: products = [], isPending: productsPending } = useQuery(
    "Product",
    {
      orderBy: { createdAt: "desc" },
      limit: 8,
    },
  ) as { data: Product[]; isPending: boolean };
  const { data: variants = [] } = useQuery("ProductVariant") as {
    data: ProductVariant[];
  };

  const coffeehouseCount = products.filter(
    (product) => product.collection === "Coffeehouse",
  ).length;
  const darkRoastCount = products.filter(
    (product) => product.collection === "Dark Roast",
  ).length;

  return (
    <>
      <SeoHead
        title="CAFFIEND | Premium Coffee Streetwear"
        description="Discover premium coffee-inspired streetwear from CAFFIEND, blending coffeehouse warmth with dark-roast edge."
        canonicalPath="/"
      />

      <section className="relative min-h-[80vh] overflow-hidden">
        <img
          src="https://c.animaapp.com/mr70zctzwQYUVu/img/generated-image-1783846673453.png"
          alt="Model in oversized CAFFIEND hoodie walking with coffee on city street"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/75 to-background/45" />
        <div className="relative mx-auto flex min-h-[80vh] max-w-7xl items-center px-8 py-24">
          <div className="max-w-2xl space-y-6">
            <p className="text-sm uppercase tracking-[0.2em] text-gray-100">
              Premium espresso streetwear
            </p>
            <h1 className="text-balance text-5xl text-primary-foreground md:text-7xl">
              <span style={{ color: "rgb(139,94,60)" }}>C</span>offee{" "}
              <span style={{ color: "rgb(139,94,60)" }}>R</span>ules{" "}
              <span style={{ color: "rgb(139,94,60)" }}>E</span>verything{" "}
              <span style={{ color: "rgb(139,94,60)" }}>A</span>round{" "}
              <span style={{ color: "rgb(139,94,60)" }}>M</span>e
            </h1>
            <p className="max-w-xl text-base text-gray-100 md:text-lg">
              CAFFIEND merges oversized comfort, coffeehouse ritual, and dark
              editorial energy into wearable daily uniform pieces.
            </p>
            <Button
              asChild
              className="bg-secondary text-secondary-foreground hover:bg-tertiary"
            >
              <Link to="/shop">Shop Collection</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="px-8 py-8">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-xl border border-border bg-primary px-8 py-6">
            <div className="grid gap-4 text-sm sm:grid-cols-3">
              <p className="text-primary-foreground">
                Free shipping on orders over $120
              </p>
              <p className="text-primary-foreground">
                Secure checkout and protected payments
              </p>
              <p className="text-primary-foreground">
                30-day returns with clear support
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-8 py-16 md:py-24">
        <div className="mx-auto max-w-7xl space-y-8">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.16em] text-gray-200">
              Collections
            </p>
            <h2 className="text-4xl text-primary-foreground">
              Choose your mood
            </h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <CollectionCard
              title="Coffeehouse Collection"
              description="Minimal warmth, washed neutrals, and clean silhouettes inspired by neighborhood espresso counters."
              count={coffeehouseCount}
              imageUrl="https://c.animaapp.com/mr70zctzwQYUVu/img/ai_2.png"
              alt="Model in minimal sweatshirt outside neighborhood coffee shop"
              href="/collection/coffeehouse"
              tone="light"
            />
            <CollectionCard
              title="Dark Roast Collection"
              description="Heavyweight layers, late-night tones, and grunge-driven graphics built for after-hours movement."
              count={darkRoastCount}
              imageUrl="https://c.animaapp.com/mr70zctzwQYUVu/img/ai_3.png"
              alt="Model in dark hoodie in gritty alley at night"
              href="/collection/dark-roast"
              tone="dark"
            />
          </div>
        </div>
      </section>

      <section className="px-8 py-16 md:py-24">
        <div className="mx-auto max-w-7xl space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.16em] text-gray-200">
                Featured products
              </p>
              <h2 className="text-4xl text-primary-foreground">
                Best sellers and latest drops
              </h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-3 text-sm text-primary-foreground hover:text-tertiary"
            >
              View all products
              <ArrowRight size={32} weight="regular" />
            </Link>
          </div>
          {productsPending ? (
            <p className="text-sm text-gray-100">Loading products...</p>
          ) : (
            <ProductGrid products={products} variants={variants} />
          )}
        </div>
      </section>

      <section className="bg-gradient-2 px-8 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.16em] text-gray-600">
                Brand values
              </p>
              <h2 className="text-4xl text-neutral-foreground">
                Made to hold shape, texture, and attitude
              </h2>
              <p className="max-w-2xl text-base text-gray-600">
                Every CAFFIEND piece is designed around heavyweight feel, strong
                graphics, and fit consistency that works across layered styling.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-border bg-neutral px-6 py-6">
                <h3 className="text-lg text-neutral-foreground">
                  Fabric weight
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  Premium GSM choices tuned for structure and comfort.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-neutral px-6 py-6">
                <h3 className="text-lg text-neutral-foreground">
                  Print quality
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  Long-wear graphics with clear contrast and depth.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-neutral px-6 py-6">
                <h3 className="text-lg text-neutral-foreground">
                  Fit philosophy
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  Relaxed silhouettes shaped for everyday movement.
                </p>
              </div>
            </div>
          </div>
          <TrustBadges />
        </div>
      </section>

      <section className="px-8 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 overflow-hidden rounded-xl border border-border bg-primary lg:grid-cols-2">
          <div className="overflow-hidden">
            <img
              src="https://c.animaapp.com/mr70zctzwQYUVu/img/ai_4.png"
              alt="Folded coffee themed streetwear garments on worn tabletop"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center gap-6 p-8 md:p-12">
            <p className="text-sm uppercase tracking-[0.16em] text-gray-200">
              Editorial banner
            </p>
            <h2 className="text-4xl text-primary-foreground">
              For opening shifts, midnight edits, and one more cup
            </h2>
            <p className="text-base text-gray-100">
              The brand story lives between routine and obsession: the grind
              before sunrise, the second espresso, and the discipline behind
              staying ready.
            </p>
            <div>
              <Button
                asChild
                className="bg-secondary text-secondary-foreground hover:bg-tertiary"
              >
                <Link to="/about">Read the Story</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="px-8 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
