'use client';
// components/cms/ErpPageEdits.tsx
// Applies published ERP "edited page" instructions (text, rich text, images,
// styles, section moves/removals/duplicates and added sections, incl. buttons,
// cards and custom sections with their own CSS) to the current
// route's DOM in the browser, the same way the ERP's page-edits.js loader does
// (ERP backend services/digitalOperations/externalPageEdits.service.js). Mounted once in
// the root layout so it covers code-owned and CMS pages, on first load and on
// every client-side navigation. Renders nothing.
//
// React safety: every change is recorded and reverted in the layout-effect
// cleanup. React runs that cleanup during the commit's mutation phase, and this
// component sits before <main> in <body>, so the DOM is back to the shape React
// expects before React patches or removes the old route's nodes. Removals only
// hide (display: none), moved nodes go back to their original parent and
// sibling, and copies and added sections (data-erp-clone) are removed, so
// React's tree is never left inconsistent and nothing leaks into the next page.
import { usePathname } from 'next/navigation';
import { useLayoutEffect } from 'react';
import {
  ANTI_FLICKER_STYLE_ID,
  BOOT_EDITS_KEY,
  isCopyId,
  isCopySelector,
  isSafeCustomCss,
  isSafeImageUrl,
  isSafeStyle,
  isSafeThemeStyle,
  normalizeEditPath,
  type ErpEdit,
  type ErpStyle,
} from '@/lib/erp-edits-shared';
import { sanitizeErpHtml } from '@/components/cms/erp-html';

const CACHE_TTL_MS = 60_000;
// Fail-safe only: the page is normally revealed, already edited, right after
// hydration. Same limit as the erp-hide animation in ErpAntiFlicker.tsx.
const MAX_HIDE_MS = 4000;
// How long after the first apply edits whose target was not in the DOM yet are
// still applied when it appears.
const MAX_WAIT_FOR_DOM_MS = 1500;
const API = '/api/erp-edits';
// An open page re-checks for newly published edits when its tab gets focus
// again, at most this often. No timer: a fixed poll from every open tab would
// add up to the ERP's per-IP rate limit (all requests leave from this server).
const RECHECK_MIN_MS = 30_000;

const warn = (...args: unknown[]) => {
  if (process.env.NODE_ENV !== 'production') console.warn('[erp-edits]', ...args);
};

/* ------------------------------ data cache ------------------------------ */

type Cached<T> = { at: number; promise: Promise<T>; value?: T };

let pathsCache: Cached<Set<string>> | null = null;
const editsCache = new Map<string, Cached<ErpEdit[]>>();
// The last list that loaded. Only used on a navigation to decide, before
// paint, whether to hide the page and ask for its edits straight away; the
// list itself is still asked again on every navigation.
let knownPaths: Set<string> | null = null;

// No result is reused: a request is only shared while it is still loading (the
// list starts loading when the bundle runs and the first route reuses it).
// Every navigation after that asks again, so ERP publishes show immediately.
// These requests are answered from the server cache (fast; cleared on every
// ERP publish); `uncached` asks the ERP itself (background re-checks).
const fresh = <T,>(c: Cached<T> | null | undefined): c is Cached<T> =>
  !!c && c.value === undefined && Date.now() - c.at < CACHE_TTL_MS;

async function getJson(url: string): Promise<Record<string, unknown>> {
  const res = await fetch(url, { cache: 'no-store', headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`${url} responded ${res.status}`);
  return (await res.json()) ?? {};
}

function editedPaths(): Cached<Set<string>> {
  if (fresh(pathsCache)) return pathsCache;
  const entry: Cached<Set<string>> = {
    at: Date.now(),
    promise: getJson(API)
      .then((json) => {
        knownPaths = new Set((Array.isArray(json.paths) ? json.paths : []).filter((p): p is string => typeof p === 'string'));
        return knownPaths;
      })
      .catch((error) => {
        warn('could not load edited pages list', error);
        return new Set<string>();
      }),
  };
  entry.promise.then((value) => (entry.value = value));
  pathsCache = entry;
  return entry;
}

function pageEdits(path: string, uncached = false): Promise<ErpEdit[]> {
  const url = `${API}?path=${encodeURIComponent(path)}${uncached ? '&fresh=1' : ''}`;
  const cached = editsCache.get(url);
  if (fresh(cached)) return cached.promise;
  const promise = getJson(url).then((json) => {
    // ERP unreachable: an error, not "no edits", so nothing already applied is reverted.
    if (json.ok === false) throw new Error('ERP unreachable');
    return Array.isArray(json.edits) ? (json.edits as ErpEdit[]) : [];
  });
  const entry: Cached<ErpEdit[]> = { at: Date.now(), promise };
  promise.then((value) => (entry.value = value)).catch(() => editsCache.delete(url));
  editsCache.set(url, entry);
  return promise;
}

// The edits request the <head> script (ErpAntiFlicker.tsx) started for the
// first page's path, before hydration. Taken off window once; used only by
// the first load of that path, and dropped on the first navigation elsewhere,
// so a finished result is never reused for a later visit.
type BootEdits = Promise<Record<string, unknown> | null> & { path?: string };
let boot: BootEdits | null = null;

if (typeof window !== 'undefined') {
  // Start loading the list as soon as the client bundle runs.
  editedPaths();
  const w = window as unknown as Record<string, unknown>;
  const pending = w[BOOT_EDITS_KEY] as BootEdits | undefined;
  if (pending && typeof pending.then === 'function' && typeof pending.path === 'string') boot = pending;
  delete w[BOOT_EDITS_KEY];
}

/* ---------------------------- DOM resolution ---------------------------- */

type Styled = HTMLElement | SVGElement;
// `null` = a copy selector ([data-erp-clone="…"]): looked up when the step runs,
// because copies only exist once their sectionDuplicate step has run.
type Resolved = { edit: ErpEdit; el: Styled | null; target?: Styled | null };

/** Areas the ERP may never change: marked data-erp-locked (Navbar, Footer). */
const LOCKED = '[data-erp-locked]';
const isLocked = (el: Element | null | undefined) => !!el?.closest(LOCKED);
const warnedLocked = new Set<string>();

function query(selector: string): Styled | null {
  try {
    const el = document.querySelector(selector);
    return el && 'style' in el ? (el as Styled) : null;
  } catch {
    return null; // invalid selector
  }
}

/**
 * Resolves every selector against the current (original) DOM, before any
 * change. Copy selectors are deferred (null) and never count as missing.
 */
function resolveAll(edits: ErpEdit[]): { resolved: Resolved[]; missing: number } {
  const resolved: Resolved[] = [];
  let missing = 0;
  const resolve = (selector: string) => (isCopySelector(selector) ? null : query(selector));
  const found = (selector: string, el: Styled | null) => !!el || isCopySelector(selector);
  for (const edit of edits) {
    const el = resolve(edit.selector);
    const target = edit.type === 'sectionMove' ? resolve(edit.target) : undefined;
    // Shared site chrome (header, footer) is the same on every page: a per-page
    // edit there only breaks it. Skipped, and not counted as missing.
    if (isLocked(el) || isLocked(target)) {
      if (!warnedLocked.has(edit.selector)) warn('skipped an edit on a locked area (header/footer)', edit.selector);
      warnedLocked.add(edit.selector);
      continue;
    }
    if (!found(edit.selector, el) || (edit.type === 'sectionMove' && !found(edit.target, target!))) {
      missing++;
      continue;
    }
    resolved.push({ edit, el, target });
  }
  return { resolved, missing };
}

/** A mutation that put new page content (not one of our own copies) in the DOM. */
const addsContent = (record: MutationRecord) =>
  Array.from(record.addedNodes).some(
    (node) => node instanceof Element && !NOT_CONTENT.test(node.tagName) && !node.closest('[data-erp-clone]'),
  );

/**
 * Some targets were not in the DOM when the edits were applied (content that
 * renders late). The edits that resolved are already on the page; this keeps
 * watching, and when new content appears applies everything again through the
 * same session: revert, resolve against the original DOM (selectors are only
 * valid there: moves and added sections shift positions), apply, all in one
 * task before the next paint. Stops once nothing is missing, at the deadline,
 * or when the returned function is called.
 */
function watchMissing(edits: ErpEdit[], session: EditSession, missing: number): () => void {
  let frame = 0;
  let stopped = false;
  const stop = () => {
    if (stopped) return;
    stopped = true;
    observer.disconnect();
    clearTimeout(timer);
    cancelAnimationFrame(frame);
  };
  const observer = new MutationObserver((records) => {
    if (frame || !records.some(addsContent)) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      session.revert();
      const result = resolveAll(edits);
      session.apply(result.resolved);
      observer.takeRecords(); // our own changes are not new content
      missing = result.missing;
      if (missing === 0) stop();
    });
  });
  observer.observe(document.body, { childList: true, subtree: true });
  const timer = setTimeout(() => {
    warn(`${missing} edit target(s) not found on this page`);
    stop();
  }, MAX_WAIT_FOR_DOM_MS);
  return stop;
}

/* ---------------------------- apply / revert ---------------------------- */

// Containers that manage their own layout; makeRoomFor leaves them alone.
const SLIDER_CLASS = /swiper|slick|carousel|owl-|splide|flickity|glide/i;
const MAX_ROOM_DEPTH = 12;
const POSITIONED = /^(absolute|fixed|sticky)$/;

// Text/border settings on a table, its body or a row also go on its cells.
// Mirrors targetsFor in the ERP styleUtils.js.
const TABLE_PART = /^(TABLE|THEAD|TBODY|TFOOT|TR)$/;
const CELL_PROPERTY =
  /^(font-family|font-size|font-weight|font-style|line-height|letter-spacing|text-transform|text-align|border-color)$/;

// Responsive/lazy image attributes that would bring the old file back.
// Same lists as the ERP's page-edits.js.
const LAZY_SRC = [
  'data-src', 'data-lazy-src', 'data-original', 'data-lazy', 'data-ll-src', 'data-orig-src',
  'data-pagespeed-lazy-src', 'data-actualsrc', 'data-echo',
];
const LAZY_SRCSET = ['data-srcset', 'data-lazy-srcset', 'data-ll-srcset'];
const LAZY_BACKGROUND = [
  'data-bg', 'data-background', 'data-bg-image', 'data-background-image', 'data-lazy-background', 'data-ll-bg',
];
// Every attribute an edit can set: watched on edited elements (EditSession.setAttr).
const EDITED_ATTRIBUTES = ['alt', 'src', 'srcset', 'sizes', ...LAZY_SRC, ...LAZY_SRCSET, ...LAZY_BACKGROUND];

// An attribute the ERP set on an element: its ERP value, and the value the page
// itself (React) wants there, which is what revert puts back.
type EditedAttribute = { value: string | null; original: string | null };
// `held`: the ERP values are on the element now (false while it shows another image).
type EditedElement = { held: boolean; attributes: Map<string, EditedAttribute> };

/*
 * Sections added in the ERP editor ("insert"). REFERENCE_SECTION_CSS is
 * addSectionStyle from the ERP's page-edits.js, copied verbatim, so added
 * sections (incl. buttons, cards and image-left/right) look as in the editor
 * preview. Keep it in sync with that script. Typography comes from each
 * section's `theme` (this site's fonts, sampled by the editor).
 */
const SECTION_STYLE_ID = 'erp-section-style';
const REFERENCE_SECTION_CSS =
  '.erp-section{box-sizing:border-box;width:100%;max-width:1200px;margin:48px auto;padding:0 20px}.erp-section>*:first-child{margin-top:0}.erp-section p{margin:0 0 12px}.erp-section h2,.erp-section h3,.erp-section h4{margin:24px 0 12px}.erp-section ul,.erp-section ol{margin:12px 0;padding-left:1.5em}.erp-section ul{list-style:disc}.erp-section ol{list-style:decimal}.erp-section img{display:block;max-width:100%;height:auto;margin:16px 0}.erp-section table{width:100%;border-collapse:separate;border-spacing:0;margin:16px 0;border:1px solid rgba(127,127,127,.35);overflow:hidden}.erp-section th,.erp-section td{border:0 solid rgba(127,127,127,.35);border-right-width:1px;border-bottom-width:1px;padding:10px 12px;text-align:left;vertical-align:top}.erp-section tr>:last-child{border-right-width:0}.erp-section tr:last-child>*{border-bottom-width:0}.erp-section th{font-weight:600;background:rgba(127,127,127,.08)}.erp-section td p,.erp-section th p{margin:0}.erp-section a.erp-btn{display:inline-block;margin:8px 12px 8px 0;padding:12px 24px;border:2px solid var(--erp-btn-bg,#ea580c);border-radius:var(--erp-btn-radius,8px);background:var(--erp-btn-bg,#ea580c);color:var(--erp-btn-color,#fff);font-weight:600;line-height:1.2;text-decoration:none;cursor:pointer}.erp-section a.erp-btn:hover{opacity:.88}.erp-section a.erp-btn.erp-btn-outline{background:transparent;color:var(--erp-btn-bg,#ea580c)}.erp-section .erp-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:24px;margin:24px 0}.erp-section .erp-card{box-sizing:border-box;padding:24px;border:1px solid rgba(127,127,127,.25);border-radius:12px;background:rgba(127,127,127,.04)}.erp-section .erp-card>*:first-child{margin-top:0}.erp-section .erp-card>*:last-child{margin-bottom:0}.erp-section .erp-card img{margin:0 0 16px;border-radius:8px}.erp-section.erp-layout-image-left,.erp-section.erp-layout-image-right{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:repeat(var(--erp-text-rows,1),auto) 1fr;column-gap:40px;align-items:start}.erp-layout-image-left>*{grid-column:2}.erp-layout-image-left>img:first-of-type{grid-column:1;grid-row:1/-1}.erp-layout-image-right>*{grid-column:1}.erp-layout-image-right>img:first-of-type{grid-column:2;grid-row:1/-1}.erp-layout-image-left>img:first-of-type,.erp-layout-image-right>img:first-of-type{width:100%;height:auto;margin:0;align-self:center}@media (max-width:767px){.erp-section.erp-layout-image-left,.erp-section.erp-layout-image-right{display:block}.erp-layout-image-left>img:first-of-type,.erp-layout-image-right>img:first-of-type{margin:16px 0}}';
/*
 * Site additions, after the reference so it stays untouched. Only properties
 * the reference leaves unset: Tailwind's preflight resets heading sizes, so
 * these give a fallback when a section's theme has none (theme rules are more
 * specific and win), and wide tables scroll sideways on phones.
 */
const SITE_SECTION_CSS = [
  '.erp-section h1{font-size:2.5rem;line-height:1.1;margin:24px 0 12px}',
  '.erp-section h2{font-size:2.25rem;line-height:1.15}',
  '.erp-section h3{font-size:1.5rem;line-height:1.25}',
  '.erp-section h4{font-size:1.25rem;line-height:1.3}',
  '.erp-section li{margin:4px 0}',
  '.erp-section strong,.erp-section b{font-weight:600}',
  '.erp-section a:not(.erp-btn){color:#8b6914;text-decoration:underline;text-underline-offset:4px}',
  '.erp-section blockquote{margin:16px 0;padding-left:16px;border-left:4px solid #c9a55b}',
  '.erp-section hr{margin:24px 0;border:0;border-top:1px solid #eadfce}',
  '.erp-section figcaption{margin-top:8px;font-size:.875rem;color:#737373}',
  '@media (max-width:767px){',
  '.erp-section{margin:32px auto}',
  '.erp-section h1{font-size:2rem}',
  '.erp-section h2{font-size:1.875rem}',
  '.erp-section table{display:block;overflow-x:auto;max-width:100%}',
  '}',
].join('');

// Text in cells and list items is wrapped in <p> by the editor; it follows the cell.
const INHERIT_INNER_PARAGRAPH =
  'font-family:inherit;font-size:inherit;font-weight:inherit;font-style:inherit;' +
  'line-height:inherit;letter-spacing:inherit;text-transform:inherit;color:inherit';

// "btn" theme: these become CSS variables used by a.erp-btn; the rest styles a.erp-btn.
const BUTTON_VARIABLES: Record<string, string> = {
  'background-color': '--erp-btn-bg',
  color: '--erp-btn-color',
  'border-radius': '--erp-btn-radius',
};

/*
 * Always on edited pages (pasted icons and coloured words can appear without
 * any added section). Keeps site rules such as `svg{width:…}`, `span{display:block}`
 * or `h1 span{color:…}` from resizing icons or repainting coloured words.
 */
const EDIT_BASE_STYLE_ID = 'erp-edit-base-style';
const EDIT_BASE_CSS =
  '.erp-icon{display:inline-flex;flex-shrink:0;vertical-align:middle;line-height:0}' +
  '.erp-icon>svg.erp-icon-svg{display:block;width:100%;height:100%;max-width:none;max-height:none;flex-shrink:0}' +
  'h1 .erp-icon,h2 .erp-icon,h3 .erp-icon,h4 .erp-icon,h5 .erp-icon,h6 .erp-icon,p .erp-icon,a .erp-icon,button .erp-icon,li .erp-icon{margin-inline-end:.35em}' +
  'span[data-erp-color]{display:inline}';

function ensureEditBaseStyle() {
  if (document.getElementById(EDIT_BASE_STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = EDIT_BASE_STYLE_ID;
  style.textContent = EDIT_BASE_CSS;
  document.head.appendChild(style);
}

type InsertEdit = Extract<ErpEdit, { type: 'sectionInsert' }>;
type PasteEdit = Extract<ErpEdit, { type: 'sectionPaste' }>;
type ElementEdit = Extract<ErpEdit, { type: 'elementEdit' }>;

function ensureSectionStyle() {
  if (document.getElementById(SECTION_STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = SECTION_STYLE_ID;
  style.textContent = REFERENCE_SECTION_CSS + SITE_SECTION_CSS;
  document.head.appendChild(style);
}

const scopeOf = (id: string) => `.erp-section[data-erp-clone="${id}"]`;

/** CSS for one added section's typography and button style, scoped to that section. */
function sectionThemeCss(edit: InsertEdit): string {
  if (!isCopyId(edit.id)) return '';
  const scope = scopeOf(edit.id);
  const declarations = (styles: ErpStyle[], rename?: Record<string, string>) =>
    styles.map(([property, value]) => `${rename?.[property] ?? property}:${value}`).join(';');
  const rules = edit.theme
    .map(([tag, styles]) => {
      const safe = styles.filter(([property, value]) => isSafeThemeStyle(property, value));
      if (!safe.length) return '';
      if (tag !== 'btn') return `${scope} ${tag}{${declarations(safe)}}`;
      const colours = safe.filter(([property]) => BUTTON_VARIABLES[property]);
      const rest = safe.filter(([property]) => !BUTTON_VARIABLES[property]);
      return (
        (colours.length ? `${scope}{${declarations(colours, BUTTON_VARIABLES)}}` : '') +
        (rest.length ? `${scope} a.erp-btn{${declarations(rest)}}` : '')
      );
    })
    .join('');
  if (!rules) return '';
  return `${rules}${scope} th p,${scope} td p,${scope} li p{${INHERIT_INNER_PARAGRAPH}}`;
}

/** A custom section's own CSS, nested in its scope ("&" is the section). */
function customSectionCss(edit: InsertEdit): string {
  if (edit.kind !== 'custom' || !isCopyId(edit.id) || !isSafeCustomCss(edit.css) || !edit.css.trim()) return '';
  return `${scopeOf(edit.id)}{${edit.css}}`;
}

/* ------------------------- making room for content ------------------------ */
// Mirrors liftFixedHeight / coveredTop / contentTop / topGaps / keepTopGaps /
// makeRoomForCopy in the ERP's page-edits.js. Measuring helpers are pure; the
// writes go through EditSession.setStyle so they are reverted.

const isSlider = (node: Element) => typeof node.className === 'string' && SLIDER_CLASS.test(node.className);

// The lowest allowed top for the content holding an element, per ancestor.
type Gap = { node: HTMLElement; child: Element; gap: number };

/** How far down from the top of the node its padding or an overlaid (positioned) header reaches. */
function coveredTop(node: HTMLElement, child: Element): number {
  const box = node.getBoundingClientRect();
  const style = getComputedStyle(node);
  let covered = parseFloat(style.paddingTop) + parseFloat(style.borderTopWidth) || 0;
  const y = box.top + 2;
  if (y < 0 || y > window.innerHeight || !document.elementsFromPoint) return covered;
  for (const at of [0.1, 0.5, 0.9]) {
    for (const element of document.elementsFromPoint(box.left + box.width * at, y)) {
      if (element.contains(node) || child.contains(element) || element.contains(child)) continue;
      const rect = element.getBoundingClientRect();
      if (rect.height >= box.height * 0.6 || rect.top > box.top + 2) continue;
      for (let item: Element | null = element; item && item !== node; item = item.parentElement) {
        if (POSITIONED.test(getComputedStyle(item).position)) {
          covered = Math.max(covered, rect.bottom - box.top);
          break;
        }
      }
    }
  }
  return covered;
}

/** False when the element takes no space (display: none on it or an ancestor). */
const isRendered = (el: Element) => el.getClientRects().length > 0;

const MEDIA = 'img,picture,video,iframe,svg,canvas,input,button,select,textarea,embed,object';

/** True when the element shows text or media. */
const hasContent = (el: Element) => !!el.textContent?.trim() || el.matches(MEDIA) || !!el.querySelector(MEDIA);

/** An element whose every child is hidden and that has no text of its own. */
function isHusk(node: Element): boolean {
  for (const child of node.childNodes) {
    if (child.nodeType === Node.TEXT_NODE && child.textContent?.trim()) return false;
    if (!(child instanceof Element) || !isRendered(child)) continue;
    // CSS background images (hero photos) count as content.
    if (hasContent(child) || getComputedStyle(child).backgroundImage !== 'none') return false;
  }
  return true;
}

/** <main>, or a top-level page wrapper: never hidden as a leftover. */
const isPageRoot = (node: Element) => node === document.body || node.tagName === 'MAIN' || node.parentElement === document.body;

/** Top of the content around the child: it and the in-flow elements before it. */
function contentTop(child: Element): number {
  let top = child.getBoundingClientRect().top;
  for (let item = child.previousElementSibling; item; item = item.previousElementSibling) {
    const rect = item.getBoundingClientRect();
    if (rect.height && !POSITIONED.test(getComputedStyle(item).position)) top = Math.min(top, rect.top);
  }
  return top;
}

/** Taken before the content changes, so keepTopGaps can tell when it grew upwards. */
function topGaps(element: Element | null): Gap[] {
  const gaps: Gap[] = [];
  let child = element;
  let node = element?.parentElement ?? null;
  for (let depth = 0; child && node && node !== document.body && depth < MAX_ROOM_DEPTH; depth++) {
    if (isSlider(node)) break;
    const gap = contentTop(child) - node.getBoundingClientRect().top;
    gaps.push({ node, child, gap: Math.min(gap, coveredTop(node, child) + 24) });
    child = node;
    node = node.parentElement;
  }
  return gaps;
}

const changesText = (edit: ElementEdit) => edit.text !== undefined || edit.html !== undefined;

class EditSession {
  // Original style attribute of every element touched (restored last).
  private styles = new Map<Styled, string | null>();
  // Structural changes (text, moves, copies), undone in reverse order.
  private undo: (() => void)[] = [];
  // Changed text and added sections, measured again once images and fonts load.
  private grow: [Styled, Gap[]][] = [];
  // Bumped by revert, so late load/font callbacks of an old apply do nothing.
  private generation = 0;
  // Attributes set by edits (alt, src, …), kept applied when React rewrites them.
  private edited = new Map<Element, EditedElement>();
  private attributeWatcher: MutationObserver | null = null;
  // Which image each edited element showed when it was first edited (its own
  // src + srcset). Kept across revert, so a re-apply while a slider shows
  // another slide does not take that slide for the edited one.
  private editedImage = new WeakMap<Element, string>();

  private setStyle(el: Styled, property: string, value: string) {
    if (!this.styles.has(el)) this.styles.set(el, el.getAttribute('style'));
    el.style.setProperty(property, value, 'important');
  }

  /** The step's element: resolved up front, or looked up now for copy selectors. */
  private live(selector: string, early: Styled | null | undefined): Styled | null {
    const el = early ?? (isCopySelector(selector) ? query(selector) : null);
    return el?.isConnected ? el : null;
  }

  private static write(el: Element, name: string, value: string | null) {
    if (el.getAttribute(name) === value) return;
    if (value === null) el.removeAttribute(name);
    else el.setAttribute(name, value);
  }

  /** The page's own value of an attribute: what React last wrote, not what an edit put there. */
  private ownValue(el: Element, name: string): string | null {
    const attribute = this.edited.get(el)?.attributes.get(name);
    return attribute ? attribute.original : el.getAttribute(name);
  }

  /** Identifies the image the page itself shows in the element (its own src and srcset). */
  private ownImage(el: Element): string {
    return `${this.ownValue(el, 'src')}\n${this.ownValue(el, 'srcset')}`;
  }

  /**
   * Sets (or removes, for null) an attribute and keeps it that way: React
   * rewrites the attributes of elements it re-renders (a slider's <img> gets a
   * new src and alt on every slide), which used to wipe the edit. Revert puts
   * back the page's own value, as React last wrote it.
   */
  private setAttr(el: Element, name: string, value: string | null) {
    let state = this.edited.get(el);
    if (!state) {
      if (!this.editedImage.has(el)) this.editedImage.set(el, this.ownImage(el));
      state = { held: this.editedImage.get(el) === this.ownImage(el), attributes: new Map() };
      this.edited.set(el, state);
      this.attributeWatcher ??= new MutationObserver((records) => this.onAttributesChanged(records));
      this.attributeWatcher.observe(el, { attributes: true, attributeFilter: EDITED_ATTRIBUTES });
    }
    const attribute = state.attributes.get(name);
    if (attribute) attribute.value = value;
    else state.attributes.set(name, { value, original: el.getAttribute(name) });
    if (state.held) EditSession.write(el, name, value);
  }

  /**
   * React changed an attribute of an edited element. Its new value becomes the
   * one to restore, and the ERP values are put back, unless the element now
   * shows another image than the one that was edited (its own src/srcset
   * differ from when the edit was first applied: a slider moved to another
   * slide). Then React's values stand until that image is showing again.
   */
  private onAttributesChanged(records: MutationRecord[]) {
    const changed = new Set<Element>();
    for (const record of records) {
      const el = record.target as Element;
      const state = this.edited.get(el);
      const name = record.attributeName;
      if (!state || !name) continue;
      const attribute = state.attributes.get(name);
      if (attribute) {
        const current = el.getAttribute(name);
        // Our own write (or nothing new): not a change by the page.
        if (current === (state.held ? attribute.value : attribute.original)) continue;
        attribute.original = current;
      }
      changed.add(el);
    }
    for (const el of changed) {
      const state = this.edited.get(el)!;
      state.held = this.editedImage.get(el) === this.ownImage(el);
      for (const [name, attribute] of state.attributes) {
        EditSession.write(el, name, state.held ? attribute.value : attribute.original);
      }
    }
    this.attributeWatcher?.takeRecords(); // drop the records of our own writes
  }

  /** Takes a node out of the page; revert puts it back in the same place. */
  private detach(node: Element) {
    const parent = node.parentNode;
    if (!parent) return;
    const next = node.nextSibling;
    node.remove();
    this.undo.push(() => {
      if (next && next.parentNode === parent) parent.insertBefore(node, next);
      else parent.appendChild(node);
    });
  }

  private replaceContent(el: Styled, content: Node[] | DocumentFragment) {
    const nodes = Array.from(el.childNodes);
    this.undo.push(() => el.replaceChildren(...nodes));
    // Elements added inside it by earlier steps (a pasted icon in a heading,
    // data-erp-clone) stay where they were: before the text if they led it.
    const added = nodes.filter((n): n is Element => n instanceof Element && n.hasAttribute('data-erp-clone'));
    const leading = added.filter((n) => nodes.indexOf(n) === 0);
    const trailing = added.filter((n) => nodes.indexOf(n) !== 0);
    const fresh = content instanceof DocumentFragment ? Array.from(content.childNodes) : content;
    el.replaceChildren(...leading, ...fresh, ...trailing);
  }

  /** <style> in <head> for one added section, removed again on revert. */
  private addStyle(css: string, attribute: string, id: string) {
    if (!css) return;
    const style = document.createElement('style');
    style.setAttribute(attribute, id);
    style.textContent = css;
    document.head.appendChild(style);
    this.undo.push(() => style.remove());
  }

  private editImage(el: Styled, edit: ElementEdit) {
    const { image, backgroundImage } = edit;
    if (image && el.tagName === 'IMG') {
      if (isSafeImageUrl(image.src)) {
        this.setAttr(el, 'src', image.src);
        // next/image and lazy loaders would load the old file from these.
        for (const name of ['srcset', 'sizes', ...LAZY_SRCSET]) if (el.hasAttribute(name)) this.setAttr(el, name, null);
        for (const name of LAZY_SRC) if (el.hasAttribute(name)) this.setAttr(el, name, image.src);
        el.closest('picture')?.querySelectorAll('source').forEach((source) => this.detach(source));
      }
      if (typeof image.alt === 'string') this.setAttr(el, 'alt', image.alt);
    }
    if (isSafeImageUrl(backgroundImage)) {
      this.setStyle(el, 'background-image', `url("${backgroundImage}")`);
      for (const name of LAZY_BACKGROUND) if (el.hasAttribute(name)) this.setAttr(el, name, null);
    }
  }

  private editElement(el: Styled, edit: ElementEdit) {
    this.editImage(el, edit);
    if (typeof edit.html === 'string') {
      // Rich text (paragraphs, bold, links, font sizes), sanitized again here.
      this.replaceContent(el, sanitizeErpHtml(edit.html, 'rich'));
    } else if (typeof edit.text === 'string') {
      // Plain text: every line break shows as a new line.
      const content: Node[] = [];
      edit.text.split('\n').forEach((line, i) => {
        if (i) content.push(document.createElement('br'));
        content.push(document.createTextNode(line));
      });
      this.replaceContent(el, content);
    }
    for (const [property, value] of edit.styles) {
      if (!isSafeStyle(property, value)) continue;
      this.setStyle(el, property, value);
      const descendants =
        property === 'color' || property === 'text-decoration'
          ? el.querySelectorAll('*')
          : TABLE_PART.test(el.tagName) && CELL_PROPERTY.test(property)
            ? el.querySelectorAll('th,td')
            : null;
      descendants?.forEach((child) => {
        if (!('style' in child)) return;
        // Words coloured in the text editor keep their own colour.
        if (property === 'color') {
          const colored = child.closest('[data-erp-color]');
          if (colored && colored !== el && el.contains(colored)) return;
        }
        this.setStyle(child as Styled, property, value);
      });
    }
  }

  /** New section written in the ERP editor, placed before/after the anchor. */
  private insert(anchor: Styled, edit: InsertEdit) {
    if (!isCopyId(edit.id) || document.querySelector(`[data-erp-clone="${edit.id}"]`)) return;
    ensureSectionStyle();
    const custom = edit.kind === 'custom';
    const section = document.createElement('section');
    section.className = custom ? 'erp-section erp-custom' : 'erp-section';
    section.setAttribute('data-erp-clone', edit.id);
    if (edit.layout) section.classList.add(`erp-layout-${edit.layout}`);
    section.append(sanitizeErpHtml(edit.html, custom ? 'custom' : 'section'));
    // Image left/right: the image spans every text row.
    const textRows = section.children.length - (section.querySelector(':scope > img') ? 1 : 0);
    section.style.setProperty('--erp-text-rows', String(Math.max(textRows, 1)));
    const gaps = topGaps(anchor);
    if (edit.position === 'before') anchor.before(section);
    else anchor.after(section);
    // React doesn't know about added sections: always take them out on cleanup.
    this.undo.push(() => section.remove());
    // Theme first, then the custom CSS, so the section's own CSS wins.
    this.addStyle(sectionThemeCss(edit), 'data-erp-theme', edit.id);
    this.addStyle(customSectionCss(edit), 'data-erp-custom', edit.id);
    this.grow.push([section, gaps]);
  }

  private move(el: Styled, target: Styled, position: 'before' | 'after') {
    const parent = el.parentNode;
    if (!parent || target === el || el.contains(target)) return;
    const next = el.nextSibling;
    this.undo.push(() => {
      try {
        if (next && next.parentNode === parent) parent.insertBefore(el, next);
        else if (!next) parent.appendChild(el);
      } catch (error) {
        warn('could not restore moved section', error);
      }
    });
    if (position === 'before') target.before(el);
    else target.after(el);
  }

  private duplicate(el: Styled, id: string) {
    if (document.querySelector(`[data-erp-clone="${id}"]`)) return;
    const copy = el.cloneNode(true) as Styled;
    copy.setAttribute('data-erp-clone', id);
    const gaps = topGaps(el);
    el.after(copy);
    // React doesn't know about copies: always take them out again on cleanup.
    this.undo.push(() => copy.remove());
    this.makeRoomFor(copy, gaps);
  }

  /**
   * Copy & paste of an element (also from another page) or an icon from the
   * ERP icon library. Mirrors the "paste" branch of the ERP's page-edits.js.
   */
  private paste(anchor: Styled, edit: PasteEdit) {
    if (!isCopyId(edit.id) || document.querySelector(`[data-erp-clone="${edit.id}"]`)) return;
    const holder = document.createElement('template');
    holder.content.append(sanitizeErpHtml(edit.html, 'custom'));
    const looseText = Array.from(holder.content.childNodes).some(
      (node) => node.nodeType === Node.TEXT_NODE && (node.nodeValue ?? '').trim(),
    );
    let pasted: Element;
    if (holder.content.children.length === 1 && !looseText) {
      pasted = holder.content.firstElementChild!;
    } else {
      pasted = document.createElement('div');
      pasted.append(holder.content);
    }
    if (!pasted.childNodes.length && !pasted.attributes.length) return; // nothing survived sanitizing
    pasted.setAttribute('data-erp-clone', edit.id);
    // A copy of a section added in the editor keeps its base layout.
    if (pasted.matches('.erp-section') || pasted.querySelector('.erp-section')) ensureSectionStyle();
    const gaps = topGaps(anchor);
    if (edit.position === 'before') anchor.before(pasted);
    else if (edit.position === 'inside') anchor.appendChild(pasted);
    else if (edit.position === 'start') anchor.insertBefore(pasted, anchor.firstChild);
    else anchor.after(pasted);
    // React doesn't know about pasted elements: always take them out on cleanup.
    this.undo.push(() => pasted.remove());
    if ('style' in pasted) this.grow.push([pasted as Styled, gaps]);
  }

  private coverBackground(node: Styled) {
    const style = getComputedStyle(node);
    if (style.backgroundImage !== 'none' && /^auto/.test(style.backgroundSize)) {
      this.setStyle(node, 'background-size', 'cover');
    }
  }

  /** Lifts a fixed height (not one set in the editor) when that makes the box grow. */
  private liftFixedHeight(node: Styled) {
    if (node.style.getPropertyPriority('height') === 'important' && node.style.height !== 'auto') return;
    const height = node.getBoundingClientRect().height;
    const saved = (['height', 'max-height'] as const).map(
      (p) => [p, node.style.getPropertyValue(p), node.style.getPropertyPriority(p)] as const,
    );
    this.setStyle(node, 'height', 'auto');
    this.setStyle(node, 'max-height', 'none');
    if (node.getBoundingClientRect().height <= height + 1) {
      // Didn't grow: not a fixed height. Put the inline values back.
      for (const [p, value, priority] of saved) {
        if (value) node.style.setProperty(p, value, priority);
        else node.style.removeProperty(p);
      }
      return;
    }
    this.coverBackground(node);
  }

  /** A fixed-height hero with centred content grows upwards: grow it until clear of the header. */
  private keepTopGaps(gaps: Gap[]) {
    for (const entry of gaps) {
      const { node } = entry;
      if (!node.isConnected || !node.contains(entry.child)) continue;
      // A hidden element (display: none on it or an ancestor, e.g. after a
      // sectionRemove) reports top 0, which reads as content that jumped
      // thousands of pixels upwards and used to give the footer a min-height
      // of ~1,000,000px. Nothing hidden can have lost its top gap.
      if (!isRendered(node) || !isRendered(entry.child)) continue;
      if (node.style.getPropertyPriority('height') === 'important' && node.style.height !== 'auto') continue;
      const lostNow = () => entry.gap - (contentTop(entry.child) - node.getBoundingClientRect().top);
      const minHeight = [node.style.getPropertyValue('min-height'), node.style.getPropertyPriority('min-height')] as const;
      let grew = false;
      // Never stretch a box by more than one screen in total, whatever is measured.
      const limit = node.getBoundingClientRect().height + window.innerHeight;
      // Centred content only moves down by half the extra height.
      let factor = 1;
      for (let tries = 0; tries < 4; tries++) {
        const lost = lostNow();
        const height = parseFloat(getComputedStyle(node).height);
        // A real hero only loses about a header's height; more is a bad measurement.
        if (lost <= 1 || lost > window.innerHeight || !Number.isFinite(height)) break;
        const add = Math.ceil(lost * factor);
        if (height >= limit) break;
        this.setStyle(node, 'min-height', `${Math.min(height + add, limit)}px`);
        const moved = lost - lostNow();
        if (moved <= 0.5) {
          // Growing didn't bring the content down: not a centred hero, so undo it.
          if (!grew) {
            if (minHeight[0]) node.style.setProperty('min-height', minHeight[0], minHeight[1]);
            else node.style.removeProperty('min-height');
          }
          break;
        }
        grew = true;
        factor = Math.min(add / moved, 4);
      }
      if (grew) this.coverBackground(node);
    }
  }

  /**
   * Lets new or longer content and its containers grow: fixed heights are
   * lifted, non-wrapping rows wrap and horizontal clipping is lifted. Sliders
   * are left alone.
   */
  private makeRoomFor(el: Styled, gaps: Gap[]) {
    this.keepTopGaps(gaps);
    if (!/auto|scroll/.test(getComputedStyle(el).overflowY) && el.scrollHeight > el.clientHeight + 1) {
      this.liftFixedHeight(el);
    }
    let node = el.parentElement;
    for (let depth = 0; node && node !== document.body && depth < MAX_ROOM_DEPTH; depth++, node = node.parentElement) {
      if (isSlider(node)) break;
      const style = getComputedStyle(node);
      let box = node.getBoundingClientRect();
      if (
        style.display.includes('flex') &&
        style.flexDirection.startsWith('row') &&
        style.flexWrap === 'nowrap' &&
        el.getBoundingClientRect().right > box.right + 1
      ) {
        this.setStyle(node, 'flex-wrap', 'wrap');
      }
      const elBox = el.getBoundingClientRect();
      box = node.getBoundingClientRect();
      // Only a fixed height is lifted; nothing else is resized.
      if (elBox.bottom > box.bottom + 1) this.liftFixedHeight(node);
      if (elBox.right > box.right + 1 && /hidden|clip/.test(style.overflowX)) {
        this.setStyle(node, 'width', 'auto');
        this.setStyle(node, 'max-width', 'none');
      }
    }
  }

  private makeRoom() {
    for (const [el, gaps] of this.grow) if (el.isConnected) this.makeRoomFor(el, gaps);
  }

  apply(resolved: Resolved[]) {
    const generation = this.generation;
    ensureEditBaseStyle();
    // Layout before the text changes, to keep heroes from growing upwards.
    const gaps = new Map<Resolved, Gap[]>();
    for (const entry of resolved) {
      const { edit, el } = entry;
      if (edit.type === 'elementEdit' && el && changesText(edit)) gaps.set(entry, topGaps(el));
    }
    // 1. Element edits on the original page (text, rich text, images, styles).
    for (const entry of resolved) {
      const { edit, el } = entry;
      if (edit.type !== 'elementEdit' || isCopySelector(edit.selector)) continue;
      const live = this.live(edit.selector, el);
      if (!live) continue;
      this.editElement(live, edit);
      if (changesText(edit)) this.grow.push([live, gaps.get(entry) ?? []]);
    }
    // 2. Moves, removals, duplicates and added sections, in order. Copy
    //    selectors (copies and added sections) resolve now.
    for (const { edit, el, target } of resolved) {
      if (edit.type === 'elementEdit') continue;
      const live = this.live(edit.selector, el);
      if (!live) continue;
      if (edit.type === 'sectionRemove') {
        // Hidden, not removed: React still owns the node (see top of file).
        this.setStyle(live, 'display', 'none');
      } else if (edit.type === 'sectionMove') {
        const liveTarget = this.live(edit.target, target);
        if (liveTarget) this.move(live, liveTarget, edit.position);
      } else if (edit.type === 'sectionDuplicate') {
        this.duplicate(live, edit.id);
      } else if (edit.type === 'sectionInsert') {
        this.insert(live, edit);
      } else if (edit.type === 'sectionPaste') {
        this.paste(live, edit);
      }
    }
    // 3. Last: element edits on copies and added sections (their own text and colours).
    for (const { edit } of resolved) {
      if (edit.type !== 'elementEdit' || !isCopySelector(edit.selector)) continue;
      const live = this.live(edit.selector, null);
      if (!live) continue;
      const before = changesText(edit) ? topGaps(live) : [];
      this.editElement(live, edit);
      if (changesText(edit)) this.grow.push([live, before]);
    }
    // 4. No empty leftovers: text edited down to nothing, and boxes (columns,
    //    cards, copies) whose content was all removed, would otherwise still
    //    take their padding and grid cell and show as blank space.
    this.hideLeftovers(resolved);
    // 5. Changed text and added sections may no longer fit a fixed-height box
    //    (e.g. a hero). Measured again once images and web fonts have loaded.
    this.makeRoom();
    if (!this.grow.length) return;
    const again = () => {
      if (generation === this.generation) this.makeRoom();
    };
    if (document.readyState !== 'complete') window.addEventListener('load', again, { once: true });
    document.fonts?.ready.then(again).catch(() => {});
  }

  private hideLeftovers(resolved: Resolved[]) {
    const emptied = new Set<Element>();
    for (const [el] of this.grow) {
      if (el.isConnected && isRendered(el) && !hasContent(el)) {
        this.setStyle(el, 'display', 'none');
        emptied.add(el);
      }
    }
    for (const { edit, el } of resolved) {
      if (edit.type !== 'sectionRemove') continue;
      const live = el ?? query(edit.selector);
      if (live?.isConnected) emptied.add(live);
    }
    // Walk up from each emptied element while the parent has nothing left to show.
    for (const start of emptied) {
      let node = start.parentElement;
      for (let depth = 0; node && depth < 4 && !isPageRoot(node) && !isLocked(node); depth++, node = node.parentElement) {
        if (!isRendered(node) || !isHusk(node) || getComputedStyle(node).backgroundImage !== 'none') break;
        this.setStyle(node as Styled, 'display', 'none');
      }
    }
  }

  revert() {
    this.generation++;
    this.grow = [];
    // Reverse order: a moved node's recorded sibling may be a copy, and copies
    // may have been moved, so each change is undone against the DOM it saw.
    for (const step of this.undo.reverse()) step();
    this.styles.forEach((original, el) => {
      if (original === null) el.removeAttribute('style');
      else el.setAttribute('style', original);
    });
    this.undo = [];
    this.styles.clear();
    // Edited attributes: stop watching, then give each its own (React's) value back.
    this.attributeWatcher?.disconnect();
    this.attributeWatcher = null;
    this.edited.forEach((state, el) => {
      state.attributes.forEach((attribute, name) => EditSession.write(el, name, attribute.original));
    });
    this.edited.clear();
  }
}

/** Removes the first-paint hiding added by the <head> script, if still there. */
function removeAntiFlicker() {
  document.getElementById(ANTI_FLICKER_STYLE_ID)?.remove();
}

const NOT_CONTENT = /^(SCRIPT|NOSCRIPT|STYLE|LINK|TEMPLATE)$/;

/**
 * Hides the page content while edits load: <main>, or on pages without one
 * (most code-owned pages render straight into <body>) the page's top-level
 * elements. Returns an idempotent reveal function; never hides longer than MAX_HIDE_MS.
 */
function hideMain(): () => void {
  const main = document.querySelector<HTMLElement>('body > main');
  const targets = main
    ? [main]
    : Array.from(document.body.children).filter((el): el is HTMLElement => el instanceof HTMLElement && !NOT_CONTENT.test(el.tagName));
  if (!targets.length) return () => {};
  const saved = targets.map((el) => [el, el.style.getPropertyValue('opacity'), el.style.getPropertyPriority('opacity')] as const);
  for (const el of targets) el.style.setProperty('opacity', '0', 'important');
  let revealed = false;
  const timer = setTimeout(() => reveal(), MAX_HIDE_MS);
  function reveal() {
    if (revealed) return;
    revealed = true;
    clearTimeout(timer);
    for (const [el, value, priority] of saved) {
      if (value) el.style.setProperty('opacity', value, priority);
      else el.style.removeProperty('opacity');
    }
  }
  return reveal;
}

/* ------------------------------- component ------------------------------ */

export default function ErpPageEdits() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    const path = normalizeEditPath(pathname ?? '/');
    const session = new EditSession();
    let cancelled = false;
    let reveal = () => {};
    // Live updates: what is currently applied, so a background check can tell
    // when the ERP published something new for this page.
    let applied = '[]';
    let ready = false;
    let checking = false;
    let lastCheck = Date.now();
    let stopWatching = () => {};
    // An edits request was made for this page / its answer came from the ERP itself.
    let requested = false;
    let uncached = false;

    // First load of an edited page: the <head> script has hidden <main> since
    // the first paint and already requested this path's edits. Its <style> is
    // left in place on cleanup (a StrictMode re-run reuses it); any run for
    // another path removes it before paint.
    if (boot && boot.path !== path) boot = null;
    const initial = boot;
    if (initial) reveal = removeAntiFlicker;
    else removeAntiFlicker();

    // Client navigations: when the last list has this path, hide before paint
    // so the unedited page never flashes, and ask for its edits at once. The
    // list is asked again in any case, for the next navigation.
    const known = !initial && !!knownPaths?.has(path);
    const paths = editedPaths();
    if (known) reveal = hideMain();

    // Puts `edits` on the page in place of whatever is applied now. Revert,
    // resolve against the original DOM, reveal and apply all happen in this
    // one task: no paint in between, the page never shows unedited or
    // half-updated, and the recorded <main> style never includes the temporary
    // opacity. Edits whose target is not in the DOM yet do not hold the rest
    // back: watchMissing applies them when it appears.
    const show = (edits: ErpEdit[]) => {
      stopWatching();
      session.revert();
      const { resolved, missing } = resolveAll(edits);
      reveal();
      if (edits.length) session.apply(resolved);
      applied = JSON.stringify(edits);
      if (missing) stopWatching = watchMissing(edits, session, missing);
    };

    // Asks the ERP itself (no server cache) and swaps the edits in if they
    // differ from what is applied. A failed check changes nothing.
    //  - once right after the first apply, so a page served from a cache that
    //    a publish failed to clear still corrects itself;
    //  - when the tab gets focus again (at most every RECHECK_MIN_MS), so a
    //    publish shows on a page left open without a refresh.
    const check = async (onFocus: boolean) => {
      if (!ready || checking || cancelled) return;
      if (onFocus && (document.visibilityState !== 'visible' || Date.now() - lastCheck < RECHECK_MIN_MS)) return;
      lastCheck = Date.now();
      checking = true;
      try {
        const edits = await pageEdits(path, true);
        if (cancelled || JSON.stringify(edits) === applied) return;
        show(edits);
      } catch (error) {
        warn('could not check for new edits', error);
      } finally {
        checking = false;
      }
    };

    (async () => {
      let edits: ErpEdit[];
      if (initial) {
        const json = await initial;
        if (cancelled) return;
        requested = true;
        if (json && json.ok !== false) {
          edits = Array.isArray(json.edits) ? (json.edits as ErpEdit[]) : [];
        } else {
          // The head request failed: one more try, still hidden (fail-safe: MAX_HIDE_MS).
          uncached = true;
          edits = await pageEdits(path, true);
        }
      } else {
        if (!known && (cancelled || !(await paths.promise).has(path))) return;
        if (cancelled) return;
        requested = true;
        edits = await pageEdits(path);
      }
      if (cancelled || edits.length === 0) return;
      show(edits);
    })()
      .catch((error) => warn('could not apply edits', error))
      .finally(() => {
        // Cancelled runs were revealed (or handed on) by the cleanup.
        if (cancelled) return;
        reveal();
        ready = true;
        if (requested && !uncached) void check(false);
      });

    const onVisible = () => void check(true);
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('focus', onVisible);

    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('focus', onVisible);
      stopWatching();
      if (!initial) reveal();
      session.revert();
    };
  }, [pathname]);

  return null;
}
