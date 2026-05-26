/**
 * Smooth-scroll to an in-page anchor by URL hash.
 *
 * Works around the browser quirk where clicking a link whose hash already
 * matches `window.location.hash` is a no-op — we want a repeated click to
 * scroll back to that section regardless. Always updates the hash via
 * history.replaceState (no extra entry in back-button history).
 */
export function smoothScrollToHash(href: string): void {
  const hashStart = href.indexOf("#");
  const hash = hashStart >= 0 ? href.slice(hashStart + 1) : "";

  if (!hash || hash === "top") {
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    const el = document.getElementById(hash);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      // Target not on this page yet — fall back to top
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  // Update the URL hash without triggering a default jump
  const newHash = hash ? `#${hash}` : "";
  if (window.location.hash !== newHash) {
    history.replaceState(null, "", newHash || window.location.pathname);
  }
}
