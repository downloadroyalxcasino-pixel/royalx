import Link from "next/link";
import { ChevronRight } from "lucide-react";
import SchemaScript from "./SchemaScript";
import { breadcrumbSchema } from "@/lib/schema";
import { SITE_INFO } from "@/data/app";

interface BreadcrumbItem {
  name: string;
  href: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  const allItems = [{ name: "Home", href: "/" }, ...items];

  const schemaItems = allItems.map((item) => ({
    name: item.name,
    url: `${SITE_INFO.url}${item.href}`,
  }));

  return (
    <>
      <SchemaScript schema={breadcrumbSchema(schemaItems)} />
      <nav aria-label="Breadcrumb" className="text-sm text-gray-400 mb-6">
        <ol className="flex flex-wrap items-center gap-1">
          {allItems.map((item, index) => {
            const isLast = index === allItems.length - 1;
            return (
              <li key={`${index}-${item.href}`} className="flex items-center gap-1">
                {index > 0 && (
                  <ChevronRight className="w-3 h-3 text-gray-600 flex-shrink-0" />
                )}
                {isLast ? (
                  <span className="text-yellow-400">{item.name}</span>
                ) : (
                  <Link
                    href={item.href}
                    className="hover:text-yellow-400 transition-colors"
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
