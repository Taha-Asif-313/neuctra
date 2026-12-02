import { KineticHeading, Reveal } from "@/app/components/Home/Motion";

/**
 * Shared surfaces for the landing page. Sections are separated by surface
 * (white page vs. a rounded mint panel) and space, never by divider lines.
 */

/** Small pill label above a heading, optionally numbered. */
export function Eyebrow({ index, children, tone = "default", className = "" }) {
  const tones = {
    default: "border-border bg-card text-secondary",
    inverse: "border-ink-foreground/15 bg-ink-foreground/5 text-ink-foreground/85",
  };
  return (
    <p
      className={`t-label inline-flex items-center gap-2.5 rounded-full border px-3 py-1.5 ${tones[tone]} ${className}`}
    >
      {index ? (
        <span className="font-mono text-primary">{index}</span>
      ) : (
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-primary" />
      )}
      {children}
    </p>
  );
}

/** The green words in a headline. */
export function Mark({ children }) {
  return <span className="text-primary">{children}</span>;
}

/**
 * A page section. `panel` sets it on an inset, rounded mint surface;
 * otherwise it sits on the white page.
 */
export function Section({ id, labelledBy, panel = false, className = "", children }) {
  if (!panel) {
    return (
      <section
        id={id}
        aria-labelledby={labelledBy}
        className={`section-y relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}
      >
        {children}
      </section>
    );
  }
  return (
    <section id={id} aria-labelledby={labelledBy} className={`px-2 sm:px-4 ${className}`}>
      <div className="relative isolate mx-auto max-w-[88rem] overflow-hidden rounded-[1.75rem] border border-edge bg-panel sm:rounded-[2.25rem]">
        <div className="section-y relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
      </div>
    </section>
  );
}

/**
 * The one heading pattern for every section, in this order:
 * numbered label → H2 → intro (beside the H2 from lg up) → optional action.
 */
export function SectionHeader({ id, index, label, title, intro, action, tone = "default" }) {
  const muted = tone === "inverse" ? "text-ink-foreground/85" : "text-secondary";
  return (
    <header className="grid gap-x-12 gap-y-6 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-7">
        <Reveal y={12}>
          <Eyebrow index={index} tone={tone}>
            {label}
          </Eyebrow>
        </Reveal>
        <KineticHeading id={id} className="t-h2 mt-5">
          {title}
        </KineticHeading>
      </div>
      {(intro || action) && (
        <Reveal delay={0.15} className="lg:col-span-5 lg:pb-1">
          {intro && <p className={`t-lead max-w-[52ch] ${muted}`}>{intro}</p>}
          {action && <div className="mt-5">{action}</div>}
        </Reveal>
      )}
    </header>
  );
}

/**
 * Optional artwork. Shows `src` when one is set in app/data/homeArt.js,
 * otherwise the coded fallback, so the page never shows a broken image.
 */
export function Art({ src, alt = "", fallback, className = "" }) {
  if (!src) return fallback;
  return <img src={src} alt={alt} loading="lazy" decoding="async" className={className} />;
}
