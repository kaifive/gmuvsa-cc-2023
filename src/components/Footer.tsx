import { siteConfig } from "@/lib/show-config";

export function Footer() {
  return (
    <footer className="relative border-t border-silver/10 bg-void px-6 py-14 text-center text-xs text-silver-dim">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt="Grown UP" className="h-28 w-auto opacity-90 sm:h-32" />
        <p>
          {siteConfig.showDate} · {siteConfig.venue}, {siteConfig.venueCity}
        </p>
        <p className="max-w-md pt-2">
          A {siteConfig.org} production. This site is a commemorative archive.
        </p>
      </div>
    </footer>
  );
}
