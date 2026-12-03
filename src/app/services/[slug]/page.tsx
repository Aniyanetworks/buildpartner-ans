import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { company } from "@/lib/data";
import { getService, services } from "@/lib/services";
import Logo from "@/components/Logo";
import { LegalFooter } from "@/components/legal/parts";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  const title = `${service.title} | ${company.brand}`;
  const url = `/services/${service.slug}`;
  return {
    title,
    description: service.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: company.brand,
      title,
      description: service.description,
      images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: service.description,
      images: ["/og-image.png"],
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const base = `https://${company.domain}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.title,
        description: service.description,
        url: `${base}/services/${service.slug}`,
        serviceType: service.name,
        provider: { "@type": "Organization", name: company.brand, url: base },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: company.brand, item: `${base}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: service.name,
            item: `${base}/services/${service.slug}`,
          },
        ],
      },
    ],
  };

  const related = service.related
    .map((r) => getService(r))
    .filter((r): r is NonNullable<typeof r> => Boolean(r));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-canvas/85 px-6 backdrop-blur-md md:px-12">
        <div className="mx-auto flex max-w-7xl items-center justify-between py-5">
          <Link href="/" data-cursor="hover" className="flex items-center">
            <Logo className="h-20 w-auto sm:h-24" priority />
          </Link>
          <Link
            href="/#book"
            data-cursor="hover"
            className="rounded-full bg-accent px-5 py-2.5 font-display text-sm font-medium uppercase tracking-wide text-canvas transition-all hover:brightness-110"
          >
            Start a Project
          </Link>
        </div>
      </header>

      <main className="flex-1 px-6 pb-24 pt-36 md:px-12">
        <article className="mx-auto max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-widest text-ink-soft">
            <Link href="/" className="hover:text-ink">
              {company.brand}
            </Link>{" "}
            / {service.name}
          </p>
          <h1 className="mt-4 font-display text-4xl tracking-tight md:text-6xl">
            {service.h1}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-ink-soft">{service.intro}</p>

          <section className="mt-16">
            <h2 className="font-display text-2xl tracking-tight">What we build</h2>
            <ul className="mt-6 grid gap-4">
              {service.built.map((b) => (
                <li key={b.title} className="rounded-2xl border border-line bg-surface p-5">
                  <h3 className="font-display text-base text-ink">{b.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{b.body}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-16">
            <h2 className="font-display text-2xl tracking-tight">How we work</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
              A builder ships the work directly inside your accounts. QA tests every build
              against the brief before it reaches your client, and a team stands behind each
              seat so you are never waiting on one person. It is white-label by default: your
              brand, your client relationship.
            </p>
          </section>

          <section className="mt-16">
            <h2 className="font-display text-2xl tracking-tight">Builds we have shipped</h2>
            <ul className="mt-6 grid gap-4">
              {service.proof.map((p) => (
                <li key={p.caseIndex} className="rounded-2xl border border-line bg-surface p-5">
                  <p className="font-mono text-xs uppercase tracking-widest text-accent">
                    Case study {p.caseIndex}
                  </p>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{p.text}</p>
                  <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                    <Link
                      href="/#proof"
                      className="text-accent underline underline-offset-4 hover:brightness-110"
                    >
                      See the case study
                    </Link>
                    <a
                      href={`https://www.youtube.com/watch?v=${p.videoId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent underline underline-offset-4 hover:brightness-110"
                    >
                      Watch the video
                    </a>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-ink-soft">
              Client names are withheld. Every project was delivered white-label inside our
              partner&rsquo;s accounts.
            </p>
          </section>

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

          <nav aria-label="Other services" className="mt-16">
            <h2 className="font-mono text-xs uppercase tracking-widest text-ink-soft">
              Other services
            </h2>
            <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/services/${r.slug}`}
                    className="text-accent underline underline-offset-4 hover:brightness-110"
                  >
                    {r.name}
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
