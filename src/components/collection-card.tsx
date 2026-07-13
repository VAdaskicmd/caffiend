import { Link } from "react-router-dom";
import { ArrowRight } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

type CollectionCardProps = {
  title: string;
  description: string;
  count: number;
  imageUrl: string;
  alt: string;
  href: string;
  tone: "light" | "dark";
};

export function CollectionCard({
  title,
  description,
  count,
  imageUrl,
  alt,
  href,
  tone,
}: CollectionCardProps) {
  return (
    <Link
      to={href}
      className={cn(
        "group relative overflow-hidden rounded-xl border border-border",
        tone === "light" ? "bg-gradient-2" : "bg-primary",
      )}
    >
      <div className="grid min-h-[420px] md:grid-cols-2">
        <div className="overflow-hidden">
          <img
            src={imageUrl}
            alt={alt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-200 ease-in group-hover:scale-[1.03]"
          />
        </div>
        <div className="flex flex-col justify-between gap-6 p-8">
          <div className="space-y-4">
            <span
              className={cn(
                "inline-flex rounded-pill px-4 py-2 text-sm",
                tone === "light"
                  ? "bg-neutral text-neutral-foreground"
                  : "bg-secondary text-secondary-foreground",
              )}
            >
              {count} products
            </span>
            <h3
              className={cn(
                "text-3xl",
                tone === "light"
                  ? "text-neutral-foreground"
                  : "text-primary-foreground",
              )}
            >
              {title}
            </h3>
            <p
              className={cn(
                "max-w-md text-base",
                tone === "light" ? "text-gray-700" : "text-gray-100",
              )}
            >
              {description}
            </p>
          </div>
          <div
            className={cn(
              "inline-flex items-center gap-3 text-sm",
              tone === "light"
                ? "text-neutral-foreground"
                : "text-primary-foreground",
            )}
          >
            <span>Explore</span>
            <ArrowRight size={32} weight="regular" />
          </div>
        </div>
      </div>
    </Link>
  );
}
