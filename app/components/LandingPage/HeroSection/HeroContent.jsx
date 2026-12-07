"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import RotatingText from "@/app/components/reactbits/RotatingText";
import CtaLink from "@/app/components/Home/CtaLink";
import { Mark } from "@/app/components/Home/Surface";
import { useLoopingStages } from "@/app/components/patterns/useLoopingStages";
import { CircuitHubCompact } from "./CircuitHub";
import { productCountWord } from "@/app/data/products";

// Each phrase lights the wire to the thing that does it.
const PHRASES = [
  { text: "your sign-in.", node: "authix" },
  { text: "your welcome emails.", node: "mailer" },
  { text: "your counter and your CRM.", node: "bms" },
  { text: "your online store.", node: "services" },
  { text: "your whole business.", node: "bms" },
  { text: "your team's spending.", node: "finance" },
  { text: "your design system.", node: "ui" },
  { text: "your daily planning.", node: "notlix" },
];
const TEXTS = PHRASES.map((phrase) => phrase.text);
const PROMISES = ["Scope and cost in writing first", "One in-house team", "Pakistan and worldwide"];

// The H1 and intro render visible in the static HTML; only the extras animate in.
const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { type: "spring", stiffness: 380, damping: 30, delay },
});

export default function HeroContent() {
  const sectionRef = useRef(null);
  const rotatorRef = useRef(null);
  const inView = useInView(sectionRef, { amount: 0.2 });
  const [hovered, setHovered] = useState(null);
  const { stage, select } = useLoopingStages({
    count: PHRASES.length,
    durationMs: 3200,
    inView: inView && !hovered,
  });

  useEffect(() => {
    rotatorRef.current?.jumpTo(stage);
  }, [stage]);

  const activate = (id) => {
    setHovered(id);
    const index = PHRASES.findIndex((phrase) => phrase.node === id);
    if (index >= 0) select(index);
  };

  const activeId = hovered ?? PHRASES[stage].node;

  return (
    <section
      ref={sectionRef}
      className="relative z-10 mx-auto max-w-7xl px-4 pb-12 pt-14 sm:px-6 lg:px-8 lg:pb-16 lg:pt-20"
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <motion.a
          {...rise()}
          href="#problems"
          className="group inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-border bg-card py-1 pl-1.5 pr-3.5 text-[0.8125rem] font-medium text-secondary transition-colors hover:border-primary/40"
        >
          <span className="rounded-full bg-primary/15 px-2 py-0.5 font-semibold text-primary">
            Studio + products
          </span>
          Built in-house
          <ArrowDown size={13} aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-y-0.5" />
        </motion.a>

        <h1 className="t-display mt-7 max-w-[21ch] text-foreground">
          Custom software that fits how your business works.
        </h1>

        <p className="mt-6 font-semibold text-md max-w-[58ch] text-foreground">
          We set up Neuctra BMS as your CRM, POS and ERP in one system, and
          build business websites and SaaS MVPs for teams in Pakistan and
          worldwide, on top of {productCountWord} products we design
          and run ourselves.
        </p>

        <motion.div
          {...rise(0.1)}
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:gap-7"
        >
          <CtaLink href="#contact" icon={ArrowUpRight}>
            Start a project
          </CtaLink>
          <CtaLink href="#products" variant="quiet" icon={ArrowDown}>
            Explore the products
          </CtaLink>
        </motion.div>

        <motion.ul
          {...rise(0.16)}
          className="t-small mt-8 flex flex-col items-center gap-2 text-secondary sm:flex-row sm:gap-6"
        >
          {PROMISES.map((item) => (
            <li key={item} className="inline-flex items-center gap-2 whitespace-nowrap">
              <Check size={15} aria-hidden="true" className="text-primary" />
              {item}
            </li>
          ))}
        </motion.ul>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        onPointerLeave={() => setHovered(null)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setHovered(null);
        }}
        className="mt-14 lg:mt-16"
      >
        <div className="flex justify-center">
        <p className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-border bg-card px-4 py-2 text-[0.9375rem] font-medium text-secondary">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-primary" />
          <span>One team behind</span>
          <span className="relative inline-grid text-left text-foreground">
            {/* Every phrase reserves its width, so the widest always fits. */}
            {TEXTS.map((text) => (
              <span key={text} aria-hidden="true" className="invisible col-start-1 row-start-1 whitespace-nowrap">
                {text}
              </span>
            ))}
            <RotatingText
              ref={rotatorRef}
              texts={TEXTS}
              auto={false}
              staggerDuration={0.012}
              mainClassName="col-start-1 row-start-1 flex-nowrap! whitespace-nowrap"
              splitLevelClassName="overflow-hidden pb-[0.1em]"
            />
          </span>
        </p>
        </div>
        <nav aria-label="Neuctra products and services">
          <div className="mt-6">
            <CircuitHubCompact activeId={activeId} onActivate={activate} />
          </div>
        </nav>
      </motion.div>
    </section>
  );
}
