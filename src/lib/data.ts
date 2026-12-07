// Single source of truth for contact details shown on the legal pages.
export const company = {
  brand: "BuildPartner",
  operator: "Aniya Network Solutions Inc.",
  domain: "buildpartner.cc",
  email: "hello@buildpartner.cc",
  phone: "(437) 777-8844",
  addressLines: ["40 Anglerock Drive, Cambridge, Ontario N1T1L8, Canada"],
  legalEffectiveDate: "September 24, 2026",
};

export const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/buildpartnercc" },
  { label: "Facebook", href: "https://www.facebook.com/buildpartner" },
  { label: "YouTube", href: "https://www.youtube.com/@buildpartnercc" },
];

export const navLinks = [
  { label: "Why Us", href: "#why-us" },
  { label: "What We Build", href: "#what-we-build" },
  { label: "Proof", href: "#proof" },
];

export const challenges = [
  {
    index: "01",
    text: "You win the work, then scramble to build it.",
  },
  {
    index: "02",
    text: "Freelancers are a gamble — they ghost, miss deadlines, or deliver broken automations you debug yourself at midnight.",
  },
  {
    index: "03",
    text: "A real in-house developer costs $6,000–10,000/month — too much for work that comes in waves.",
  },
  {
    index: "04",
    text: "Your team hits a wall on technical builds — API integrations, AI receptionists, custom automations.",
  },
  {
    index: "05",
    text: "No QA means it breaks in front of your client. And it's your name on the work.",
  },
];

export const whyUs = [
  {
    index: "001",
    title: "Real engineering, not click-work",
    description:
      "DevOps background across Azure, AWS, GCP, Kubernetes, and Terraform — AZ-104 and AZ-400 certified.",
  },
  {
    index: "002",
    title: "Top Rated Plus on Upwork",
    description: "100% job success — verifiable, not a manufactured score.",
  },
  {
    index: "003",
    title: "Senior capacity, accessible pricing",
    description:
      "A freelance automation/AI engineer runs $60–120/hr. You get that skill level plus QA and team backup at $25/hr.",
  },
  {
    index: "004",
    title: "White-label by default",
    description:
      "Your brand, your client relationship. We stay behind the curtain.",
  },
  {
    index: "005",
    title: "5+ years shipping for agencies",
    description: "Across North America, the UK, and the EU.",
  },
];

export const howWeHelp = [
  {
    index: "001",
    title: "Builder",
    description:
      "Architects and ships the build directly inside your accounts — GoHighLevel, Make, n8n, Zapier, websites, AI agents.",
  },
  {
    index: "002",
    title: "QA",
    description:
      "Every build is tested against the brief before it ever reaches your client. No surprises, no midnight fires.",
  },
  {
    index: "003",
    title: "Support & Backup",
    description:
      "You're never stuck waiting on one person. A team stands behind every seat.",
  },
];

export const whatWeBuild = [
  { title: "GoHighLevel builds", icon: "pipeline" },
  { title: "Make.com", icon: "flow" },
  { title: "n8n", icon: "branch" },
  { title: "Zapier", icon: "bolt" },
  { title: "Custom websites", icon: "browser" },
  { title: "AI chatbots", icon: "chat" },
  { title: "AI receptionists & voice agents", icon: "headset" },
  { title: "API integrations & custom builds", icon: "plug" },
] as const;

export const credentials = [
  { label: "Top Rated Plus", sublabel: "Upwork" },
  { label: "AZ-104", sublabel: "Azure Administrator" },
  { label: "AZ-400", sublabel: "DevOps Engineer Expert" },
];

// Anonymized case studies. No client names, logos or URLs anywhere.
// Only facts confirmed in project source docs. Do NOT add numeric results
// until the real figures are supplied and approved.
export const caseStudiesIntro = {
  heading: "Builds we've shipped, invisibly.",
  body: "Every project below was delivered white-label inside our partner's accounts. Names are withheld, because that's the point.",
};

export type CaseStudy = {
  index: string;
  title: string;
  stack: string[];
  clientType: string;
  problem: string;
  built: string[];
  outcome: string[];
  video: { id: string; title: string };
};

export const caseStudies: CaseStudy[] = [
  {
    index: "01",
    title: "AI booking assistant for a revenue agency's HVAC client",
    stack: ["GoHighLevel", "AI agent", "Calendar routing"],
    clientType:
      "HVAC companies served through a home-services marketing agency, including contractors with multi-rep sales teams.",
    problem:
      "Calendars showed reps as free on their days off, so round robin could book appointments nobody could take. The AI agent was transferring callers instead of booking them, and sending transfers to a full voicemail box.",
    built: [
      "Fixed availability at the source: each rep's calendar now counts toward conflict checks, so days off block slots.",
      "Reworked the voice agent's booking: it offers same-day slots, asks for a name only when one is missing, promises a callback when a transfer isn't answered, and emails the team when no slot is open.",
      "Built-in agent rules: STOP is honored, repair and install prices are never quoted, and the agent says it is automated when asked.",
      "Scored every agent change against test scenarios before it went live.",
    ],
    outcome: [
      "Round robin respects personal time and days off for every rep.",
      "Same-day slots are offered instead of an empty calendar.",
      "Callers who ask for a person get a callback promise, and the team gets an alert.",
    ],
    video: {
      id: "EBg0Buy1hHw",
      title: "AI Booking Agent for HVAC: No More Leads Lost to Voicemail",
    },
  },
  {
    index: "02",
    title: "White-label server-side tracking for a growth agency",
    stack: ["n8n", "Meta CAPI", "Webhooks"],
    clientType:
      "Growth agencies and their clients across several industries, delivered inside the agency's own accounts.",
    problem:
      "Purchases happened outside the website, inside booking widgets and hosted checkouts. The browser pixel caught only a fraction of sales, often without a value, so Meta was optimizing blind and ad reports didn't match real sales.",
    built: [
      "Booking platforms to n8n: the payment webhook is filtered, the booking source is classified, a dedup table blocks repeats, and each sale goes to Meta's Conversions API with hashed customer details and the real value.",
      "Hosted checkout to n8n: every sale triggers a customer lookup and a Purchase event with the amount actually paid. Test, zero-value and refund sales are filtered out.",
      "A working setup for GoHighLevel's own Conversions step, documented for other accounts.",
      "Revenue in the CRM: each booking becomes one opportunity with its value and source, plus a dashboard of booking revenue by source.",
    ],
    outcome: [
      "Purchases reach Meta from the server, whether or not the browser pixel fires.",
      "Reported purchases were checked against real sales and matched.",
      "Repeat webhooks don't double-count a sale.",
      "Booking revenue by source is visible in the CRM, and the client confirmed the live numbers matched.",
    ],
    video: {
      id: "gKXhcfl1mf8",
      title:
        "Server-Side Meta Tracking with n8n: Make Ad Reports Match Real Sales",
    },
  },
  {
    index: "03",
    title: "Lead magnet engine for a niche consulting brand",
    stack: ["GoHighLevel", "n8n", "Email automation"],
    clientType:
      "A business coach running paid Meta ads to a library of free resources.",
    problem:
      "Followers who commented or messaged a keyword were meant to get a free resource automatically. Keywords didn't always trigger, follow-ups failed, and leads arrived through landing pages, forms and DMs with no single place to see them.",
    built: [
      "Keyword resource senders for Instagram and Facebook comments and DMs, each keyword delivering its own resource, with an AI step that maps free-text comments to the right keyword.",
      "Audited the live automations and fixed the causes: follow-ups blocked by Meta's 24-hour messaging window, contacts held for days inside a workflow, and exact-match keyword rules.",
      "A lead pipeline (New Lead, Contacted, Qualified, Won / Lost) created automatically from form submissions and tagged leads, with a dashboard of leads by funnel.",
    ],
    outcome: [
      "The Facebook DM keyword workflow no longer holds contacts for days, and repeat keywords are no longer skipped.",
      "Funnel leads get a pipeline stage automatically.",
      "The client can filter leads by date and by funnel.",
    ],
    video: {
      id: "HP75ujkrADY",
      title: "Instagram Comment-to-DM Automation: Fix Missed Keywords",
    },
  },
  {
    index: "04",
    title: "Resellable AI receptionist snapshots for a home-services SaaS",
    stack: ["GHL snapshots", "AI chat and voice", "Missed-call text-back"],
    clientType:
      "An HVAC company whose follow-up system was packaged into a product for other home-service businesses.",
    problem:
      "One company's follow-up system needed to become a product other home-service businesses could buy and install.",
    built: [
      "Three plans delivered as GoHighLevel snapshots. Basic covers missed-call text-back, lead replies, reminders, estimate follow-up and review requests. Pro adds an AI chat and voice assistant, complaint handling and reactivation. Advanced adds a per-customer CRM integration.",
      "Template snapshots for HVAC, plumbing, electrical and lead capture.",
      "A customer academy course, a Results & ROI dashboard, and a sales site with a demo request form.",
      "A test plan with AI testers for voice and SMS scenarios.",
    ],
    outcome: [
      "A new customer is set up by installing a snapshot instead of a custom build.",
      "One system ships in three tiers, so pricing follows features.",
      "The ROI dashboard shows revenue from won jobs and paid invoices.",
    ],
    video: {
      id: "6iHhEn3Powc",
      title:
        "Resellable AI Receptionist Snapshots for Home Services (GoHighLevel)",
    },
  },
];
