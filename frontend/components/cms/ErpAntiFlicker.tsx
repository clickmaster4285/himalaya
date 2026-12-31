// components/cms/ErpAntiFlicker.tsx
// Blocking inline <head> script that keeps visitors from ever seeing the
// original content of a page that has published ERP edits. It runs before the
// body is parsed, so the decision is made before the first paint:
//   - the list of edited paths is embedded by the server (cached, tag
//     erp-edited-pages; the same list on every route, so pages stay static);
//   - if the current path is in it, <main> (or, on pages without one, the
//     page's top-level elements) is hidden by a <style>, and the
//     request for that path's edits starts at once, in parallel with the JS
//     bundle (window.__erpEditsPromise, consumed by ErpPageEdits.tsx). It is
//     answered from the server cache, so it is back long before hydration
//     ends and the page is revealed, already edited, as soon as it hydrates.
// Fail-safe: the hiding is a CSS animation, so the page always shows on its
// own, whatever fails. (An animation, not `opacity:0!important`: important
// declarations override animations, so that could never end.)
//   - FAILSAFE_S (same limit as MAX_HIDE_MS in ErpPageEdits.tsx): no answer
//     to the edits request, a failed request, or this script's own JS failing.
//   - Once the answer is here and it has edits, the hiding is restarted with
//     EDITS_PENDING_S: the edits can only be applied after hydration, and on a
//     slow phone that alone takes longer than FAILSAFE_S (measured: 4.1-4.6 s
//     on "Slow 4G" + 4x CPU, 6.5 s on the heaviest pages). Only a page bundle
//     that never hydrates waits this one out.
//   - An answer without edits (stale list): revealed at once.
// Unedited pages: nothing is added and nothing is requested.
import { getEditedPaths } from '@/lib/erp-edits';
import { ANTI_FLICKER_STYLE_ID, BOOT_EDITS_KEY } from '@/lib/erp-edits-shared';

const FAILSAFE_S = 4;
const EDITS_PENDING_S = 10;

// <main> when the page has one; most code-owned pages render straight into
// <body> (no <main>), so then the page's own top-level elements are hidden.
const HIDE_TARGETS =
  'main,body:not(:has(>main))>:not(script):not(noscript):not(style):not(link):not(template)';
// A different animation name restarts the animation when the CSS is swapped.
const hideCss = (name: string, seconds: number) =>
  `${HIDE_TARGETS}{animation:${name} ${seconds}s!important}@keyframes ${name}{from,to{opacity:0}}`;

// Path normalization mirrors normalizeEditPath (lib/erp-edits-shared.ts).
// The promise resolves to the API JSON, or null on any failure (never rejects,
// so a blocked request logs no unhandled rejection).
const script = (paths: string[]) =>
  `(function(){try{` +
  `var P=${JSON.stringify(paths).replace(/</g, '\\u003c')};` +
  `if(!P.length)return;` +
  `var d=document,h=d.documentElement,p=location.pathname;` +
  `try{p=decodeURIComponent(p)}catch(e){}` +
  `p=p.trim().toLowerCase().replace(/\\/{2,}/g,'/').replace(/\\/+$/,'');` +
  `if(p.charAt(0)!=='/')p='/'+p;` +
  `if(P.indexOf(p)<0||h.getAttribute('data-anti-flicker')==='off')return;` +
  `var s=d.createElement('style');s.id=${JSON.stringify(ANTI_FLICKER_STYLE_ID)};` +
  `s.textContent=${JSON.stringify(hideCss('erp-hide', FAILSAFE_S))};d.head.appendChild(s);` +
  `var r=fetch('/api/erp-edits?path='+encodeURIComponent(p),{cache:'no-store',headers:{Accept:'application/json'}})` +
  `.then(function(x){return x.ok?x.json():null}).catch(function(){return null});` +
  `r.path=p;window[${JSON.stringify(BOOT_EDITS_KEY)}]=r;` +
  // Still hidden (ErpPageEdits has not revealed yet) when the answer arrives.
  `r.then(function(j){try{if(!s.parentNode||!j||j.ok===false)return;` +
  `if(j.edits&&j.edits.length)s.textContent=${JSON.stringify(hideCss('erp-hide-pending', EDITS_PENDING_S))};` +
  `else s.parentNode.removeChild(s)}catch(e){}})` +
  `}catch(e){}})()`;

export default async function ErpAntiFlicker() {
  const paths = await getEditedPaths();
  if (paths.length === 0) return null;
  return <script dangerouslySetInnerHTML={{ __html: script(paths) }} />;
}
