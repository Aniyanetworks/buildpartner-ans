import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { company } from "@/lib/data";
import { getService } from "@/lib/services";
import { casePages, getCaseData, getCasePage } from "@/lib/caseStudyPages";
import Header from "@/components/Header";
import VideoFacade from "@/components/VideoFacade";
import { LegalFooter } from "@/components/legal/parts";

export const dynamicParams = false;

export function generateStaticParams() {
  return casePages.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getCasePage(slug);
  if (!page) return {};
  const title = `${page.seoTitle} | ${company.brand}`;
  const url = `/case-studies/${page.slug}`;
  return {
    title,
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      siteName: company.brand,
      title,
      description: page.description,
      images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: page.description,
      images: ["/og-image.png"],
    },
  };
}

function Bullets({ items, check }: { items: string[]; check?: boolean }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((line) => (
        <li key={line} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft md:text-base">
          {check ? (
            <svg
              aria-hidden
              viewBox="0 0 16 16"
              className="mt-[0.3em] h-4 w-4 shrink-0 text-accent"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 8.5l3.2 3.2L13 4.8" />
            </svg>
          ) : (
            <span aria-hidden className="mt-[0.65em] h-1 w-1 shrink-0 rounded-full bg-ink-soft" />
          )}
          <span>{line}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getCasePage(slug);
  const study = page ? getCaseData(page.index) : undefined;
  if (!page || !study) notFound();

  const base = `https://${company.domain}`;
  const url = `${base}/case-studies/${page.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: page.h1,
        description: page.description,
        url,
        mainEntityOfPage: url,
        datePublished: "2026-12-09",
        dateModified: "2026-12-09",
        author: { "@type": "Organization", name: company.brand, url: base },
        publisher: { "@type": "Organization", name: company.brand, url: base },
        image: `${base}/og-image.png`,
        keywords: study.stack.join(", "),
      },
      {
        "@type": "VideoObject",
        name: study.video.title,
        description: page.videoDescription,
        thumbnailUrl: [`https://i.ytimg.com/vi/${study.video.id}/hqdefault.jpg`],
        uploadDate: page.videoUploadDate,
        embedUrl: `https://www.youtube.com/embed/${study.video.id}`,
        url: `https://www.youtube.com/watch?v=${study.video.id}`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: company.brand, item: `${base}/` },
          { "@type": "ListItem", position: 2, name: "Case studies", item: `${base}/case-studies` },
          { "@type": "ListItem", position: 3, name: page.navName, item: url },
        ],
      },
    ],
  };

  const services = page.services
    .map((s) => getService(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const others = casePages.filter((c) => c.slug !== page.slug);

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
        <article className="mx-auto max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-widest text-ink-soft">
            <Link href="/" className="hover:text-ink">
              {company.brand}
            </Link>{" "}
            /{" "}
            <Link href="/case-studies" className="hover:text-ink">
              Case studies
            </Link>{" "}
            / {page.navName}
          </p>

          <p className="mt-8 font-mono text-xs tracking-widest text-accent">
            CASE STUDY {study.index}
          </p>
          <h1 className="mt-3 font-display text-4xl tracking-tight md:text-5xl">
            {page.h1}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-ink-soft">{page.summary}</p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {study.stack.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-line px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-ink-soft"
              >
                {tag}
              </li>
            ))}
          </ul>

          <VideoFacade id={study.video.id} title={study.video.title} />
          <p className="mt-3 text-sm text-ink-soft">
            <a
              href={`https://www.youtube.com/watch?v=${study.video.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline underline-offset-4 hover:brightness-110"
            >
              Watch on YouTube
            </a>
          </p>

          <section className="mt-16">
            <h2 className="font-display text-2xl tracking-tight">Who it was for</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-soft md:text-base">
              {study.clientType}
            </p>
          </section>

          <section className="mt-12">
            <h2 className="font-display text-2xl tracking-tight">The problem</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-soft md:text-base">
              {study.problem}
            </p>
          </section>

          <section className="mt-12">
            <h2 className="font-display text-2xl tracking-tight">What we built</h2>
            <Bullets items={study.built} />
          </section>

          <section className="mt-12 rounded-2xl border border-line bg-surface p-6 md:p-8">
            <h2 className="font-display text-2xl tracking-tight">The outcome</h2>
            <Bullets items={study.outcome} check />
          </section>

          <p className="mt-8 text-sm text-ink-soft">
            Client names are withheld. This project was delivered white-label inside our
            partner&rsquo;s accounts.
          </p>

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

          <nav aria-label="Related services" className="mt-16">
            <h2 className="font-mono text-xs uppercase tracking-widest text-ink-soft">
              Related services
            </h2>
            <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-accent underline underline-offset-4 hover:brightness-110"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="More case studies" className="mt-12">
            <h2 className="font-mono text-xs uppercase tracking-widest text-ink-soft">
              More case studies
            </h2>
            <ul className="mt-4 grid gap-2">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link
                    href={`/case-studies/${o.slug}`}
                    className="text-accent underline underline-offset-4 hover:brightness-110"
                  >
                    {o.seoTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </article>
      </main>

      <LegalFooter />
    </>
  );
}
