import { SeoHead } from "@/components/seo-head";

type HelpPageProps = {
  type: "shipping-returns" | "size-guide";
};

export function HelpPage({ type }: HelpPageProps) {
  const isShipping = type === "shipping-returns";

  return (
    <div className="px-8 py-16 md:py-24">
      <SeoHead
        title={`CAFFIEND | ${isShipping ? "Shipping & Returns" : "Size Guide"}`}
        description={
          isShipping
            ? "Read CAFFIEND shipping times, returns policy, and support guidance."
            : "Review CAFFIEND sizing guidance for oversized and standard fits."
        }
        canonicalPath={
          isShipping ? "/help/shipping-returns" : "/help/size-guide"
        }
      />
      <div className="mx-auto max-w-4xl space-y-6 rounded-xl border border-border bg-primary p-8">
        <p className="text-sm uppercase tracking-[0.16em] text-gray-200">
          Help
        </p>
        <h1 className="text-4xl text-primary-foreground">
          {isShipping ? "Shipping & returns" : "Size guide"}
        </h1>
        {isShipping ? (
          <>
            <p className="text-base text-gray-100">
              Orders typically leave our warehouse in 1 to 2 business days.
              Transit windows vary by region and are shown at checkout.
            </p>
            <p className="text-base text-gray-100">
              Returns are accepted within 30 days on unworn items with original
              packaging. Final sale items are excluded where noted.
            </p>
          </>
        ) : (
          <>
            <p className="text-base text-gray-100">
              Most CAFFIEND tops are cut with a relaxed, oversized silhouette.
              Choose your regular size for intended fit.
            </p>
            <p className="text-base text-gray-100">
              For a closer fit, size down once. For layered styling, stay true
              to size or size up based on preference.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
