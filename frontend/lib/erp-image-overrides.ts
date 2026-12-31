// lib/erp-image-overrides.ts
// ERP image edits (alt text, replaced file) in a form React components can
// render with, so the server HTML already carries them. Pure: used on the
// server (lib/stay-page-erp-images.ts) and by client components.
//
// The browser still applies the same edits after hydration
// (components/cms/ErpPageEdits.tsx). For an image rendered with its override
// that is a no-op: the attributes already have the ERP values.
import { isCopySelector, isSafeImageUrl, type ErpEdit } from '@/lib/erp-edits-shared';

export type ErpImageOverride = { alt?: string; src?: string };

const MAX_ALT_LENGTH = 500;

/**
 * Selector → image override, for every elementEdit that sets an image's alt or
 * file. Checked again here (alt length, isSafeImageUrl) although parsePageEdits
 * already did. A later edit of the same element wins, per field, as in the browser.
 */
export function imageOverridesBySelector(edits: readonly ErpEdit[]): Map<string, ErpImageOverride> {
  const overrides = new Map<string, ErpImageOverride>();
  for (const edit of edits) {
    if (edit.type !== 'elementEdit' || !edit.image || isCopySelector(edit.selector)) continue;
    const { alt, src } = edit.image;
    const override: ErpImageOverride = { ...overrides.get(edit.selector) };
    if (typeof alt === 'string' && alt.length <= MAX_ALT_LENGTH) override.alt = alt;
    if (isSafeImageUrl(src)) override.src = src;
    if (override.alt !== undefined || override.src !== undefined) overrides.set(edit.selector, override);
  }
  return overrides;
}

/**
 * next/image props for an image that may have an ERP override. A replaced file
 * is rendered as the ERP URL itself (`unoptimized`: no srcset, no image
 * optimizer), exactly what the browser-side edit sets, so both agree.
 */
export function withErpImage(
  override: ErpImageOverride | null | undefined,
  src: string,
  alt: string,
): { src: string; alt: string; unoptimized?: true } {
  if (!override) return { src, alt };
  return {
    src: override.src ?? src,
    alt: override.alt ?? alt,
    ...(override.src ? { unoptimized: true as const } : {}),
  };
}
