import { ArrowRight, ArrowUpRight } from "lucide-react";
import ProductDemo from "@/app/components/LandingPage/ProductDemo";
import CtaLink from "@/app/components/Home/CtaLink";
import { Reveal } from "@/app/components/Home/Motion";
import { Card, CardBody } from "@neuctra/ui";
import { Mark, Section, SectionHeader } from "@/app/components/Home/Surface";
import products from "@/app/data/products";

/** Six products as an even grid of cards, with the page showing in the gaps. */
export default function ProductBento() {
  return (
    <Section panel id="products" labelledBy="products-heading">
      <SectionHeader
        id="products-heading"
        index="04"
        label="Built on our own stack"
        title={
          <>
            Products for <Mark>developers and teams</Mark>
          </>
        }
        intro="We use these in our own client builds: sign-in on Neuctra Authix, interfaces on Neuctra UI, emails on Neuctra Mailer. Each has its own site, docs and sign-up, so you can use any of them without hiring us."
        action={
          <CtaLink href="/products" variant="quiet" icon={ArrowRight}>
            Compare all products
          </CtaLink>
        }
      />

      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
        {products.map((product, index) => (
          <Reveal as="li" key={product.name} delay={(index % 3) * 0.08} className="flex">
            <ProductCard product={product} />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

function ProductCard({ product }) {
  return (
    <Card padding="none" className="flex w-full">
    <CardBody className="flex w-full flex-col p-3">
      <div aria-hidden="true" inert className="flex h-48 items-center justify-center rounded-lg border border-border bg-background">
        <ProductDemo name={product.name} />
      </div>

      <div className="flex flex-1 flex-col px-3 pb-2 pt-6">
        <div className="flex items-center gap-3">
          <img src={product.image} alt="" loading="lazy" className="h-8 w-8 rounded-lg object-contain" />
          <div className="min-w-0">
            <h3 className="t-h4 text-foreground">{product.name}</h3>
            <p className="text-xs text-muted-foreground">{product.category}</p>
          </div>
        </div>
        <p className="t-small mt-4 text-secondary">{product.description}</p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 pt-4">
          <a
            href={product.actionHref}
            target="_blank"
            rel="noopener noreferrer"
            className="t-small inline-flex min-h-11 items-center gap-1.5 font-semibold text-primary transition-opacity hover:opacity-80"
          >
            {product.ctaLabel}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a
            href={product.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit the ${product.name} website`}
            className="t-small inline-flex min-h-11 items-center text-muted-foreground transition-colors hover:text-foreground"
          >
            {product.href.replace(/^https:\/\//, "")}
          </a>
        </div>
      </div>
    </CardBody>
    </Card>
  );
}
