"use client";

import { useScroll, useTransform } from "framer-motion";
import { useMotionPreference } from "./MotionPreference";

/**
 * Scroll progress (0 to 1) of `ref` through the viewport for the given offset.
 * Passing it through useTransform keeps Framer from handing opacity to a
 * native scroll timeline that ignores the offset.
 */
export function useScrub(ref, offset = ["start end", "end start"]) {
  const { reduced } = useMotionPreference();
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const progress = useTransform(scrollYProgress, (value) => value);

  return { progress, reduced };
}
