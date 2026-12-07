"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Accordion, Card, CardBody } from "@neuctra/ui";
import insights from "@/app/data/insights";
import { Reveal } from "@/app/components/Home/Motion";
import { Mark, Section, SectionHeader } from "@/app/components/Home/Surface";

/** Header first, then answers on the left and in-depth guides on the right. */
export default function FaqSection({ items }) {
  return (
    <Section panel id="faq" labelledBy="faq-heading">
      <SectionHeader
        id="faq-heading"
        index="08"
        label="FAQ"
        title={
          <>
            Questions about hiring a <Mark>software company</Mark>
          </>
        }
        intro={
          <>
            Not covered here? Email{" "}
            <a
              href="mailto:support@neuctra.com"
              className="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-primary"
            >
              support@neuctra.com
            </a>{" "}
            and we will answer in plain words.
          </>
        }
      />

      <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-8">
          {/* Answers sit on the page, split by a hairline: a list to scan, not a stack of boxes. */}
          <Accordion
            items={items.map(({ title, content }) => ({ title, content }))}
            allowMultiple={false}
            defaultOpen={[0]}
            className="flex flex-col !space-y-0 border-t border-border"
            itemClassName="!rounded-none !border-0 !border-b !border-border !bg-transparent !shadow-none"
            headerClassName="!bg-transparent !px-0 !py-5"
            titleClassName="!text-base !font-semibold !text-foreground sm:!text-lg"
            contentClassName="max-w-[65ch] !border-t-0 !bg-transparent !px-0 !pb-6 !pt-0 !text-base !text-secondary"
          />
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-4 lg:self-start">
          <Card padding="lg">
          <CardBody>
          <p className="t-label text-muted-foreground">Guides worth reading first</p>
          <ul className="mt-3">
            {insights.map((guide) => (
              <li key={guide.slug}>
                <Link
                  href={`/insights/${guide.slug}`}
                  className="t-small group flex min-h-12 items-center justify-between gap-4 py-2 text-foreground transition-colors hover:text-primary"
                >
                  <span>{guide.title}</span>
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="shrink-0 text-primary transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>
              </li>
            ))}
          </ul>
          </CardBody>
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}
