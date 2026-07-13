import { SeoHead } from "@/components/seo-head";

type LegalPageProps = {
  type: "privacy" | "terms";
};

export function LegalPage({ type }: LegalPageProps) {
  const isPrivacy = type === "privacy";

  return (
    <div className="px-8 py-16 md:py-24">
      <SeoHead
        title={`CAFFIEND | ${isPrivacy ? "Privacy Policy" : "Terms of Service"}`}
        description={
          isPrivacy
            ? "Read how CAFFIEND handles privacy, communications, and customer data."
            : "Read the CAFFIEND terms governing purchases, orders, and website use."
        }
        canonicalPath={isPrivacy ? "/legal/privacy" : "/legal/terms"}
      />
      <div className="mx-auto max-w-4xl space-y-6 rounded-xl border border-border bg-primary p-8">
        <p className="text-sm uppercase tracking-[0.16em] text-gray-200">
          Legal
        </p>
        <h1 className="text-4xl text-primary-foreground">
          {isPrivacy ? "Privacy policy" : "Terms of service"}
        </h1>
        <p className="text-base text-gray-100">
          We collect only the information necessary to process orders,
          communicate updates, and improve the customer experience. Newsletter
          signups require explicit consent.
        </p>
        <p className="text-base text-gray-100">
          By using this site, you agree to accurate checkout details, respectful
          use of the platform, and the policies governing orders, returns, and
          support.
        </p>
      </div>
    </div>
  );
}
