/**
 * Portfolio content.
 *
 * Edit this file to update copy, accounts, services, tools, live links,
 * contact details, rates, and the portrait. Empty contact fields, an empty
 * rates list stay hidden on the site. A blank portrait path shows an empty headshot frame.
 *
 * Frame every account as day-to-day virtual assistant work.
 */

const roleLines = ["Virtual Assistant · SMM", "AI Integration & E-commerce Support"] as const;

export const profile = {
  name: "Ckyr M. Leonardo",
  roleLines,
  role: `${roleLines[0]}, ${roleLines[1]}`,
  location: "Philippines (GMT+8)",
  availability:
    "Available for Social Media Management, AI Integration, and E-commerce Support — Philippines, GMT+8",
  summary:
    "I help online brands and growing businesses scale without the busywork—combining Social Media Management, AI workflow integration, and hands-on E-commerce Support to keep content, customer inboxes, and digital storefronts running smoothly.",
} as const;

export const specialties = [
  "Social Media Management",
  "AI Integration",
  "E-commerce Support",
] as const;

/**
 * Contact details. Leave a field as "" to hide it.
 * email: full address, shown as a mailto link
 * phone: shown as a tel link
 * linkedin: full profile URL, including https://
 */
export const contact: {
  email: string;
  phone: string;
  linkedin: string;
} = {
  email: "",
  phone: "",
  linkedin: "",
};

export const hasContact = Boolean(contact.email || contact.phone || contact.linkedin);

/**
 * Portrait. Put an image in `public/` and set `src` to the file name,
 * for example "portrait.jpg". Leave `src` as "" to keep the empty headshot frame.
 * A full https URL also works. The image fills that same frame.
 */
export const portrait: {
  src: string;
  alt: string;
} = {
  src: "",
  alt: "Portrait of Ckyr M. Leonardo",
};

export type Rate = {
  name: string;
  detail: string;
  price: string;
};

/** Leave empty to hide the rates section. */
export const rates: Rate[] = [];

export const navigation = [
  { href: "#accounts", label: "Featured" },
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#tools", label: "Tools" },
  { href: "#work", label: "Live work" },
] as const;

export const focusAreas = [
  {
    title: "SMM",
    body: "Facebook Page audits, Reel-focused content planning, weekly calendars, and benefit-driven captions.",
  },
  {
    title: "AI Integration",
    body: "Workflows, monitors, reminders, and content and inbox pipelines that take repetitive work off the desk.",
  },
  {
    title: "E-commerce Support",
    body: "Store and catalogue support across Shopee, Lazada, and TikTok Shop, with inquiries guided toward checkout.",
  },
] as const;

export const serviceCategories = ["All", "SMM", "AI Integration", "E-commerce Support"] as const;

export type ServiceFilter = (typeof serviceCategories)[number];
export type ServiceCategory = Exclude<ServiceFilter, "All">;

export type Service = {
  title: string;
  description: string;
  category: ServiceCategory;
};

export const services: Service[] = [
  {
    category: "SMM",
    title: "Social Media Management & Content Strategy",
    description:
      "Facebook Page audits, Reel-focused content planning, weekly content calendars, and benefit-driven captions built to grow reach and engagement.",
  },
  {
    category: "SMM",
    title: "Creative Production & Brand Visuals",
    description:
      "Product posters, social graphics, and ad-ready visuals in Canva, plus AI-assisted image and short-form video concepts edited in CapCut for Reels and TikTok.",
  },
  {
    category: "AI Integration",
    title: "AI Integration & Workflow Automation",
    description:
      "Designing and running AI-assisted workflows, automated monitors, smart reminders, and content/inbox pipelines that eliminate repetitive manual work.",
  },
  {
    category: "AI Integration",
    title: "AI-Powered Content & Research Systems",
    description:
      "Using modern AI tools to accelerate creative ideation, competitor/page audits, copy drafting, and structured daily digests.",
  },
  {
    category: "E-commerce Support",
    title: "E-commerce Store & Catalogue Support",
    description:
      "Multi-platform store support across Shopee, Lazada, and TikTok Shop, plus maintaining clean, conversion-ready product listings and online catalogues.",
  },
  {
    category: "E-commerce Support",
    title: "Customer Support & Inbox Conversion",
    description:
      "Managing Facebook Page Messenger and customer inquiries, sharing product catalogues, answering questions quickly, and guiding buyers to checkout.",
  },
];

export type LiveLink = {
  label: string;
  href: string;
  detail: string;
  accountId: string;
};

export const liveWork: LiveLink[] = [
  {
    accountId: "manta",
    label: "MANTA Philippines on Facebook",
    href: "https://www.facebook.com/MantaPhilippines",
    detail: "Facebook Page for the performance swim gear account.",
  },
  {
    accountId: "manta",
    label: "MANTA PH Catalogue",
    href: "http://mantaphilippines.com",
    detail: "Online catalogue kept aligned with social campaigns, pricing, and new launches.",
  },
  {
    accountId: "cksports",
    label: "CKSPORTS Online Store",
    href: "https://cksportsph.github.io",
    detail: "Custom product catalogue with updated details, imagery, and a Messenger checkout flow.",
  },
];

export type Account = {
  id: string;
  name: string;
  role: string;
  category: string;
  focus: string;
  status: string;
  highlights: readonly string[];
};

export const accounts: Account[] = [
  {
    id: "manta",
    name: "MANTA Philippines",
    role: "Social Media Management & Inbox Support",
    category: "Performance swim gear",
    focus: "SMM, Content Strategy, Creative Production & Messenger Support",
    status: "Ongoing",
    highlights: [
      "Audited the Facebook Page to identify top-performing formats and built a Reel-focused weekly content strategy.",
      "Planned content calendars and wrote product-benefit captions tailored to swimmers and athletes.",
      "Designed product posters and lineup graphics in Canva, alongside AI-assisted visual and short-form video concepts.",
      "Handled Page Messenger inquiries, shared the online catalogue, and guided customers through sizing and product selection.",
      "Kept the online catalogue website aligned with social campaigns, pricing, and new launches.",
    ],
  },
  {
    id: "cksports",
    name: "CKSPORTS PH",
    role: "E-commerce Support, Digital Storefront & AI Workflows",
    category: "Sports & activewear brand",
    focus: "E-commerce Support, Online Storefront & AI Integration",
    status: "Ongoing",
    highlights: [
      "Supported multi-channel e-commerce operations across Shopee, Lazada, TikTok Shop, and Facebook.",
      "Maintained the custom online product catalogue at cksportsph.github.io with updated product details, imagery, and a Messenger checkout flow.",
      "Handled digital customer inquiries and product recommendations across social channels.",
      "Integrated AI-assisted workflows to automate recurring channel checks, inbox and content support, and exception alerts.",
    ],
  },
];

export function linksForAccount(accountId: string): LiveLink[] {
  return liveWork.filter((link) => link.accountId === accountId);
}

export const processSteps = [
  {
    number: "01",
    title: "Audit & align",
    body: "Review your brand, channels, and bottlenecks to spot where SMM, e-commerce support, or AI automation delivers the fastest impact.",
  },
  {
    number: "02",
    title: "Build smart workflows",
    body: "Put content, inbox support, and recurring digital tasks on reliable systems powered by practical AI integration.",
  },
  {
    number: "03",
    title: "Execute consistently",
    body: "Keep pages active, storefronts updated, and customer inquiries answered without you having to micromanage.",
  },
  {
    number: "04",
    title: "Communicate clearly",
    body: "Flag decisions early and share concise updates so you always know what is moving forward.",
  },
] as const;

export const toolGroups = [
  {
    name: "Social Media & Community",
    items: ["Meta Business Suite", "Facebook Pages", "Messenger"],
  },
  {
    name: "AI & Automation",
    items: [
      "AI agents & workflow automation",
      "Higgsfield",
      "OpenArt",
      "AI image & video generation tools",
    ],
  },
  {
    name: "Creative & Design",
    items: ["Canva", "CapCut — short-form video editing for Reels and TikTok", "Short-form Reel storyboarding"],
  },
  {
    name: "E-commerce Platforms",
    items: ["Shopee Seller Center", "Lazada Seller Center", "TikTok Shop Seller Center"],
  },
  {
    name: "Web & Storefronts",
    items: ["Custom static storefronts", "GitHub Pages", "HTML/CSS/JS"],
  },
  {
    name: "Productivity",
    items: ["Google Workspace (Sheets, Docs, Drive)"],
  },
] as const;
