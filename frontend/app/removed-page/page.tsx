import type { Metadata } from "next";
import { notFound } from "next/navigation";

// proxy.ts rewrites removed pages (lib/seo/removed-pages.ts) here with a 404 status.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function RemovedPage() {
  notFound();
}
