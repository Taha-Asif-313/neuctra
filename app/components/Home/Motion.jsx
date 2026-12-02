"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

/**
 * Rises into place the first time it scrolls into view. Opacity and
 * position only: no blur or filters, so text is sharp the whole way.
 */
export function Reveal({ as = "div", delay = 0, y = 28, className = "", children, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: EASE, delay }}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** A horizontal line that draws itself as the section scrolls past. */
export function DrawLine({ className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "start 35%"] });
  const scaleX = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), {
    stiffness: 120,
    damping: 30,
  });

  return (
    <span ref={ref} aria-hidden="true" className={className}>
      <span className="absolute inset-0 rounded-full bg-border" />
      <motion.span
        style={{ scaleX, originX: 0 }}
        className="absolute inset-0 rounded-full bg-primary"
      />
    </span>
  );
}

/* ── Kinetic heading ──────────────────────────────────────────────────
   Each word rises out of its own mask, one after another. Words stay
   real text in the HTML, wrap normally, and are never blurred. */
const wordVariants = {
  hidden: { y: "110%" },
  shown: { y: "0%", transition: { duration: 0.8, ease: EASE } },
};

function splitWords(node, keyPrefix = "w") {
  if (typeof node === "string") {
    return node.split(/(\s+)/).map((part, i) =>
      /^\s+$/.test(part) || part === "" ? (
        part
      ) : (
        <span key={`${keyPrefix}-${i}`} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top">
          <motion.span variants={wordVariants} className="inline-block">
            {part}
          </motion.span>
        </span>
      ),
    );
  }
  if (Array.isArray(node)) return node.flatMap((child, i) => splitWords(child, `${keyPrefix}-${i}`));
  if (node && typeof node === "object" && node.props) {
    const { children, ...props } = node.props;
    const Tag = node.type;
    return <Tag key={keyPrefix} {...props}>{splitWords(children, `${keyPrefix}-c`)}</Tag>;
  }
  return node;
}

export function KineticHeading({ as = "h2", id, className = "", children }) {
  const Tag = motion[as];
  return (
    <Tag
      id={id}
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.4 }}
      transition={{ staggerChildren: 0.045 }}
    >
      {splitWords(children)}
    </Tag>
  );
}
