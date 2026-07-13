import { Link } from "react-router-dom";

type BreadcrumbsProps = {
  items: Array<{ label: string; href?: string }>;
};

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex flex-wrap items-center gap-3 text-sm">
        {items.map((item, index) => (
          <li
            key={`${item.label}-${index}`}
            className="flex items-center gap-3"
          >
            {item.href ? (
              <Link
                className="text-gray-200 hover:text-primary-foreground"
                to={item.href}
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-primary-foreground" aria-current="page">
                {item.label}
              </span>
            )}
            {index < items.length - 1 && (
              <span className="text-gray-400">/</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
