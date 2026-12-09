// SEO pages for the case studies. The facts (problem, what we built, outcome,
// stack, video) live in data.ts and are shown as they are. This file adds only
// the page-level fields: URL slug, title, description, headline and a short
// summary. Same rules as data.ts: no client names, no numbers, no prices
// unless approved.
import { caseStudies, type CaseStudy } from "./data";

export type CasePage = {
  index: string; // matches CaseStudy.index in data.ts
  slug: string;
  navName: string; // short name for menus and cards
  seoTitle: string; // <title> without the brand suffix
  description: string; // meta description, about 150-160 characters
  h1: string;
  summary: string;
  services: string[]; // related service slugs
  videoUploadDate: string; // YYYY-MM-DD, from YouTube
  videoDescription: string;
};

export const casePages: CasePage[] = [
  {
    index: "01",
    slug: "ai-booking-agent-hvac-agency",
    navName: "AI booking agent",
    seoTitle: "AI Booking Agent for HVAC Agencies: Case Study",
    description:
      "A white-label case study: round robin that respects days off, and an AI voice agent that books same-day HVAC slots instead of sending callers to voicemail.",
    h1: "AI booking agent for an HVAC agency: round robin that respects days off",
    summary:
      "An agency's HVAC clients had an AI voice agent that transferred callers instead of booking them, and calendars that showed reps as free on their days off. We fixed availability at the source and reworked how the agent books.",
    services: ["gohighlevel", "ai-agents"],
    videoUploadDate: "2026-12-01",
    videoDescription:
      "An AI voice agent was picking up calls for an agency's HVAC clients, but it was transferring callers instead of booking them. How the AI booking path was repaired so callers get same-day appointments instead of a full voicemail box.",
  },
  {
    index: "02",
    slug: "server-side-meta-tracking-n8n",
    navName: "Server-side tracking",
    seoTitle: "Server-Side Meta Tracking with n8n: Case Study",
    description:
      "A white-label n8n case study: server-side Meta Conversions API tracking, so purchases from booking widgets and checkouts reach Meta and match real sales.",
    h1: "Server-side Meta tracking with n8n: purchases reach Meta without the pixel",
    summary:
      "Purchases happened inside booking widgets and hosted checkouts, so the browser pixel caught only a fraction of sales. We moved tracking to the server, so Meta receives each sale with its real value.",
    services: ["n8n"],
    videoUploadDate: "2026-12-02",
    videoDescription:
      "When the sale happens in a third-party checkout, the Meta pixel loses the buyer. A white-label server-side tracking flow (webhook, n8n, Meta Conversions API) that gets reported purchases to match real sales.",
  },
  {
    index: "03",
    slug: "instagram-comment-to-dm-automation",
    navName: "Comment-to-DM lead magnet",
    seoTitle: "Instagram Comment-to-DM Automation: Case Study",
    description:
      "A white-label case study: Instagram and Facebook comment-to-DM keyword senders with an AI step, fixes for missed keywords and an automatic lead pipeline.",
    h1: "Instagram comment-to-DM automation: a lead magnet engine with AI keyword routing",
    summary:
      "A business coach running paid Meta ads to free resources needed every keyword comment and DM to deliver the right resource. We built the keyword senders, fixed what was breaking them and added an automatic lead pipeline.",
    services: ["gohighlevel", "n8n"],
    videoUploadDate: "2026-12-01",
    videoDescription:
      "A follower comments a keyword, and the free resource should land in their DMs. Sometimes nothing arrived. How the keyword senders were fixed, with an AI step and an automatic lead pipeline.",
  },
  {
    index: "04",
    slug: "resellable-ai-receptionist-snapshots",
    navName: "Resellable snapshots",
    seoTitle: "Resellable AI Receptionist Snapshots: Case Study",
    description:
      "A white-label case study: an HVAC follow-up system packaged as three resellable GoHighLevel snapshots with AI chat and voice, a course and an ROI dashboard.",
    h1: "Resellable AI receptionist snapshots for a home-services SaaS",
    summary:
      "One company's follow-up system became a product other home-service businesses can buy and install. We delivered it as GoHighLevel snapshots in three plans, with the pieces a customer needs around them.",
    services: ["gohighlevel", "ai-agents"],
    videoUploadDate: "2026-12-02",
    videoDescription:
      "A follow-up system works for one home-service company. Rebuilding it by hand for every new customer doesn't scale, so it was packaged as GoHighLevel snapshots in three plans.",
  },
];

export const getCasePage = (slug: string) =>
  casePages.find((c) => c.slug === slug);

export const getCasePageByIndex = (index: string) =>
  casePages.find((c) => c.index === index);

export const getCaseData = (index: string): CaseStudy | undefined =>
  caseStudies.find((c) => c.index === index);
