"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Ticket } from "lucide-react";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/lib/show-config";

const links = [
  { href: "/#synopsis", label: "Story" },
  { href: "/#schedule", label: "Schedule" },
  { href: "/#cast", label: "Cast" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#sponsors", label: "Sponsors" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        scrolled
          ? "border-b border-silver/10 bg-void/85 backdrop-blur-xl"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-6 px-6">
        <Link
          href="/"
          className="block cursor-pointer transition hover:opacity-80"
          aria-label="Grown UP — home"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.png"
            alt="Grown UP"
            className="h-9 w-auto sm:h-10"
          />
        </Link>
        <div className="flex items-center gap-7">
          <ul className="hidden items-center gap-7 text-sm text-silver md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="cursor-pointer transition hover:text-bone hover:[text-shadow:0_0_12px_rgba(91,160,217,0.6)]"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={siteConfig.eventbriteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-bone px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-void shadow-[0_0_30px_-8px_rgba(212,207,196,0.5)] transition hover:bg-mist"
          >
            <Ticket className="h-4 w-4 transition group-hover:scale-110" />
            Get Tickets
          </a>
        </div>
      </div>
    </nav>
  );
}
