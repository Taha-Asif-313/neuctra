import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import CtaLink from "@/app/components/Home/CtaLink";
import { Reveal } from "@/app/components/Home/Motion";
import { Card, CardBody } from "@neuctra/ui";
import { Mark, Section, SectionHeader } from "@/app/components/Home/Surface";
import products, { productCountWord } from "@/app/data/products";

const STUDIO = [
  "Business websites with an admin panel",
  "CRM, POS and ERP in one, with Neuctra BMS",
  "Hosted online stores and internal tools",
  "SaaS MVPs, web apps and automation",
];

// Short labels so every product row is one line of name, one of label.
const SHORT = {
  BMS: "CRM, POS & ERP in one",
  Authix: "Sign-in & user data",
  UI: "UI components",
  Notlix: "Planning & notes",
  Tools: "Online utilities",
  Mailer: "Email delivery",
  Finance: "Team spending",
};

/** Right after the hero: sends each visitor down the path that fits them. */
export default function WaysToWork() {
  return (
    <Section labelledBy="ways-heading">
      <SectionHeader
        id="ways-heading"
        index="01"
        label="Two ways to work with us"
        title={
          <>
            Hire the studio, or <Mark>use what we already built.</Mark>
          </>
        }
        intro="Some teams need software made around how they work. Others need a ready product for sign-in, email or UI. Both come from the same team."
      />

      <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-2">
        <Reveal className="flex">
          <Card padding="lg" className="flex w-full flex-col">
            <CardBody className="flex flex-1 flex-col !px-5 !py-6 sm:!px-8 sm:!py-8">
          <p className="t-label text-primary">For businesses and founders</p>
          <h3 className="t-h3 mt-4 text-foreground">Hire the studio to build it</h3>
          <p className="t-body mt-3 max-w-[46ch] text-secondary">
            Custom software scoped around your workflow, built and launched by
            the same team that makes our products.
          </p>

          <ul className="mt-7 space-y-3.5">
            {STUDIO.map((item) => (
              <li key={item} className="t-body flex items-center gap-3 text-foreground">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Check size={14} aria-hidden="true" className="text-primary" />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-9">
            <CtaLink href="#contact" icon={ArrowUpRight}>
              Start a project
            </CtaLink>
          </div>
            </CardBody>
          </Card>
        </Reveal>

        <Reveal delay={0.1} className="flex">
          <Card padding="lg" className="flex w-full flex-col">
            <CardBody className="flex flex-1 flex-col !px-5 !py-6 sm:!px-8 sm:!py-8">
          <p className="t-label text-primary">For developers and teams</p>
          <h3 className="t-h3 mt-4 text-foreground">Use our products today</h3>
          <p className="t-body mt-3 max-w-[46ch] text-secondary">
            <span className="capitalize">{productCountWord}</span> products with their own sites, docs and sign-up. No contract,
            no sales call, and no need to hire us.
          </p>

          <ul className="mt-7 grid gap-x-6 gap-y-1 min-[420px]:grid-cols-2">
            {products.map((product) => {
              const short = product.name.replace(/^Neuctra /, "");
              return (
                <li key={product.name}>
                  <a
                    href={product.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-14 items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-muted"
                  >
                    <img src={product.image} alt="" className="h-8 w-8 shrink-0 rounded-lg object-contain" />
                    <span className="min-w-0">
                      <span className="t-h4 block text-foreground">{product.name}</span>
                      <span className="block whitespace-nowrap text-xs text-muted-foreground">
                        {SHORT[short]}
                      </span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-auto pt-8">
            <CtaLink href="#products" variant="quiet" icon={ArrowDown}>
              See what each one does
            </CtaLink>
          </div>
            </CardBody>
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}
