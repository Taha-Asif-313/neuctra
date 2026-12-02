import { Color, SRGBColorSpace } from "three";

/**
 * Reads the site's theme tokens so the 3D scenes use exactly the same
 * colours as the page. Translucent tokens are flattened onto the background,
 * because WebGL materials here are opaque and must stay crisp.
 */
let probe;

function toRgba(css) {
  if (!probe) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    probe = canvas.getContext("2d", { willReadFrequently: true });
  }
  probe.clearRect(0, 0, 1, 1);
  probe.fillStyle = "#000";
  probe.fillStyle = css;
  probe.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = probe.getImageData(0, 0, 1, 1).data;
  return { r: r / 255, g: g / 255, b: b / 255, a: a / 255 };
}

function token(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

/** `amount` of `top` over `base`, as a three.js Color. */
function mix(top, base, amount) {
  // Token values are sRGB; tell three.js so they render exactly as on the page.
  return new Color().setRGB(
    base.r + (top.r - base.r) * amount,
    base.g + (top.g - base.g) * amount,
    base.b + (top.b - base.b) * amount,
    SRGBColorSpace,
  );
}

export function readThemeColors() {
  const background = toRgba(token("--background") || "#fff");
  const foreground = toRgba(token("--foreground") || "#101410");
  const primary = toRgba(token("--primary") || "#00c214");
  const ink = toRgba(token("--ink") || "#0f1411");
  const card = toRgba(token("--card") || "#fff");
  const dark = document.documentElement.classList.contains("dark");

  return {
    dark,
    background: mix(background, background, 1),
    primary: mix(primary, primary, 1),
    ink: mix(ink, ink, 1),
    card: mix(card, card, 1),
    trace: mix(foreground, background, dark ? 0.2 : 0.17),
    dots: mix(foreground, background, dark ? 0.16 : 0.13),
    pins: mix(foreground, background, dark ? 0.55 : 0.5),
    primarySoft: mix(primary, background, 0.35),
    sphere: mix(foreground, background, dark ? 0.06 : 0.035),
    // Sphere bodies: a pale pearl in light mode, near-black in dark mode.
    pearl: dark ? mix(primary, background, 0.06) : mix(primary, background, 0.05),
    rim: mix(primary, background, dark ? 1 : 0.85),
  };
}

/** Calls `onChange` whenever the light/dark class on <html> changes. */
export function watchTheme(onChange) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}
