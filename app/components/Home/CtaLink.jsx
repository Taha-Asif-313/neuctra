import Link from "next/link";

/**
 * Navigation that looks like a button. @neuctra/ui Button renders a <button>,
 * which cannot hold a link, so page-to-page CTAs use this one style instead.
 *
 * variant: "primary" (one per viewport) | "quiet" (text link with an arrow)
 */
export default function CtaLink({
  href,
  children,
  icon: Icon,
  variant = "primary",
  external = false,
  className = "",
}) {
  const base =
    variant === "primary"
      ? "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors duration-200 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      : "group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-foreground underline decoration-border decoration-1 underline-offset-[6px] transition-colors duration-200 hover:decoration-primary";

  const content = (
    <>
      {children}
      {Icon && (
        <Icon
          size={17}
          aria-hidden="true"
          className={
            variant === "quiet"
              ? "text-primary transition-transform duration-200 group-hover:translate-x-0.5"
              : undefined
          }
        />
      )}
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={`${base} ${className}`}>
      {content}
    </Link>
  );
}
