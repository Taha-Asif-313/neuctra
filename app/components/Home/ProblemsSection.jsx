import Link from "next/link";
import {
  ArrowRight,
  Blocks,
  Code2,
  Globe,
  Network,
  Receipt,
  Rocket,
  ShoppingBag,
  Timer,
  Users,
} from "lucide-react";
import { Card, CardBody } from "@neuctra/ui";
import { Mark, Section, SectionHeader } from "@/app/components/Home/Surface";
import { Reveal } from "@/app/components/Home/Motion";

// From NEUCTRA_INTRO.md §5. Each answer links to the page that covers it in depth,
// with anchor text that says what the page is about.
const PROBLEMS = [
  {
    icon: Globe,
    problem: "Our website is hard to update, so it is always out of date.",
    answer: "A business website with an admin panel for pages, posts and images.",
    link: "Business websites with CMS",
    href: "/services/cms-business-website",
  },
  {
    icon: Users,
    problem: "Leads and follow-ups live in spreadsheets, WhatsApp and inboxes.",
    answer: "The CRM in Neuctra BMS: leads, owners and reminders on the same records as your sales and invoices.",
    link: "CRM in Neuctra BMS",
    href: "/services/custom-crm-development",
  },
  {
    icon: Receipt,
    problem: "Sales and stock are still tracked by hand at the counter.",
    answer: "The POS in Neuctra BMS, set up for your restaurant, shop or stall. Every sale updates stock and books by itself.",
    link: "POS in Neuctra BMS",
    href: "/services/pos-system-development",
  },
  {
    icon: ShoppingBag,
    problem: "We want to sell online without a monthly platform fee and a paid theme.",
    answer: "A custom online store that we build, host and look after for you.",
    link: "Hosted e-commerce stores",
    href: "/services/ecommerce-development",
  },
  {
    icon: Rocket,
    problem: "We have a product idea and need a first version real users can try.",
    answer: "A focused MVP with sign-in, the core workflow and an admin area.",
    link: "SaaS and MVP development",
    href: "/services/custom-saas-development",
  },
  {
    icon: Network,
    problem: "The business runs on a patchwork of tools that do not talk to each other.",
    answer: "Neuctra BMS: CRM, POS, stock, orders and finance in one system, set up around how you work.",
    link: "CRM, POS and ERP in one system",
    href: "/services/business-management-system",
  },
  {
    icon: Timer,
    problem: "The same manual steps eat hours of the team's week.",
    answer: "Workflow mapping first, then automation or AI where it really saves time.",
    link: "AI and workflow automation",
    href: "/services/ai-automation",
  },
  {
    icon: Code2,
    problem: "Our app team keeps rebuilding sign-in, emails and UI from scratch.",
    answer: "Neuctra Authix, Neuctra Mailer and Neuctra UI, where their current features fit your stack.",
    link: "Neuctra products",
    href: "/products",
  },
];

export default function ProblemsSection() {
  return (
    <Section panel id="problems" labelledBy="problems-heading">
      <SectionHeader
        id="problems-heading"
        index="02"
        label="Problems we solve"
        title={
          <>
            Spreadsheets, scattered leads, a site you can&apos;t update?{" "}
            <Mark>We fix that.</Mark>
          </>
        }
        intro="Most projects start with something that slows a team down every day. Find yours below. If it is not listed, describe it and we will tell you honestly whether custom software is the right fix."
      />

      {/* One card per problem; the whole card is the link. */}
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:mt-16 lg:grid-cols-4">
        {PROBLEMS.map(({ icon: Icon, ...item }, index) => (
          <Reveal as="li" key={item.href} delay={(index % 4) * 0.07} className="flex">
            <Card padding="lg" className="flex w-full transition-colors duration-200 hover:border-primary/40">
            <CardBody className="flex w-full !px-5 !py-6 sm:!px-6">
            <Link href={item.href} className="group flex w-full flex-col">
              <Icon size={22} aria-hidden="true" className="text-primary" />
              <span className="t-h4 mt-4 text-foreground transition-colors duration-200 group-hover:text-primary">
                &ldquo;{item.problem}&rdquo;
              </span>
              <span className="t-small mt-2 text-secondary">{item.answer}</span>
              <span className="t-small mt-auto flex min-h-11 items-center pt-4 font-semibold text-foreground">
                <span>
                  {item.link}
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="ml-1.5 inline-block align-[-2px] text-primary transition-transform duration-200 group-hover:translate-x-1"
                  />
                </span>
              </span>
            </Link>
            </CardBody>
            </Card>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
