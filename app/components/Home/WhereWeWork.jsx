import { ArrowRight, FileText, Globe2, MapPin } from "lucide-react";
import { Card, CardBody } from "@neuctra/ui";
import CtaLink from "@/app/components/Home/CtaLink";
import { Art, Eyebrow, Mark, Section } from "@/app/components/Home/Surface";
import products from "@/app/data/products";
import homeArt from "@/app/data/homeArt";
import Globe3D from "@/app/components/three/Globe3D";
import CountUp from "@/app/components/Home/CountUp";
import { KineticHeading } from "@/app/components/Home/Motion";
import { Reveal } from "@/app/components/Home/Motion";

const FACTS = [
  {
    icon: MapPin,
    title: "Based in Pakistan",
    text: "Meet in person or remotely, whichever suits the project.",
  },
  {
    icon: Globe2,
    title: "Remote by default",
    text: "Calls, reviews and handover work across time zones.",
  },
  {
    icon: FileText,
    title: "Agreed in writing",
    text: "Scope, timeline and cost before work starts, wherever you are.",
  },
];

// Facts about how Neuctra works, not performance claims.
const STATS = [
  { value: String(products.length), label: "Products we build and run ourselves" },
  { value: "3", label: "Steps from first call to launch" },
  { value: "1", label: "Written scope before any build work" },
  { value: "0", label: "Monthly platform fees on stores we host" },
];

export default function WhereWeWork() {
  return (
    <Section labelledBy="where-heading">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-6">
          <Eyebrow index="09">Where we work</Eyebrow>
          <KineticHeading id="where-heading" className="t-h2 mt-5 text-foreground">
            A software company in Pakistan, <Mark>working with clients worldwide</Mark>
          </KineticHeading>
          <ul className="mt-8 space-y-5">
            {FACTS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <Icon size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" />
                <span>
                  <span className="t-h4 block text-foreground">{title}</span>
                  <span className="t-small mt-0.5 block text-secondary">{text}</span>
                </span>
              </li>
            ))}
          </ul>
          <CtaLink
            href="/services/custom-software-pakistan"
            variant="quiet"
            icon={ArrowRight}
            className="mt-6"
          >
            Custom software development in Pakistan
          </CtaLink>
        </div>

        <div className="relative isolate lg:col-span-6">
          <Art
            src={homeArt.globe}
            className="mx-auto aspect-square w-full max-w-md object-contain"
            fallback={<Globe3D />}
          />
        </div>
      </div>

      <ul className="mt-16 grid grid-cols-2 gap-4 sm:gap-6 lg:mt-20 lg:grid-cols-4">
        {STATS.map((stat, index) => (
          <Reveal as="li" key={stat.label} delay={index * 0.08} className="flex">
            <Card padding="lg" className="flex w-full">
              <CardBody className="flex w-full flex-col !px-5 !py-6 sm:!px-6">
                <p className="t-h2 text-foreground">
                  <CountUp value={Number(stat.value)} />
                </p>
                <p className="t-small mt-2 text-secondary">{stat.label}</p>
              </CardBody>
            </Card>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
