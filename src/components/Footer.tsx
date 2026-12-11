import Link from "next/link";
import { company, navLinks, socialLinks } from "@/lib/data";
import { services } from "@/lib/services";
import { casePages } from "@/lib/caseStudyPages";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-line px-6 py-16 md:px-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 md:flex-row md:justify-between">
        <div>
          <Logo className="h-24 w-auto sm:h-28" />
          <p className="mt-3 max-w-xs text-sm text-ink-soft">
            White-label technical build team. Builder, QA, and support behind
            every seat.
          </p>
          <p className="mt-1 text-sm text-ink-soft">{company.email}</p>
        </div>

        <div className="flex flex-col gap-0 md:gap-3">
          <span className="font-mono text-xs uppercase tracking-widest text-ink-soft">
            Menu
          </span>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-cursor="hover"
              className="block py-2.5 text-sm text-ink-soft transition-colors hover:text-ink md:py-0"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#book"
            data-cursor="hover"
            className="block py-2.5 text-sm text-ink-soft transition-colors hover:text-ink md:py-0"
          >
            Start a Project
          </a>
        </div>

        <div className="flex flex-col gap-0 md:gap-3">
          <span className="font-mono text-xs uppercase tracking-widest text-ink-soft">
            Services
          </span>
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              data-cursor="hover"
              className="block py-2.5 text-sm text-ink-soft transition-colors hover:text-ink md:py-0"
            >
              {s.name}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-0 md:gap-3">
          <Link
            href="/case-studies"
            data-cursor="hover"
            className="block py-2.5 font-mono text-xs uppercase tracking-widest text-ink-soft transition-colors hover:text-ink md:py-0"
          >
            Case studies
          </Link>
          {casePages.map((c) => (
            <Link
              key={c.slug}
              href={`/case-studies/${c.slug}`}
              data-cursor="hover"
              className="block py-2.5 text-sm text-ink-soft transition-colors hover:text-ink md:py-0"
            >
              {c.navName}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-0 md:gap-3">
          <span className="font-mono text-xs uppercase tracking-widest text-ink-soft">
            Legal
          </span>
          <Link
            href="/privacy-policy"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="hover"
            className="block py-2.5 text-sm text-ink-soft transition-colors hover:text-ink md:py-0"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="hover"
            className="block py-2.5 text-sm text-ink-soft transition-colors hover:text-ink md:py-0"
          >
            Terms of Service
          </Link>
        </div>
        <div className="flex flex-col gap-0 md:gap-3">
          <span className="font-mono text-xs uppercase tracking-widest text-ink-soft">
            Follow
          </span>
          {socialLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              className="block py-2.5 text-sm text-ink-soft transition-colors hover:text-ink md:py-0"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-7xl flex-col-reverse items-start justify-between gap-4 border-t border-line pt-8 text-xs text-ink-soft md:flex-row md:items-center">
        <span>© {new Date().getFullYear()} {company.brand}. All rights reserved.</span>
        <span>White-label &middot; Builder + QA + Support</span>
      </div>
    </footer>
  );
}
