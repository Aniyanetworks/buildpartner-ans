"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  caseStudies,
  caseStudiesIntro,
  credentials,
  type CaseStudy,
} from "@/lib/data";

/* PROOF SECTION
   Anonymized case studies only. Do not add client names, logos, URLs,
   testimonials, review scores or numeric results until real, approved
   figures are available. */

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-ink-soft">
      {children}
    </p>
  );
}

/* Click-to-load YouTube player: shows the thumbnail, and only loads the
   iframe when clicked, so four videos don't slow the page down. */
function VideoFacade({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative mt-6 aspect-video w-full overflow-hidden rounded-xl border border-line bg-canvas">
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${title}`}
          data-cursor="hover"
          className="group absolute inset-0 h-full w-full"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover opacity-70 transition-opacity duration-500 group-hover:opacity-100"
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-canvas transition-transform duration-300 group-hover:scale-110">
              <svg
                viewBox="0 0 24 24"
                className="ml-1 h-6 w-6"
                fill="currentColor"
                aria-hidden
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}

function CaseCard({ study, index }: { study: CaseStudy; index: number }) {
  const [open, setOpen] = useState(false);
  const panelId = `case-details-${study.index}`;
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay: (index % 2) * 0.1 }}
      className="flex flex-col self-start rounded-2xl border border-line bg-surface p-6 md:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="font-mono text-xs tracking-widest text-accent">
          {study.index}
        </span>
        <ul className="flex flex-wrap justify-end gap-2">
          {study.stack.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-line px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-ink-soft"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>

      <h3 className="mt-6 font-display text-2xl tracking-tight text-ink md:text-3xl">
        {study.title}
      </h3>

      <VideoFacade id={study.video.id} title={study.video.title} />

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        data-cursor="hover"
        className="mt-6 flex w-full items-center justify-between rounded-full border border-line px-5 py-3 font-mono text-xs uppercase tracking-widest text-ink transition-colors duration-300 hover:border-accent hover:text-accent"
      >
        <span>{open ? "Hide details" : "Show details"}</span>
        <svg
          aria-hidden
          viewBox="0 0 16 16"
          className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 6l5 5 5-5" />
        </svg>
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={panelId}
            key="details"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-8 space-y-6">
              <div>
                <Label>Client</Label>
                <p className="mt-2 text-sm leading-relaxed text-ink md:text-base">
                  {study.clientType}
                </p>
              </div>
              <div>
                <Label>Problem</Label>
                <p className="mt-2 text-sm leading-relaxed text-ink md:text-base">
                  {study.problem}
                </p>
              </div>
              <div>
                <Label>What we built</Label>
                <ul className="mt-2 space-y-2">
                  {study.built.map((line) => (
                    <li
                      key={line}
                      className="flex gap-3 text-sm leading-relaxed text-ink-soft md:text-base"
                    >
                      <span
                        aria-hidden
                        className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-ink-soft"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-auto pt-8">
              <div className="rounded-xl border border-line bg-canvas/60 p-5">
                <Label>Outcome</Label>
                <ul className="mt-3 space-y-2">
                  {study.outcome.map((line) => (
                    <li
                      key={line}
                      className="flex gap-3 text-sm leading-relaxed text-ink md:text-base"
                    >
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
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.article>
  );
}

export default function Proof() {
  return (
    <section
      id="proof"
      className="border-t border-line px-6 py-28 md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-ink-soft">
          Proof
        </p>
        <h2 className="mt-6 max-w-3xl font-display text-4xl tracking-tight md:text-6xl">
          {caseStudiesIntro.heading}
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
          {caseStudiesIntro.body}
        </p>

        <div className="mt-16 grid items-start gap-6 lg:grid-cols-2">
          {caseStudies.map((study, i) => (
            <CaseCard key={study.index} study={study} index={i} />
          ))}
        </div>

        <motion.ul
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex flex-wrap items-center gap-3"
        >
          {credentials.map((cred) => (
            <li
              key={cred.label}
              className="flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2"
            >
              <span className="font-display text-sm tracking-tight text-accent">
                {cred.label}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-widest text-ink-soft">
                {cred.sublabel}
              </span>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
