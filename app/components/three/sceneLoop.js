import { watchTheme } from "./themeColors";

/**
 * Runs a three.js frame function only while it is useful: on screen, tab
 * visible, and motion allowed (or an intro still playing). Everything else
 * renders a single frame on demand.
 *
 * frame(now) draws once and returns true while it still needs frames even
 * when motion is held still (e.g. an intro).
 */
export function createSceneLoop({ element, frame, isStill, onResize, onTheme, renderer }) {
  let raf = 0;
  let pending = false;
  let visible = true;

  let lost = false;
  const canvas = renderer?.domElement;
  const onLost = (event) => {
    event.preventDefault();
    lost = true;
    cancelAnimationFrame(raf);
    raf = 0;
  };
  canvas?.addEventListener("webglcontextlost", onLost);

  function tick(now) {
    raf = 0;
    // A context can be lost before its event fires; never draw into one.
    if (lost || renderer?.getContext().isContextLost()) return;
    const needsMore = frame(now);
    if (visible && !document.hidden && (!isStill() || needsMore)) {
      raf = requestAnimationFrame(tick);
    }
  }

  function request() {
    if (raf || pending) return;
    pending = true;
    requestAnimationFrame((now) => {
      pending = false;
      if (!raf) tick(now);
    });
  }

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) request();
  });
  io.observe(element);

  const ro = new ResizeObserver(() => {
    onResize();
    request();
  });
  ro.observe(element);

  const onVisibility = () => !document.hidden && request();
  document.addEventListener("visibilitychange", onVisibility);

  const stopTheme = watchTheme(() => {
    onTheme?.();
    request();
  });

  onResize();
  request();

  return {
    request,
    stop() {
      cancelAnimationFrame(raf);
      canvas?.removeEventListener("webglcontextlost", onLost);
      io.disconnect();
      ro.disconnect();
      stopTheme();
      document.removeEventListener("visibilitychange", onVisibility);
    },
  };
}
