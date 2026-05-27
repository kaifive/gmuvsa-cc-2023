"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Ticket, Menu, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/lib/show-config";
import { smoothScrollToHash } from "@/lib/smooth-scroll";

const links = [
  { href: "/#synopsis", label: "Story" },
  { href: "/#schedule", label: "Schedule" },
  { href: "/#cast", label: "Cast" },
  { href: "/#scenes", label: "Scenes" },
  { href: "/#performances", label: "Performances" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#sponsors", label: "Sponsors" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => window.innerWidth >= 768 && setMobileOpen(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  /**
   * Intercept clicks on in-page hash links so re-clicking the same link
   * always scrolls (default browser behavior is a no-op when the hash
   * doesn't change).
   */
  const onHashLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (!href.includes("#")) return;
    const [path] = href.split("#");
    const onSamePath =
      !path || path === "/" || path === window.location.pathname;
    if (!onSamePath) return;
    e.preventDefault();
    setMobileOpen(false);
    smoothScrollToHash(href);
  };

  return (
    <>
      <nav
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-300",
          scrolled || mobileOpen
            ? "border-b border-silver/10 bg-void/90 backdrop-blur-xl"
            : "bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:gap-6 sm:px-6">
          <Link
            href="/"
            onClick={(e) => onHashLinkClick(e, "/#top")}
            className="block cursor-pointer transition hover:opacity-80"
            aria-label="Grown UP — home"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt="Grown UP"
              className="h-8 w-auto sm:h-10"
            />
          </Link>

          <div className="flex items-center gap-2 sm:gap-6">
            {/* Desktop links */}
            <ul className="hidden items-center gap-7 text-sm text-silver md:flex">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={(e) => onHashLinkClick(e, l.href)}
                    className="group relative cursor-pointer py-1 transition hover:text-bone"
                  >
                    {l.label}
                    <span
                      aria-hidden
                      className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-silver transition-transform duration-300 group-hover:scale-x-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>

            {/* Primary CTA — always visible */}
            <a
              href={siteConfig.eventbriteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-bone px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-void shadow-[0_0_30px_-8px_rgba(212,207,196,0.5)] transition hover:bg-mist sm:px-5 sm:text-xs"
            >
              <Ticket className="h-3.5 w-3.5 transition group-hover:rotate-[-12deg]" strokeWidth={1.75} />
              <span className="hidden sm:inline">Get Tickets</span>
              <span className="sm:hidden">Tickets</span>
            </a>

            {/* Mobile hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="cursor-pointer rounded-full border border-silver/20 p-2 text-silver transition hover:border-mist hover:text-bone md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 top-16 z-30 bg-void/95 backdrop-blur-xl md:hidden"
          >
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } },
              }}
              className="flex flex-col gap-2 px-6 py-10"
            >
              {links.map((l) => (
                <motion.li
                  key={l.href}
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                  }}
                >
                  <Link
                    href={l.href}
                    onClick={(e) => onHashLinkClick(e, l.href)}
                    className="block border-b border-silver/10 py-5 font-display text-2xl text-bone transition hover:text-mist"
                  >
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
