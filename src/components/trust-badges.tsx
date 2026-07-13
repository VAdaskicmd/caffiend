import { Lock, Package, ArrowClockwise } from "@phosphor-icons/react";

const items = [
  {
    title: "Secure checkout",
    description:
      "Protected payments and clear order confirmation at every step.",
    icon: Lock,
  },
  {
    title: "Fast dispatch",
    description:
      "Most orders ship within 2 business days across key destinations.",
    icon: Package,
  },
  {
    title: "Easy returns",
    description:
      "Straightforward 30-day returns with transparent support policies.",
    icon: ArrowClockwise,
  },
];

export function TrustBadges() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.title}
            className="rounded-xl border border-border bg-primary px-6 py-5"
          >
            <div className="mb-4 flex items-center gap-4">
              <Icon size={32} weight="regular" className="text-tertiary" />
              <h3 className="text-base text-primary-foreground">
                {item.title}
              </h3>
            </div>
            <p className="text-sm text-gray-100">{item.description}</p>
          </div>
        );
      })}
    </div>
  );
}
