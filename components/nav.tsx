"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Phone, X } from "lucide-react";
import { Wordmark } from "./brand";
import { Instagram } from "./icons";
import { nav, site } from "@/lib/site";

const ease = [0.32, 0.72, 0, 1] as const; // Apple-like: fast start, long soft settle

export function Nav() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu after navigating (adjust state during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding,border-color] duration-500 ${
          scrolled
              ? "border-b border-white/60 bg-cream/55 py-2.5 shadow-[0_12px_40px_-28px_rgba(36,21,16,.45)] backdrop-blur-2xl backdrop-saturate-150"
              : "border-b border-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-5 md:px-8">
          <Wordmark />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="glass flex items-center gap-1 rounded-full p-1.5">
              {nav.map((n) => {
                const active = pathname === n.href;
                return (
                  <li key={n.href} className="relative">
                    {active && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-burgundy" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
                    <Link
                      href={n.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative block rounded-full px-5 py-2 text-sm font-medium transition-colors ${active ? "text-cream" : "text-cocoa hover:text-burgundy"}`}
                    >
                      {n.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.phoneHref}
              className="hidden items-center gap-2 rounded-full bg-espresso px-5 py-3 text-sm font-semibold text-cream shadow-[0_12px_28px_-14px_rgba(36,21,16,.8)] transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-burgundy sm:inline-flex"
            >
              <Phone className="h-4 w-4" /> Order now
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative grid h-11 w-11 place-items-center rounded-full text-espresso transition-colors hover:bg-espresso/5 lg:hidden"
            >
              {/* two hairlines; the card has its own × */}
              <span
                aria-hidden
                className={`absolute h-[1.5px] w-[18px] rounded-full bg-current transition-transform duration-500 ease-[cubic-bezier(.32,.72,0,1)] -translate-y-[4px]`}
              />
              <span
                aria-hidden
                className={`absolute h-[1.5px] w-[18px] rounded-full bg-current transition-transform duration-500 ease-[cubic-bezier(.32,.72,0,1)] translate-y-[4px]`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Outside <header>: its backdrop-filter would trap a fixed child inside the bar */}
      <AnimatePresence>
        {open && (
          <motion.div key="mobile-nav" className="fixed inset-0 z-[60] lg:hidden" initial="hidden" animate="show" exit="hidden">
            {/* dim + soften the page behind the card; tap to close */}
            <motion.button
              type="button"
              aria-label="Close menu"
              tabIndex={-1}
              onClick={() => setOpen(false)}
              className="absolute inset-0 h-full w-full cursor-default bg-espresso/25 backdrop-blur-[6px]"
              variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
              transition={{ duration: 0.35 }}
            />

            <motion.div
              id="mobile-nav"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="glass absolute inset-x-3 top-3 origin-top overflow-hidden rounded-[2rem] px-6 pb-6 pt-5 sm:inset-x-6"
              variants={{
                hidden: reduce ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.97, transition: { duration: 0.25, ease } },
                show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease, staggerChildren: 0.04, delayChildren: 0.1 } },
              }}
            >
              <div className="flex items-center justify-between">
                <Wordmark />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  autoFocus
                  className="grid h-11 w-11 place-items-center rounded-full text-espresso transition-colors hover:bg-espresso/5"
                >
                  <X className="h-5 w-5" strokeWidth={1.6} />
                </button>
              </div>

              <nav aria-label="Mobile" className="mt-6">
                <ul className="divide-y divide-espresso/[0.07]">
                  {nav.map((n) => {
                    const active = pathname === n.href;
                    return (
                      <motion.li key={n.href} variants={item(reduce)}>
                        <Link
                          href={n.href}
                          aria-current={active ? "page" : undefined}
                          className={`group flex items-center justify-between py-4 text-[1.08rem] font-semibold tracking-[-0.01em] transition-colors ${active ? "text-burgundy" : "text-espresso hover:text-burgundy"}`}
                        >
                          {n.label}
                          <ArrowRight className="h-4 w-4 text-cocoa/35 transition-colors group-hover:text-burgundy" strokeWidth={1.5} />
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              <motion.a
                variants={item(reduce)}
                href={site.phoneHref}
                className="mt-6 flex items-center justify-center gap-2 rounded-full bg-espresso py-4 text-[0.95rem] font-semibold text-cream shadow-[0_14px_30px_-14px_rgba(36,21,16,.8)] transition-colors hover:bg-burgundy"
              >
                <Phone className="h-4 w-4" /> Call to order
              </motion.a>
              <motion.div variants={item(reduce)} className="mt-4 flex items-center justify-center gap-5 text-xs font-medium text-cocoa/70">
                <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-burgundy">
                  Directions
                </a>
                <span aria-hidden className="h-3 w-px bg-cocoa/20" />
                <a href={site.instagramUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-burgundy">
                  <Instagram className="h-3.5 w-3.5" /> Instagram
                </a>
                <span aria-hidden className="h-3 w-px bg-cocoa/20" />
                <span>Till {site.deliveryUntil}</span>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function item(reduce: boolean | null) {
  return {
    hidden: { opacity: 0, y: reduce ? 0 : -8, transition: { duration: 0.2 } },
    show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
  };
}
