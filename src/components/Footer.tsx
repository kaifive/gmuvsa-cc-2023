import { siteConfig } from "@/lib/show-config";

export function Footer() {
  return (
    <footer className="relative border-t border-silver/10 bg-void px-6 py-12 text-center text-xs text-silver-dim">
      <div className="mx-auto max-w-6xl space-y-3">
        <p className="font-display text-sm uppercase tracking-[0.32em] text-silver">
          {siteConfig.shortTitle} · {siteConfig.subtitle}
        </p>
        <p>
          {siteConfig.showDate} · {siteConfig.venue}, {siteConfig.venueCity}
        </p>
        <p className="pt-3">
          A {siteConfig.org} production. This site is a commemorative archive.
        </p>
      </div>
    </footer>
  );
}
