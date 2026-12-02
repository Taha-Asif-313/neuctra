"use client";

import { useRef } from "react";
import { motion, useTransform } from "framer-motion";
import { Check, Mail, Phone, Rocket } from "lucide-react";
import ProjectForm from "@/app/components/Home/ProjectForm";
import { useScrub } from "@/app/components/patterns/useScrub";
import { Card, CardBody } from "@neuctra/ui";
import { Eyebrow, Mark } from "@/app/components/Home/Surface";
import { KineticHeading } from "@/app/components/Home/Motion";

// A project's path, ending on the visitor's own product.
const STAGES = ["Brief", "Design", "Build", "Launch"];
const OFFSET = ["start 100%", "end 88%"];

const NEXT = [
  {
    title: "You send the brief",
    text: "A few lines on the problem is enough. No spec needed.",
  },
  {
    title: "We talk it through",
    text: "We ask about your workflow, users and limits, and suggest the simplest path.",
  },
  {
    title: "You get a written scope",
    text: "Deliverables, timeline and cost in writing before any work starts.",
  },
];

export default function ClosingSection() {
  return (
    <section id="contact" aria-labelledby="closing-heading" className="px-2 pb-10 pt-20 sm:px-4 lg:pt-28">
      <div className="relative isolate mx-auto max-w-[88rem] overflow-hidden rounded-[1.75rem] border border-edge bg-panel sm:rounded-[2.25rem]">
      <div className="section-y mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow index="09">Your turn</Eyebrow>
            <KineticHeading id="closing-heading" className="t-h2 mt-5 text-foreground">
              Tell us what you are <Mark>trying to fix.</Mark>
            </KineticHeading>

            <ol className="mt-10 space-y-6">
              {NEXT.map((step, index) => (
                <li key={step.title} className="grid grid-cols-[2.25rem_minmax(0,1fr)] items-start gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border font-mono text-xs font-semibold text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="t-h4 block pt-1 text-foreground">{step.title}</span>
                    <span className="t-small mt-1 block text-secondary">
                      {step.text}
                    </span>
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-10 flex flex-col gap-1 text-sm">
              <a
                href="mailto:support@neuctra.com"
                className="inline-flex min-h-11 items-center gap-2.5 text-secondary transition-colors hover:text-foreground"
              >
                <Mail size={16} aria-hidden="true" className="text-primary" />
                support@neuctra.com
              </a>
              <a
                href="tel:+923084615794"
                className="inline-flex min-h-11 items-center gap-2.5 text-secondary transition-colors hover:text-foreground"
              >
                <Phone size={16} aria-hidden="true" className="text-primary" />
                +92 308 4615794
              </a>
            </div>
          </div>

          <Card padding="lg" className="lg:col-span-7 lg:self-start">
            <CardBody className="!px-5 !py-6 sm:!px-8 sm:!py-8">
              <ProjectForm />
            </CardBody>
          </Card>
        </div>

        <FinishLine />
      </div>
      </div>
    </section>
  );
}

/** The four project stages, filled in by scroll, with the last stop left to the visitor. */
function FinishLine() {
  const ref = useRef(null);
  const { progress } = useScrub(ref, OFFSET);
  const fill = useTransform(progress, [0, 0.85], [0, 1]);
  const columns = STAGES.length + 1;
  const inset = `${50 / columns}%`;

  return (
    <div ref={ref} aria-hidden="true" className="mt-20 sm:mt-24">
      <ol className="relative grid grid-cols-5">
        <span
          className="absolute top-[0.9375rem] h-px bg-border"
          style={{ left: inset, right: inset }}
        />
        <motion.span
          className="absolute top-[0.9375rem] h-0.5 bg-primary"
          style={{ left: inset, right: inset, scaleX: fill, originX: 0 }}
        />
        {STAGES.map((stage, index) => (
          <Stop key={stage} label={stage} point={index / columns} progress={fill} />
        ))}
        <li className="relative flex flex-col items-center gap-2 text-center">
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-primary">
            <span className="nx-pulse absolute inset-0 rounded-full border border-primary" />
            <Rocket size={15} className="text-primary-foreground" />
          </span>
          <span className="text-[11px] font-semibold text-foreground sm:text-sm">
            Your product
          </span>
        </li>
      </ol>
    </div>
  );
}

function Stop({ label, point, progress }) {
  const opacity = useTransform(progress, [point, Math.min(1, point + 0.05)], [0, 1]);

  return (
    <li className="relative flex flex-col items-center gap-2 text-center">
      <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card">
        <motion.span
          style={{ opacity }}
          className="absolute inset-0 flex items-center justify-center rounded-full border border-primary bg-card text-primary"
        >
          <Check size={14} />
        </motion.span>
      </span>
      <span className="text-[11px] text-secondary sm:text-sm">{label}</span>
    </li>
  );
}
