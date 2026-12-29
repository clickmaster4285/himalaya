import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { RelatedGuides } from "@/components/seo/RelatedGuides";
import { featuredGuides, guideHubPath } from "@/lib/guides";
import { JsonLd } from "@/components/seo/JsonLd";
import { blogCanonicalPath, getAllBlogSlugs, getBlogPostBySlug } from "@/lib/blog-posts";
import { createPageMetadata } from "@/lib/seo/build-metadata";
import { buildBlogPostingJsonLd } from "@/lib/seo/blog-jsonld";
import { getBlogCustomSchema } from "@/lib/seo/blog-custom-schema";
import { getBlogContent, type BlogTable } from "@/lib/blog-content";
import { shouldUnoptimizeImageSrc, getValidImageSrc } from "@/lib/image-utils";
import TableOfContents from "@/components/blogs/TableOfContents";
import { autoLinkParagraph } from "@/lib/internal-links";
import type { VillaBlogPost } from "@/lib/villa-blog-posts";
import { withEditedPageSeo } from "@/lib/erp-edits";
import CmsRoute, { cmsRouteMetadata } from "@/components/cms/CmsRoute";

// Slugs the code does not own fall back to pages created in the ERP CMS
// (rendered on demand). Publishes refresh instantly via /api/erp-revalidate.
export const revalidate = 300;

export function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .trim();
}

function BlogTableView({ table }: { table: BlogTable }) {
  return (
    <div className="mt-6 overflow-x-auto rounded-md border border-[#eadfce] bg-white">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="bg-[#fbf8f2]">
            {table.headers.map((header) => (
              <th
                key={header}
                className="border-b border-[#eadfce] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#8b6914]"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, r) => (
            <tr key={r} className="border-b border-[#f0e6d6] last:border-b-0">
              {row.map((cell, c) => (
                <td
                  key={c}
                  className={`px-4 py-3 align-top leading-relaxed ${
                    c === 0 ? "font-semibold text-neutral-900" : "text-neutral-600"
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

type Props = { params: Promise<{ slug: string }> };

async function baseMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  const path = blogCanonicalPath(slug);
  const metadata = createPageMetadata({
    title: post.title,
    description: post.excerpt,
    path,
    keywords: ["Himalaya Villas and Resort", "Bhurban", "Family friendly resort in Murree", "Murree", "luxury villa", post.slug.replace(/-/g, " ")],
    ogImage: post.coverImage,
    ogType: "article",
    publishedTime: `${post.date}T12:00:00+05:00`,
  });
  return post.metaTitle ? { ...metadata, title: post.metaTitle } : metadata;
}

/** Route metadata with any SEO fields published from ERP Page Editing overlaid. */
export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await props.params;
  if (!getBlogPostBySlug(slug)) return cmsRouteMetadata(`/blogs/${slug.toLowerCase()}`);
  return withEditedPageSeo(`/blogs/${slug}`, await baseMetadata(props));
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return <CmsRoute path={`/blogs/${slug.toLowerCase()}`} />;

  const cover = getValidImageSrc(post.coverImage);
  const jsonLd = buildBlogPostingJsonLd(post);
  const customSchema = getBlogCustomSchema(post.slug);
  const content = getBlogContent(post);

  const tocHeadings = content.sections.map((s) => ({
    id: slugify(s.heading),
    text: s.heading,
  }));

  const faqJsonLd = {
    id: `hv-jsonld-blog-faq-${post.slug}`,
    data: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: (content.faqs ?? []).map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    },
  };

  // Page-wide tracker: ensures each internal-link keyword is linked only ONCE per page.
  // Created once here so it persists across intro, sections, etc.
  const usedKeywords = new Set<string>();

  return (
    <div className="min-h-screen bg-[#F6F1EA]">
      <JsonLd items={customSchema ? [customSchema] : [jsonLd, faqJsonLd]} />
      <Navbar />

      <div className="mx-auto max-w-[1200px] px-6 pb-20 pt-8 md:px-10 md:pt-12">
        <div className="flex gap-12">
          <article className="min-w-0 flex-1">
            <nav className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">
              <Link href="/blogs" className="hover:text-neutral-800">
                Journal
              </Link>
              <span className="mx-2">/</span>
              <span className="text-neutral-800">Article</span>
            </nav>

            <header className="mt-6">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#8b6914]">
                {post.date} · {post.readMinutes} min read
              </p>
              <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-neutral-900 md:text-5xl">
                {post.headline ?? post.title}
              </h1>
            </header>

            <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden rounded-sm border border-[#eadfce] bg-neutral-100">
              <Image
                src={cover}
                alt={post.title}
                fill
                className="object-cover"
                sizes="(max-width: 900px) 100vw, 900px"
                priority
                unoptimized={shouldUnoptimizeImageSrc(cover)}
              />
            </div>

            <div className="prose prose-neutral mt-12 max-w-none prose-p:text-[15px] prose-p:leading-7 prose-p:text-neutral-600">
              {content.intro.map((paragraph, i) =>
                autoLinkParagraph(paragraph, i, { slug: post.slug, usedKeywords })
              )}
              {content.sections.map((section, i) => (
                <section key={i} className="mt-10">
                  <h2 id={slugify(section.heading)} className="scroll-mt-28 font-bold text-neutral-900">
                    {section.heading}
                  </h2>
                  {section.image && (
                    <div className="relative mt-4 aspect-[16/9] w-full overflow-hidden rounded-sm border border-[#eadfce] bg-neutral-100">
                      <Image
                        src={getValidImageSrc(section.image)}
                        alt={section.heading}
                        fill
                        className="object-cover"
                        sizes="(max-width: 900px) 100vw, 900px"
                        unoptimized={shouldUnoptimizeImageSrc(section.image)}
                      />
                    </div>
                  )}
                  {section.table && !section.tableAfter && <BlogTableView table={section.table} />}
                  {section.paragraphs.map((paragraph, j) => {
                    const node = autoLinkParagraph(paragraph, j, {
                      slug: post.slug,
                      usedKeywords,
                    });
                    const table = section.table;
                    if (!table || !section.tableAfter || (section.tableAfterIndex ?? section.paragraphs.length - 1) !== j) {
                      return node;
                    }
                    return (
                      <Fragment key={j}>
                        {node}
                        <BlogTableView table={table} />
                      </Fragment>
                    );
                  })}
                </section>
              ))}
            </div>

            <section className="mt-14 rounded-lg border border-[#eadfce] bg-white p-6 md:p-8">
              <h2 className="font-display text-2xl text-neutral-900">Frequently Asked Questions</h2>
              <div className="mt-6 space-y-4">
                {content.faqs?.map((faq, i) => (
                  <article key={i} className="rounded-md border border-[#efe3d2] bg-[#fbf8f2] p-4">
                    <h3 className="text-base font-semibold text-neutral-900">{faq.q}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                      {faq.a}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            <div className="mt-14 flex flex-wrap gap-4 border-t border-[#eadfce] pt-10">
              <Link
                href="/book-your-stay"
                className="inline-flex items-center justify-center bg-neutral-900 px-8 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white hover:bg-neutral-800"
              >
                Book a stay
              </Link>
              <Link
                href="/accommodations/villas"
                className="inline-flex items-center justify-center border border-neutral-300 px-8 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-900 hover:bg-white"
              >
                View villas
              </Link>
            </div>
          </article>

          <TableOfContents headings={tocHeadings} />
        </div>
      </div>

      <RelatedGuides
        guides={featuredGuides(["plan-your-trip", "weather-and-seasons", "stays"], slug)}
        hub={{ href: guideHubPath("plan-your-trip"), title: "Plan Your Trip" }}
      />
      <Footer />
    </div>
  );
}