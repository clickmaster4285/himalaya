import { Fragment } from "react";
import Link from "next/link";
import type { Breadcrumb } from "@/lib/suite-breadcrumbs";

interface BreadcrumbTrailProps {
  crumbs: Breadcrumb[];
  className?: string;
  linkClassName?: string;
  currentClassName?: string;
}

/** Visible breadcrumb: every parent is a link, the last item is the current page. */
export default function BreadcrumbTrail({
  crumbs,
  className = "",
  linkClassName = "",
  currentClassName = "",
}: BreadcrumbTrailProps) {
  const parents = crumbs.slice(0, -1);
  const current = crumbs[crumbs.length - 1];

  return (
    <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-sm ${className}`}>
      {parents.map(({ href, label }) => (
        <Fragment key={href}>
          <Link href={href} className={`transition ${linkClassName}`}>{label}</Link>
          <span aria-hidden="true">/</span>
        </Fragment>
      ))}
      {current && <span aria-current="page" className={currentClassName}>{current.label}</span>}
    </nav>
  );
}
