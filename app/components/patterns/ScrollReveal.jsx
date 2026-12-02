"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Pins a statement while its words light up with scroll.
 *
 * text:      the statement
 * highlight: words to show in the accent colour, including any punctuation
 *            attached to them, e.g. ["useful", "software,"]
 * height:    scroll distance, as a CSS height
 */
export default function ScrollReveal({
  text,
  highlight = [],
  height = "220vh",
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const words = text.split(" ");

  return (
    <section ref={ref} className="relative" style={{ height }}>
      <div className="sticky top-16 flex h-[calc(100vh-4rem)] items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8">
        <p className="relative mx-auto max-w-5xl text-center font-display font-semibold tracking-[-0.035em] text-4xl leading-[1.12] text-balance sm:text-5xl lg:text-6xl">
          {words.map((word, index) => (
            <Word
              key={`${word}-${index}`}
              progress={scrollYProgress}
              range={[index / words.length, Math.min(1, (index + 1.5) / words.length)]}
              highlighted={highlight.includes(word)}
            >
              {word}
            </Word>
          ))}
        </p>
      </div>
    </section>
  );
}

function Word({ progress, range, highlighted, children }) {
  const opacity = useTransform(progress, range, [0.14, 1]);

  return (
    <motion.span
      style={{ opacity }}
      className={highlighted ? "text-primary" : "text-foreground"}
    >
      {children}{" "}
    </motion.span>
  );
}
