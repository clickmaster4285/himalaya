import Link from "next/link";

/**
 * Inline copy for event pages: plain text, or parts with bold text and
 * internal links. Lets page data carry a link or a bold lead-in (copy merged
 * from ERP Page Editing) without raw HTML.
 */
export type RichPart = string | { strong: string } | { link: string; href: string };
export type RichText = string | RichPart[];

/** Plain-text version, for React keys, schema and meta text. */
export function richTextToString(text: RichText): string {
  if (typeof text === "string") return text;
  return text.map((part) => (typeof part === "string" ? part : "strong" in part ? part.strong : part.link)).join("");
}

const LINK_CLASS =
  "font-medium text-[#8b6914] underline underline-offset-4 transition-colors hover:text-[#6d5210]";

export function Rich({ text }: { text: RichText }) {
  if (typeof text === "string") return <>{text}</>;
  return (
    <>
      {text.map((part, index) => {
        if (typeof part === "string") return part;
        if ("strong" in part) return <strong key={index}>{part.strong}</strong>;
        return (
          <Link key={index} href={part.href} className={LINK_CLASS}>
            {part.link}
          </Link>
        );
      })}
    </>
  );
}
