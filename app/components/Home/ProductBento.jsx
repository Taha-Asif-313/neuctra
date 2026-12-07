import { ArrowRight, ArrowUpRight } from "lucide-react";
import CtaLink from "@/app/components/Home/CtaLink";
import { Reveal } from "@/app/components/Home/Motion";
import { Card, CardBody } from "@neuctra/ui";
import { Mark, Section, SectionHeader } from "@/app/components/Home/Surface";
import allProducts from "@/app/data/products";

// Products with their own home section (Neuctra BMS) are not repeated here.
const products = allProducts.filter((product) => !product.homeSection);

// A soft glow of the primary colour fading to transparent behind each artwork.
const GLOW = {
  backgroundImage:
    "radial-gradient(ellipse at center, color-mix(in srgb, var(--primary) 26%, transparent), transparent 65%)",
};

/**
 * One wide row per product. On large screens text and artwork swap sides
 * from row to row, and the artwork runs past its frame and is cut off.
 */
export default function ProductBento() {
  return (
    <Section panel id="products" labelledBy="products-heading">
      <SectionHeader
        id="products-heading"
        index="05"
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

      <ul className="mt-12 flex flex-col gap-6 lg:mt-16">
        {products.map((product, index) => (
          <Reveal as="li" key={product.name}>
            <ProductRow product={product} index={index} />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

function ProductRow({ product, index }) {
  const flipped = index % 2 === 1;

  return (
    <Card padding="none" className="group overflow-hidden">
      <CardBody>
        <article className="grid lg:min-h-[26rem] lg:grid-cols-2">
          <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-14">
            <p className="font-mono text-xs text-muted-foreground">
              <span className="text-primary">
                {String(index + 1).padStart(2, "0")}
              </span>
              {" / "}
              {String(products.length).padStart(2, "0")}
            </p>

            <div className="mt-5 flex items-center gap-4">
              <img
                src={product.image}
                alt=""
                loading="lazy"
                className="h-12 w-12 shrink-0 rounded-xl border border-border object-contain"
              />
              <div className="min-w-0">
                <h3 className="t-h3 text-foreground">{product.name}</h3>
                <p className="t-small text-muted-foreground">
                  {product.category}
                </p>
              </div>
            </div>

            <p className="t-body mt-6 max-w-[48ch] text-secondary">
              {product.description}
            </p>
            <p className="t-small mt-4 max-w-[48ch] border-l-2 border-primary pl-4 font-medium text-foreground">
              {product.focus}
            </p>
            {product.vision && (
              <p className="t-small mt-4 max-w-[48ch] text-secondary">
                <span className="font-semibold text-primary">
                  Where it&apos;s heading:{" "}
                </span>
                {product.vision}
              </p>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-2">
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

          {/* The whole artwork, centred over a primary glow, never cropped. */}
          <div
            className={`relative h-64 overflow-hidden border-t border-border sm:h-80 lg:h-auto lg:border-t-0 ${
              flipped ? "lg:order-first " : ""
            }`}
          >
            <img
              src={product.cover}
              alt={`${product.name} illustration`}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-contain p-6 transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:p-10 lg:p-12"
            />
          </div>
        </article>
      </CardBody>
    </Card>
  );
}
