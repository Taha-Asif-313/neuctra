import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  CalendarCheck,
  CarFront,
  Check,
  Shapes,
  ShoppingBag,
  UtensilsCrossed,
} from "lucide-react";
import CtaLink from "@/app/components/Home/CtaLink";
import { KineticHeading, Reveal } from "@/app/components/Home/Motion";
import { Eyebrow, Mark } from "@/app/components/Home/Surface";
import products from "@/app/data/products";

/*
 * Neuctra BMS gets its own section on a dark surface. Links, logo and the
 * "where it's heading" line come from app/data/products.js, and nothing here
 * states a count of features, so BMS can grow without this copy going stale.
 * Its own site (bms.neuctra.com) carries the full, current feature list.
 */
const bms = products.find((product) => product.name === "Neuctra BMS");

// Areas of the business BMS runs. Artwork from the BMS site, in /public/bms.
const AREAS = [
  { img: "pos", title: "Point of sale", text: "Counter, tables, kitchen and online orders in one till." },
  { img: "inventory", title: "Inventory", text: "One stock count for every shop, warehouse and website." },
  { img: "orders", title: "Orders", text: "Every order from every channel, packed, shipped and tracked." },
  { img: "crm", title: "CRM & marketing", text: "Leads, deals, campaigns and customer history together." },
  { img: "finance", title: "Finance", text: "Books that post themselves from every sale and purchase." },
  { img: "people", title: "Team", text: "Personal logins, roles, attendance and leave." },
  { img: "content", title: "Website & content", text: "Pages, posts and forms that feed your sales pipeline." },
  { img: "analytics", title: "Analytics", text: "The whole business on one screen, from today's numbers." },
];

// What happens after one sale, in the order a business owner would notice it.
const FLOW = [
  "Sold at the counter, on your website or in an app",
  "Stock goes down everywhere at once",
  "The order shows up, ready to pack or prepare",
  "The sale is posted to your books",
  "The customer's history and reports update",
];

// Websites we build on BMS. Everything on them is edited in the same admin
// as stock, orders and customers: no separate CMS or store platform.
const SITES = [
  {
    icon: ShoppingBag,
    title: "Online store",
    text: "Products, prices and stock straight from your inventory, with cart, checkout and order tracking.",
    manages: ["Products", "Orders", "Stock"],
  },
  {
    icon: CarFront,
    title: "Car rental",
    text: "List your own cars with photos and daily rates, take booking requests, and mark each car booked or available.",
    manages: ["Your fleet", "Bookings", "Customers"],
  },
  {
    icon: Briefcase,
    title: "Service business",
    text: "Services, projects and a blog, with enquiry forms that arrive as leads for your team to follow up.",
    manages: ["Pages", "Forms", "Leads"],
  },
  {
    icon: UtensilsCrossed,
    title: "Restaurant ordering",
    text: "Your menu online, with pickup and delivery orders going straight to the till and kitchen screen.",
    manages: ["Menu", "Kitchen", "Orders"],
  },
  {
    icon: Building2,
    title: "Property & listings",
    text: "Properties, equipment or anything you list, each with its own details, photos and enquiry form.",
    manages: ["Listings", "Enquiries"],
  },
  {
    icon: CalendarCheck,
    title: "Clinics, salons & bookings",
    text: "Services, staff and booking requests that land in one place, linked to each customer's history.",
    manages: ["Services", "Requests", "Customers"],
  },
];

const DIRECTIONS = ["More automation", "Deeper connections", "Smarter insight"];

export default function BmsSection() {
  if (!bms) return null;

  return (
    <section id="bms" aria-labelledby="bms-heading" className="px-2 sm:px-4">
      <div className="relative isolate mx-auto max-w-[88rem] overflow-hidden rounded-[1.75rem] bg-ink text-ink-foreground sm:rounded-[2.25rem]">
        {/* Soft green light from the top corner, behind everything. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundImage:
              "radial-gradient(60rem 30rem at 85% -10%, color-mix(in srgb, var(--primary) 22%, transparent), transparent 70%)",
          }}
        />

        <div className="section-y relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* One column: label, heading, intro and actions stacked. */}
          <header className="max-w-3xl">
            <Reveal y={12}>
              <Eyebrow index="03" tone="inverse">
                Neuctra BMS
              </Eyebrow>
            </Reveal>
            <KineticHeading id="bms-heading" className="t-h2 mt-5 text-ink-foreground">
              Your CRM, POS and ERP, <Mark>in one system.</Mark>
            </KineticHeading>
            <Reveal delay={0.15}>
              <p className="t-lead mt-6 max-w-[60ch] text-ink-foreground/85">
                Most businesses run on a till, a CRM, a stock sheet, a website
                builder and accounting software that never agree. Neuctra BMS
                replaces them with one system and one set of records, runs your
                website too, and we set it up around how you work.
              </p>
              <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-7">
                <CtaLink href={bms.href} external icon={ArrowUpRight}>
                  {bms.ctaLabel}
                </CtaLink>
                <Link
                  href="/services/business-management-system"
                  className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink-foreground underline decoration-ink-foreground/25 decoration-1 underline-offset-[6px] transition-colors hover:decoration-primary"
                >
                  How we set it up
                  <ArrowRight size={17} aria-hidden="true" className="text-primary transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </Reveal>
          </header>

          {/* The product, and what one sale does inside it. */}
          <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:items-center lg:gap-14">
            <Reveal className="lg:col-span-7">
              <img
                src="/bms/dashboard.webp"
                alt="Neuctra BMS dashboard showing sales, orders, inventory and finance together"
                width={1200}
                height={654}
                loading="lazy"
                decoding="async"
                className="mx-auto h-auto w-full max-w-3xl"
              />
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="rounded-2xl border border-ink-foreground/10 bg-ink-foreground/[0.04] p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <img src={bms.image} alt="" className="h-10 w-10 rounded-xl" />
                  <h3 className="t-h4 text-ink-foreground">Enter it once, see it everywhere</h3>
                </div>
                <ol className="mt-6 space-y-3.5">
                  {FLOW.map((step, index) => (
                    <li key={step} className="t-small flex items-start gap-3 text-ink-foreground/85">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-ink-foreground/20">
                        <span
                          style={{ animationDelay: `${index * 0.9}s` }}
                          className="nx-task-tick flex h-full w-full items-center justify-center rounded-full bg-primary text-primary-foreground"
                        >
                          <Check size={11} aria-hidden="true" />
                        </span>
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
                <p className="t-small mt-6 border-t border-ink-foreground/10 pt-5 text-ink-foreground/70">
                  Nobody types anything twice.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Every area of the business, on the same records. */}
          <ul className="mt-16 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-20 lg:grid-cols-4">
            {AREAS.map((area, index) => (
              <Reveal as="li" key={area.title} delay={(index % 4) * 0.06} className="flex">
                <div className="group flex w-full flex-col rounded-2xl border border-ink-foreground/10 bg-ink-foreground/[0.04] p-4 transition-colors duration-300 hover:border-primary/50 sm:p-5">
                  <div className="flex h-16 items-center justify-center sm:h-24">
                    <img
                      src={`/bms/${area.img}.webp`}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-full w-auto object-contain transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="t-h4 mt-4 text-ink-foreground sm:mt-5">{area.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-snug text-ink-foreground/70 sm:text-sm">{area.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <p className="t-small mt-6 text-ink-foreground/70">
            Use only the areas you need, and switch on more as you grow.{" "}
            <a
              href={bms.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-ink-foreground underline decoration-ink-foreground/25 underline-offset-4 hover:decoration-primary"
            >
              See everything on {bms.href.replace(/^https:\/\//, "")}
            </a>
          </p>

          {/* Websites on BMS: managed from the same admin as the rest of the business. */}
          <div className="mt-20 lg:mt-28">
            <Reveal className="max-w-3xl">
              <h3 className="t-h3 text-ink-foreground">
                Your website runs on BMS too.
              </h3>
              <p className="t-body mt-4 max-w-[60ch] text-ink-foreground/75">
                  We build the site; you run it from BMS. Edit pages, add
                  listings, and take orders and bookings without a separate
                  CMS, store platform or plugin, and every enquiry lands
                  next to your customers and stock.
              </p>
            </Reveal>

            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SITES.map(({ icon: Icon, title, text, manages }, index) => (
                <Reveal as="li" key={title} delay={(index % 3) * 0.06} className="flex">
                  <div className="flex w-full flex-col rounded-2xl border border-ink-foreground/10 bg-ink-foreground/[0.04] p-6 transition-colors duration-300 hover:border-primary/50">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <h4 className="t-h4 mt-5 text-ink-foreground">{title}</h4>
                    <p className="t-small mt-2 text-ink-foreground/70">{text}</p>
                    <p className="mt-auto flex flex-wrap items-center gap-1.5 pt-5 text-[11px]">
                      <span className="mr-1 text-ink-foreground/55">Managed in BMS:</span>
                      {manages.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-ink-foreground/15 px-2.5 py-1 font-medium text-ink-foreground/85"
                        >
                          {item}
                        </span>
                      ))}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ul>

            <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-dashed border-ink-foreground/15 p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="t-small flex items-start gap-3 text-ink-foreground/75">
                <Shapes size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" />
                <span>
                  <span className="font-semibold text-ink-foreground">Something else?</span>{" "}
                  Collections let you list anything, from rooms and courses to
                  trucks and team members, with your own fields.
                </span>
              </p>
              <div className="flex shrink-0 flex-wrap gap-x-6 gap-y-1">
                <Link
                  href="/services/cms-business-website"
                  className="t-small inline-flex min-h-11 items-center gap-1.5 font-semibold text-ink-foreground underline decoration-ink-foreground/25 underline-offset-4 hover:decoration-primary"
                >
                  Websites with CMS
                </Link>
                <Link
                  href="/services/ecommerce-development"
                  className="t-small inline-flex min-h-11 items-center gap-1.5 font-semibold text-ink-foreground underline decoration-ink-foreground/25 underline-offset-4 hover:decoration-primary"
                >
                  Online stores
                </Link>
              </div>
            </div>
          </div>

          {/* Direction, not a feature list, so it stays true as BMS grows. */}
          {bms.vision && (
            <Reveal className="mt-16 lg:mt-20">
              <div className="grid gap-8 rounded-2xl border border-primary/30 bg-primary/[0.07] p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <p className="t-label text-primary">Where it&apos;s heading</p>
                  <p className="t-lead mt-3 max-w-[60ch] text-ink-foreground">{bms.vision}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {DIRECTIONS.map((direction) => (
                      <li
                        key={direction}
                        className="rounded-full border border-ink-foreground/15 px-3.5 py-1.5 text-xs font-medium text-ink-foreground/85"
                      >
                        {direction}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="lg:col-span-4 lg:justify-self-end">
                  <CtaLink href="#contact" icon={ArrowRight}>
                    Set up BMS for my business
                  </CtaLink>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
