"use client";

import Link from "next/link";
import { ArrowRight, Check, CreditCard, FileText, Globe, ShoppingBag } from "lucide-react";
import CtaLink from "@/app/components/Home/CtaLink";
import { Reveal } from "@/app/components/Home/Motion";
import { Card, CardBody, Tab, TabList, TabPanel, TabPanels, Tabs } from "@neuctra/ui";
import { Mark, Section, SectionHeader } from "@/app/components/Home/Surface";

const SERVICES = [
  {
    id: "websites",
    eyebrow: "Websites with CMS",
    link: "Business website development",
    href: "/services/cms-business-website",
    title: "A website you can edit yourself.",
    desc: "We design and build your site, then hand you an admin panel for pages, posts and images. Changing your opening hours should not need a developer.",
    Visual: CmsVisual,
  },
  {
    id: "bms",
    eyebrow: "CRM, POS & ERP",
    link: "CRM, POS and ERP with Neuctra BMS",
    href: "/services/business-management-system",
    title: "One system instead of three.",
    desc: "No separate CRM, POS and back office that never agree. We set up Neuctra BMS for your business, so leads, counter sales, stock, orders, team and books share one set of records.",
    Visual: PosVisual,
  },
  {
    id: "commerce",
    eyebrow: "Online stores",
    link: "Hosted e-commerce stores",
    href: "/services/ecommerce-development",
    title: "Sell online without a platform fee.",
    desc: "Online stores we build, host and look after, with no separate store subscription or paid theme. Connected to Neuctra BMS, your shop and your website share one stock count.",
    Visual: StoreVisual,
  },
  {
    id: "saas",
    eyebrow: "SaaS & web apps",
    link: "SaaS and MVP development",
    href: "/services/custom-saas-development",
    title: "From first version to launch day.",
    desc: "We turn a product idea into an MVP with sign-in, the core workflow and an admin area, then keep shipping once real users arrive.",
    Visual: SaasVisual,
  },
];

export default function ServicesDeck() {
  return (
    <Section id="services" labelledBy="services-heading">
      <SectionHeader
        id="services-heading"
        index="04"
        label="What the studio builds"
        title={
          <>
            Custom software development <Mark>services</Mark>
          </>
        }
        intro="Every project starts with how your business runs today. Sometimes the right answer is one of our products, a small integration, or no new software at all, and we will say so."
        action={
          <CtaLink href="/services" variant="quiet" icon={ArrowRight}>
            All services
          </CtaLink>
        }
      />

      {/* One service at a time: a short list to pick from, one card that shows it. */}
      <Reveal className="mt-12 lg:mt-16">
        <Tabs
          position="left"
          variant="solid"
          mobileVariant="scroll"
          backgroundColor="transparent"
          className="gap-8 lg:gap-12"
        >
          <TabList className="lg:w-72 lg:shrink-0" gap={4} style={{ padding: 0 }}>
            {SERVICES.map((service, index) => (
              <Tab
                key={service.id}
                index={index}
                className="!min-h-12 !justify-start !rounded-xl !text-left !text-base aria-selected:!bg-card aria-selected:!text-foreground"
              >
                <span className="font-mono text-xs text-primary">{String(index + 1).padStart(2, "0")}</span>
                <span className="ml-3">{service.eyebrow}</span>
              </Tab>
            ))}
          </TabList>
          <TabPanels className="min-w-0 flex-1">
            {SERVICES.map((service, index) => (
              <TabPanel key={service.id} index={index}>
                <ServiceCard service={service} />
              </TabPanel>
            ))}
          </TabPanels>
        </Tabs>
      </Reveal>

      <p className="t-small mt-8 text-secondary">
        <span className="font-semibold text-foreground">Also:</span>{" "}
        <Link href="/services/frontend-product-ux" className="underline decoration-border underline-offset-4 hover:decoration-primary">
          frontend systems and product UX
        </Link>
        ,{" "}
        <Link href="/services/ai-automation" className="underline decoration-border underline-offset-4 hover:decoration-primary">
          AI and workflow automation
        </Link>
        , APIs and integrations.
      </p>
    </Section>
  );
}

function ServiceCard({ service }) {
  const Visual = service.Visual;
  return (
    <Card padding="lg">
      <CardBody className="grid items-center gap-8 !px-5 !py-6 sm:!px-8 sm:!py-8 md:grid-cols-2">
        <div className="min-w-0">
          <h3 className="t-h3 text-foreground">{service.title}</h3>
          <p className="t-body mt-3 text-secondary">{service.desc}</p>
          <Link
            href={service.href}
            className="t-small group mt-4 inline-flex min-h-11 w-fit items-center gap-1.5 font-semibold text-foreground"
          >
            {service.link}
            <ArrowRight
              size={15}
              aria-hidden="true"
              className="text-primary transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>
        <div aria-hidden="true" inert className="relative flex min-h-48 items-center justify-center md:min-h-64">
          <Visual />
        </div>
      </CardBody>
    </Card>
  );
}

/* ── Visuals: small CSS loops that show each service's result ───────── */

function Panel({ children, className = "" }) {
  return (
    <div className={`w-full max-w-sm rounded-xl border border-border bg-background ${className}`}>
      {children}
    </div>
  );
}

function CmsVisual() {
  const pages = ["Home", "Services", "Hours", "Blog"];

  return (
    <Panel className="grid grid-cols-[7.5rem_minmax(0,1fr)] overflow-hidden">
      <ul className="space-y-1 border-r border-border p-2.5">
        {pages.map((page) => (
          <li
            key={page}
            className={`flex items-center gap-1.5 rounded-md px-2 py-1.5 text-[11px] ${
              page === "Hours"
                ? "bg-primary/10 font-medium text-foreground"
                : "text-muted-foreground"
            }`}
          >
            <FileText size={11} className="shrink-0" />
            <span className="truncate">{page}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-2.5 p-3.5">
        <p className="text-xs font-semibold text-foreground">Opening hours</p>
        <div className="space-y-1.5 rounded-md border border-border bg-card p-2.5 text-[11px] text-secondary">
          <p className="flex justify-between">
            <span>Mon to Fri</span>
            <span>9:00 to 18:00</span>
          </p>
          <p className="flex justify-between">
            <span>Saturday</span>
            <span className="relative">
              <span className="nx-swap-before absolute right-0">Closed</span>
              <span className="nx-swap-after font-medium text-foreground">10:00 to 14:00</span>
            </span>
          </p>
        </div>
        <span className="relative mt-1 flex h-7 items-center justify-center overflow-hidden rounded-md bg-primary text-[11px] font-semibold text-primary-foreground">
          <span className="nx-swap-before absolute">Publish</span>
          <span className="nx-swap-after flex items-center gap-1">
            <Check size={12} /> Published
          </span>
        </span>
      </div>
    </Panel>
  );
}

function StoreVisual() {
  return (
    <Panel className="overflow-hidden">
      <div className="flex items-center gap-3 border-b border-border p-3.5">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <ShoppingBag size={20} />
        </span>
        <span className="min-w-0">
          <span className="block text-xs font-semibold text-foreground">Desk lamp</span>
          <span className="block text-[11px] text-muted-foreground">$48.00</span>
        </span>
        <span className="relative ml-auto text-[10px] font-medium">
          <span className="nx-swap-before absolute right-0 whitespace-nowrap text-secondary">12 in stock</span>
          <span className="nx-swap-after whitespace-nowrap text-primary">11 in stock</span>
        </span>
      </div>
      <div className="p-3.5">
        <span className="relative flex h-8 items-center justify-center overflow-hidden rounded-md bg-primary text-[11px] font-semibold text-primary-foreground">
          <span className="nx-swap-before absolute">Add to cart</span>
          <span className="nx-swap-after flex items-center gap-1">
            <Check size={12} /> Ordered · shop shelf updated too
          </span>
        </span>
      </div>
    </Panel>
  );
}

function PosVisual() {
  const lines = [
    ["2 × Flat white", "7.00"],
    ["1 × Almond croissant", "3.80"],
    ["1 × Sourdough loaf", "6.50"],
  ];

  return (
    <Panel className="p-4 font-mono">
      <p className="mb-3 flex items-center justify-between text-[11px] text-muted-foreground">
        <span>Till 1 · Order 2041</span>
        <Globe size={12} />
      </p>
      <ul className="space-y-1.5 text-[11px] text-secondary">
        {lines.map(([item, price]) => (
          <li key={item} className="flex justify-between gap-3">
            <span className="truncate">{item}</span>
            <span>{price}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 flex justify-between border-t border-dashed border-border pt-3 text-xs font-semibold text-foreground">
        <span>Total</span>
        <span>17.30</span>
      </p>
      <span className="relative mt-3 flex h-8 items-center justify-center overflow-hidden rounded-md border border-border font-sans text-[11px] font-semibold">
        <span className="nx-swap-before absolute flex items-center gap-1.5 text-secondary">
          <CreditCard size={13} /> Tap card to pay
        </span>
        <span className="nx-swap-after flex items-center gap-1.5 text-primary">
          <Check size={13} /> Paid · stock & books updated
        </span>
      </span>
    </Panel>
  );
}

function SaasVisual() {
  const releases = [
    { version: "v0.1", title: "Sign-in and the core workflow", done: true },
    { version: "v0.2", title: "Team invites and roles", done: true },
    { version: "v1.0", title: "Public launch", done: false },
  ];

  return (
    <Panel className="p-4">
      <p className="mb-4 text-xs font-semibold text-foreground">Release plan</p>
      <ol className="relative space-y-4 before:absolute before:bottom-2 before:left-[0.6875rem] before:top-2 before:w-px before:bg-border">
        {releases.map((release) => (
          <li key={release.version} className="relative flex items-start gap-3">
            <span
              className={`relative z-10 flex h-[1.375rem] w-[1.375rem] shrink-0 items-center justify-center rounded-full border ${
                release.done
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-primary bg-card"
              }`}
            >
              {release.done ? (
                <Check size={11} />
              ) : (
                <>
                  <span className="nx-pulse absolute inset-0 rounded-full border border-primary" />
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                </>
              )}
            </span>
            <span className="min-w-0">
              <span className="block font-mono text-[10px] text-muted-foreground">
                {release.version}
              </span>
              <span className="block text-xs font-medium text-foreground">
                {release.title}
              </span>
            </span>
          </li>
        ))}
      </ol>
    </Panel>
  );
}
