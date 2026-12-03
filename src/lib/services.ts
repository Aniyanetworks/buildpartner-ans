// Service pages. Every claim here comes from the site copy or the approved
// case studies in data.ts. Do NOT add numbers, prices or client names without
// confirmation.
export type Service = {
  slug: string;
  name: string;
  title: string; // page <title> (without brand suffix)
  description: string; // meta description, about 150-160 characters
  h1: string;
  intro: string;
  built: { title: string; body: string }[];
  proof: { caseIndex: string; text: string; videoId: string }[];
  related: string[]; // other service slugs
};

export const services: Service[] = [
  {
    slug: "gohighlevel",
    name: "GoHighLevel builds",
    title: "GoHighLevel Builds for Agencies (White-Label)",
    description:
      "White-label GoHighLevel builds for agencies: pipelines, calendars, AI agents, dashboards and resellable snapshots, delivered inside your own accounts.",
    h1: "GoHighLevel builds for agencies, delivered white-label",
    intro:
      "You win the client, we build the GoHighLevel setup inside your accounts. Your brand stays on it, and every build is tested before it reaches your client.",
    built: [
      {
        title: "Calendars and round robin that respect real availability",
        body: "Each rep's own calendar counts toward conflict checks, so days off and personal time block slots instead of getting booked.",
      },
      {
        title: "Pipelines and lead tracking",
        body: "Opportunities created automatically from forms and tagged leads, with stages from New Lead to Won or Lost, plus dashboards and smart lists by funnel.",
      },
      {
        title: "Resellable snapshots",
        body: "A working system packaged as GoHighLevel snapshots in tiers, with templates by trade, so a new customer is set up by installing a snapshot instead of a custom build.",
      },
      {
        title: "Conversions and revenue reporting",
        body: "A working connection for GoHighLevel's own Conversions step, plus booking revenue by source visible in the CRM.",
      },
      {
        title: "AI chat and voice agents inside GoHighLevel",
        body: "Agents with firm rules: STOP is honored, prices are never quoted, and the agent says it is automated when asked.",
      },
    ],
    proof: [
      {
        caseIndex: "01",
        text: "Round robin that respects days off, and a voice agent that books same-day slots.",
        videoId: "EBg0Buy1hHw",
      },
      {
        caseIndex: "04",
        text: "An AI receptionist and follow-up system packaged as resellable snapshots in three plans.",
        videoId: "6iHhEn3Powc",
      },
    ],
    related: ["n8n", "ai-agents"],
  },
  {
    slug: "n8n",
    name: "n8n automation",
    title: "n8n Automation and Server-Side Meta Tracking",
    description:
      "White-label n8n automation for agencies: webhooks to Meta Conversions API, deduplication, CRM revenue reporting and keyword DM workflows, built in your accounts.",
    h1: "n8n automation and server-side tracking, built in your accounts",
    intro:
      "When a sale happens outside your client's website, the browser pixel misses it. We build the n8n workflows that send those events to Meta from the server, and the automations around them.",
    built: [
      {
        title: "Webhook to Meta Conversions API",
        body: "The payment or booking webhook is filtered, classified by source, checked for duplicates, and sent to Meta as a Purchase with hashed customer details and the real value.",
      },
      {
        title: "Clean data in",
        body: "Test, zero-value and refund events are filtered out, and the booking ID is used as the event ID so repeat webhooks don't double-count a sale.",
      },
      {
        title: "Revenue in the CRM",
        body: "Each booking becomes one opportunity with its value and source, with a dashboard of booking revenue by source.",
      },
      {
        title: "Lead and DM automations",
        body: "Keyword resource senders for Instagram and Facebook, with an AI step that maps free-text comments to the right keyword, and fixes for follow-ups blocked by Meta's 24-hour messaging window.",
      },
      {
        title: "Make and Zapier too",
        body: "We also build on Make and Zapier when that is what your client already runs.",
      },
    ],
    proof: [
      {
        caseIndex: "02",
        text: "Server-side tracking for a growth agency: purchases reach Meta whether or not the pixel fires, and reported purchases were checked against real sales.",
        videoId: "gKXhcfl1mf8",
      },
      {
        caseIndex: "03",
        text: "A keyword-to-DM lead magnet engine with an automatic lead pipeline.",
        videoId: "HP75ujkrADY",
      },
    ],
    related: ["gohighlevel", "ai-agents"],
  },
  {
    slug: "ai-agents",
    name: "AI agents",
    title: "AI Receptionists and Voice Agents for Agencies",
    description:
      "White-label AI receptionists, voice and chat agents for agencies: they book appointments, follow up on missed calls and follow firm rules, tested before launch.",
    h1: "AI receptionists, voice and chat agents, built for your clients",
    intro:
      "An AI agent that only answers is not enough. We build agents that book the job, hand off cleanly, and stay inside the rules you set, then test them before they go live.",
    built: [
      {
        title: "Voice agents that book, not just transfer",
        body: "The agent offers same-day slots, asks for a name only when one is missing, promises a callback when a transfer isn't answered, and emails the team when no slot is open.",
      },
      {
        title: "Chat and SMS agents with guardrails",
        body: "STOP is always honored, repair and install prices are never quoted, and the agent says it is automated when asked.",
      },
      {
        title: "Missed-call text-back and follow-up",
        body: "Missed calls get a text back, leads get replies, and estimates get follow-ups, with tiers from a basic follow-up system up to an AI chat and voice assistant.",
      },
      {
        title: "Tested before it goes live",
        body: "Every agent change is scored against test scenarios, and flows are tested with AI testers by voice and by text.",
      },
    ],
    proof: [
      {
        caseIndex: "01",
        text: "A voice agent for an agency's HVAC clients that books same-day slots instead of sending callers to a full voicemail box.",
        videoId: "EBg0Buy1hHw",
      },
      {
        caseIndex: "04",
        text: "An AI receptionist and follow-up system packaged as resellable snapshots.",
        videoId: "6iHhEn3Powc",
      },
    ],
    related: ["gohighlevel", "n8n"],
  },
];

export const getService = (slug: string) =>
  services.find((s) => s.slug === slug);
