"use client";

import { usePathname } from "next/navigation";
import { getSiteOrigin } from "@/lib/seo/site-config";
import { breadcrumbListItems, suiteDetailBreadcrumbs } from "@/lib/suite-breadcrumbs";
import { SUITE_PAGES_BASE } from "@/lib/villa-paths";

function titleFromSegment(segment: string): string {
  return decodeURIComponent(segment)
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function BreadcrumbJsonLd() {
  const pathname = usePathname();
  const origin = getSiteOrigin();

  const cleanPath = pathname.split("?")[0] || "/";
  const segments = cleanPath.split("/").filter(Boolean);

  // The Suites category page ships its own BreadcrumbList; a second one would duplicate it.
  if (`/${segments.join("/")}` === SUITE_PAGES_BASE) return null;

  const suiteCrumbs = suiteDetailBreadcrumbs(cleanPath);
  const itemListElement = suiteCrumbs ? breadcrumbListItems(suiteCrumbs, origin) : [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: `${origin}/`,
    },
    ...segments.map((segment, index) => {
      const href = `/${segments.slice(0, index + 1).join("/")}`;
      return {
        "@type": "ListItem",
        position: index + 2,
        name: titleFromSegment(segment),
        item: `${origin}${href}`,
      };
    }),
  ];

  const payload = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement,
  };

  return (
    <script
      id="hv-jsonld-breadcrumb"
      type="application/ld+json"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(payload).replace(/</g, "\\u003c"),
      }}
    />
  );
}
