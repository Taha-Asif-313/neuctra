"use client";

import { useEffect, useState } from "react";

/**
 * True while `ref` is on or near the screen. Scenes use it to hold a WebGL
 * context only when they can be seen, so the page never exceeds the
 * browser's context limit (the oldest context is dropped when it does).
 */
export function useNear(ref, margin = "300px 0px") {
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), {
      rootMargin: margin,
    });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin]);
  return near;
}

/**
 * Creates a fresh <canvas> for one WebGL renderer and returns a function
 * that removes it. A canvas whose context was released can never draw
 * again, so each mount (including React's dev-mode double mount) needs its
 * own element.
 */
export function mountCanvas(parent, className = "absolute inset-0 h-full w-full") {
  const canvas = document.createElement("canvas");
  canvas.className = className;
  canvas.setAttribute("aria-hidden", "true");
  parent.prepend(canvas);
  return canvas;
}
