"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

const links = [
  { href: "/#synopsis", label: "Story" },
  { href: "/performances", label: "Watch" },
  { href: "/#cast", label: "Cast" },
  { href: "/#crew", label: "Crew" },
  { href: "/#sponsors", label: "Sponsors" },
  { href: "/#contact", label: "Contact" },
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
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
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
      </div>
    </nav>
  );
}
