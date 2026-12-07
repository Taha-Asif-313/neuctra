/*
 * Each product's site is the source of truth for its features, numbers and
 * pricing. Copy here describes what a product is for and where it is going,
 * so it stays true as the product grows. Optional `vision` is shown under
 * the focus line where a product has a long-term direction worth stating.
 */
const products = [
  {
    name: "Neuctra BMS",
    category: "Business management system",
    description:
      "One system to run a whole business: selling at the counter and online, stock, orders, customers, marketing, team and money, all working from one shared set of records.",
    focus: "Enter it once, and every part of the business knows about it.",
    vision:
      "BMS keeps growing with modern business practice: more automation, deeper connections and smarter insight, delivered as updates so businesses move forward without switching software.",
    image: "/logos/bms.png",
    cover: "/p-images/bms-img-p.webp",
    href: "https://bms.neuctra.com",
    actionHref: "https://bms.neuctra.com/workspaces",
    ctaLabel: "Explore BMS",
    featured: true,
    // Has its own section on the home page, so the product rows skip it.
    homeSection: true,
  },
  {
    name: "Neuctra Authix",
    category: "Identity infrastructure",
    description:
      "A practical foundation for authentication, user identity, and application data so teams can build products without repeating the same backend setup.",
    focus: "Secure access, identity flows, and better product infrastructure.",
    image: "/logos/authix.svg",
    cover: "/p-images/authix-img-p.webp",
    href: "https://authix.neuctra.com",
    actionHref: "https://authix.neuctra.com/signup",
    ctaLabel: "Get started",
    featured: true,
  },
  {
    name: "Neuctra UI",
    category: "Design system",
    description:
      "Reusable interface components and design patterns for dashboards, forms, product screens, and modern web applications.",
    focus: "Consistent interfaces and faster product iteration.",
    image: "/logos/ui.svg",
    cover: "/p-images/ui-img-p.webp",
    href: "https://ui.neuctra.com",
    actionHref: "https://ui.neuctra.com/docs",
    ctaLabel: "View docs",
    featured: true,
  },
  {
    name: "Neuctra Notlix",
    category: "Productivity & life OS",
    description:
      "A personal productivity and digital-life platform for planning, notes, memory, and organization without relying on disconnected tools.",
    focus: "Focus, planning, and everyday productivity in one place.",
    image: "/logos/notlix.png",
    cover: "/p-images/notlix-img-p.webp",
    href: "https://notlix.neuctra.com",
    actionHref: "https://notlix.neuctra.com/signup",
    ctaLabel: "Explore",
  },
  {
    name: "Neuctra Tools",
    category: "Useful utilities",
    description:
      "Fast, accessible browser-based tools for formatting, conversion, and everyday digital tasks that need to feel simple and quick.",
    focus: "Lightweight workflows and time-saving utility products.",
    image: "/logos/tools.png",
    cover: "/p-images/tools-img-p.webp",
    href: "https://tools.neuctra.com",
    actionHref: "https://tools.neuctra.com",
    ctaLabel: "Open tools",
  },
  {
    name: "Neuctra Mailer",
    category: "Email delivery & marketing",
    description:
      "Send email from your own SMTP account with a JavaScript SDK, then manage subscriber lists, campaigns, and welcome emails from one dashboard.",
    focus: "Transactional email, subscriber lists, and welcome emails.",
    image: "/logos/neuctra-mailer-logo.jpg",
    cover: "/p-images/mailer-img-p.webp",
    href: "https://mailer.neuctra.com",
    actionHref: "https://mailer.neuctra.com/signup",
    ctaLabel: "Create account",
  },
  {
    name: "Neuctra Finance",
    category: "Business finance",
    description:
      "Manage team spending with funded accounts, budgets, approval rules, and a permanent ledger that keeps investors and teams up to date.",
    focus: "Team accounts, controlled spending, and investor visibility.",
    image: "/logos/neuctra-finance-icon.png",
    cover: "/p-images/finance-img-p.webp",
    href: "https://finance.neuctra.com",
    actionHref: "https://finance.neuctra.com/signup",
    ctaLabel: "Create free account",
  },
];

const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

/** The product count as a word ("seven"), so copy never goes stale when a product is added. */
export const productCountWord = NUMBER_WORDS[products.length] ?? String(products.length);

export default products;
