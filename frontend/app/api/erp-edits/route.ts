// app/api/erp-edits/route.ts
// Same-origin proxy for the ERP edited-pages API, so the browser never calls
// the ERP (CMS_API_URL stays server-only). Always 200 with an empty result
// when there is nothing to apply, so the console never shows a 404.
//   GET /api/erp-edits              -> { paths: string[] }
//   GET /api/erp-edits?path=/a/b    -> { edits: ErpEdit[], ok: boolean }
// Both answer from the server cache (tag erp-edited-pages, cleared by
// /api/erp-revalidate on every ERP publish), so the first answer is fast.
// Add `fresh=1` to ask the ERP directly, with one request (the list, or with
// `path` only that page's edits). The browser uses it for background re-checks.
// `ok: false` means the ERP could not be reached (edits is then empty): the
// browser keeps what it already applied instead of reverting.
import { NextResponse, type NextRequest } from "next/server";
import { EDIT_PATH_REGEX, getEditedPageResult, getEditedPaths } from "@/lib/erp-edits";
import { normalizeEditPath } from "@/lib/erp-edits-shared";

// The HTTP response itself is never cached (not by the browser, not by a CDN):
// only the ERP data behind it is, on the server, until the next publish.
export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "no-store" };

export async function GET(request: NextRequest) {
  const path = request.nextUrl.searchParams.get("path");
  const fresh = request.nextUrl.searchParams.get("fresh") === "1";
  if (path === null) {
    return NextResponse.json({ paths: await getEditedPaths({ fresh }) }, { headers });
  }
  if (path.length > 1024 || !EDIT_PATH_REGEX.test(normalizeEditPath(path))) {
    return NextResponse.json({ edits: [] }, { headers });
  }
  const { page, ok } = await getEditedPageResult(path, { fresh });
  return NextResponse.json({ edits: page?.edits ?? [], ok }, { headers });
}
