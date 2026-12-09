import type { Metadata } from "next";
import Link from "next/link";
import { company, caseStudiesIntro } from "@/lib/data";
import { casePages, getCaseData } from "@/lib/caseStudyPages";
import Header from "@/components/Header";
import { LegalFooter } from "@/components/legal/parts";

const title = `White-Label Automation Case Studies for Agencies | ${company.brand}`;
const description =
  "Four white-label builds delivered inside partner accounts: an AI booking agent, server-side Meta tracking, a comment-to-DM lead magnet engine and resellable snapshots.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/case-studies" },
  openGraph: {
    type: "website",
    url: "/case-studies",
    siteName: company.brand,
    title,
    description,
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

export default function CaseStudiesIndex() {
  const base = `https://${company.domain}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "White-label automation case studies for agencies",
        description,
        url: `${base}/case-studies`,
      },
      {
        "@type": "ItemList",
        itemListElement: casePages.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${base}/case-studies/${c.slug}`,
          name: c.seoTitle,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: company.brand, item: `${base}/` },
          { "@type": "ListItem", position: 2, name: "Case studies", item: `${base}/case-studies` },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Header home={false} />

      <main className="flex-1 px-6 pb-24 pt-36 md:px-12">
        <div className="mx-auto max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-widest text-ink-soft">
            <Link href="/" className="hover:text-ink">
              {company.brand}
            </Link>{" "}
            / Case studies
          </p>
          <h1 className="mt-4 font-display text-4xl tracking-tight md:text-6xl">
            White-label case studies for agencies
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-ink-soft">
            {caseStudiesIntro.body}
          </p>

          <ul className="mt-14 grid gap-6">
            {casePages.map((c) => {
              const study = getCaseData(c.index);
              return (
                <li key={c.slug} className="rounded-2xl border border-line bg-surface p-6 md:p-8">
                  <p className="font-mono text-xs tracking-widest text-accent">
                    CASE STUDY {c.index}
                  </p>
                  <h2 className="mt-3 font-display text-2xl tracking-tight md:text-3xl">
                    <Link href={`/case-studies/${c.slug}`} className="hover:text-accent">
                      {c.seoTitle.replace(": Case Study", "")}
                    </Link>
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{c.summary}</p>
                  {study ? (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {study.stack.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-line px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-ink-soft"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  <Link
                    href={`/case-studies/${c.slug}`}
                    className="mt-5 inline-block text-sm text-accent underline underline-offset-4 hover:brightness-110"
                  >
                    Read the full case study
                  </Link>
                </li>
              );
            })}
          </ul>

          <section className="mt-16 rounded-2xl border border-line bg-surface p-8">
            <h2 className="font-display text-2xl tracking-tight">Start with one build</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
              Tell us what your client needs and we will scope it.
            </p>
            <Link
              href="/#book"
              className="mt-6 inline-block rounded-full bg-accent px-6 py-3 font-display text-sm font-medium uppercase tracking-wide text-canvas transition-all hover:brightness-110"
            >
              Start a Project
            </Link>
          </section>
        </div>
      </main>

      <LegalFooter />
    </>
  );
}
