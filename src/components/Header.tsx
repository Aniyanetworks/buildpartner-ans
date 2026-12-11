"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { navLinks } from "@/lib/data";
import { services } from "@/lib/services";
import { casePages } from "@/lib/caseStudyPages";
import Logo from "./Logo";

export default function Header({ home = true }: { home?: boolean }) {
  // On the homepage anchors scroll in place (SmoothScroll handles "#..."); on other pages they point back to "/#...".
  const prefix = home ? "" : "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-6 transition-all duration-500 md:px-12 ${
        scrolled || !home ? "bg-canvas border-b border-line" : ""
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between py-2">
        <a href={`${prefix}#top`} data-cursor="hover" className="flex items-center">
          <Logo className="h-20 w-auto sm:h-24" priority />
        </a>

        <nav className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={`${prefix}${link.href}`}
              data-cursor="hover"
              className="font-display text-sm uppercase tracking-wide text-ink-soft transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
          <div className="group relative">
            <span
              tabIndex={0}
              data-cursor="hover"
              className="cursor-default font-display text-sm uppercase tracking-wide text-ink-soft transition-colors group-hover:text-ink group-focus-within:text-ink"
            >
              Services
            </span>
            <div className="invisible absolute left-1/2 top-full z-10 -translate-x-1/2 pt-4 opacity-0 transition-opacity duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <div className="flex w-56 flex-col gap-1 rounded-2xl border border-line bg-surface p-2">
                {services.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    data-cursor="hover"
                    className="rounded-xl px-3 py-2 text-sm text-ink-soft transition-colors hover:bg-canvas hover:text-ink"
                  >
                    {s.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <div className="group relative">
            <Link
              href="/case-studies"
              data-cursor="hover"
              className="font-display text-sm uppercase tracking-wide text-ink-soft transition-colors group-hover:text-ink group-focus-within:text-ink"
            >
              Case Studies
            </Link>
            <div className="invisible absolute left-1/2 top-full z-10 -translate-x-1/2 pt-4 opacity-0 transition-opacity duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <div className="flex w-64 flex-col gap-1 rounded-2xl border border-line bg-surface p-2">
                {casePages.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/case-studies/${c.slug}`}
                    data-cursor="hover"
                    className="rounded-xl px-3 py-2 text-sm text-ink-soft transition-colors hover:bg-canvas hover:text-ink"
                  >
                    {c.navName}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </nav>

        <div className="hidden md:block">
          <a
            href={`${prefix}#book`}
            data-cursor="hover"
            className="rounded-full bg-accent px-5 py-2.5 font-display text-sm font-medium uppercase tracking-wide text-canvas transition-all hover:brightness-110"
          >
            Start a Project
          </a>
        </div>

        <button
          data-cursor="hover"
          className="-m-4 flex flex-col gap-1.5 p-4 md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`h-px w-7 bg-ink transition-transform ${
              menuOpen ? "translate-y-1.5 rotate-45" : ""
            }`}
          />
          <span
            className={`h-px w-7 bg-ink transition-transform ${
              menuOpen ? "-translate-y-1.5 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.65, 0, 0.35, 1] }}
            className="overflow-hidden border-t border-line bg-canvas md:hidden"
          >
            <div className="flex flex-col gap-6 px-6 py-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={`${prefix}${link.href}`}
                  onClick={() => setMenuOpen(false)}
                  className="font-display text-2xl uppercase tracking-wide"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex flex-col gap-3">
                <span className="font-mono text-xs uppercase tracking-widest text-ink-soft">
                  Services
                </span>
                {services.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    onClick={() => setMenuOpen(false)}
                    className="font-display text-xl tracking-wide"
                  >
                    {s.name}
                  </Link>
                ))}
              </div>
              <div className="flex flex-col gap-3">
                <Link
                  href="/case-studies"
                  onClick={() => setMenuOpen(false)}
                  className="font-mono text-xs uppercase tracking-widest text-ink-soft"
                >
                  Case Studies
                </Link>
                {casePages.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/case-studies/${c.slug}`}
                    onClick={() => setMenuOpen(false)}
                    className="font-display text-xl tracking-wide"
                  >
                    {c.navName}
                  </Link>
                ))}
              </div>
              <a
                href={`${prefix}#book`}
                onClick={() => setMenuOpen(false)}
                className="mt-2 w-fit rounded-full bg-accent px-5 py-2.5 font-display text-sm font-medium uppercase tracking-wide text-canvas"
              >
                Start a Project
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
