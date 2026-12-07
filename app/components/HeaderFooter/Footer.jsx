import Link from "next/link";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import seoServices from "@/app/data/seoServices";

const companyLinks = [
  { label: "About Neuctra", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "All services", href: "/services" },
  { label: "Insights & guides", href: "/insights" },
  { label: "Neuctra Lab", href: "/neuctra-lab" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

const legalLinks = [
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Refund Policy", href: "/refund-policy" },
];

// Add a profile here (for example X/Twitter) once Neuctra has one to link to.
const socials = [
  { label: "GitHub", href: "https://github.com/neuctra", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/neuctra", icon: Linkedin },
];

function Column({ title, children }) {
  return (
    <div>
      <h3 className="mb-4 text-sm font-semibold text-foreground">{title}</h3>
      <ul className="space-y-1">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }) {
  return (
    <li>
      <Link
        href={href}
        className="inline-flex min-h-9 items-center text-sm text-secondary transition-colors hover:text-foreground"
      >
        {children}
      </Link>
    </li>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-20">
          <div className="sm:col-span-2 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <img src="/logo.png" alt="" className="h-9 w-9 rounded-lg object-contain" />
              <span className="text-xl font-semibold tracking-[-0.02em] text-foreground">Neuctra</span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-6 text-secondary">
              Custom software for businesses, products for developers and
              teams, and practical tutorials at Neuctra Lab.
            </p>
            <a
              href="mailto:support@neuctra.com"
              className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-primary"
            >
              <Mail size={16} aria-hidden="true" className="text-primary" />
              support@neuctra.com
            </a>
            <div className="mt-4 flex items-center gap-2">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Neuctra on ${label}`}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-border text-secondary transition-colors hover:border-primary/40 hover:text-foreground"
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <Column title="Services">
              {seoServices
                .filter((service) => service.slug !== "custom-software-pakistan")
                .map((service) => (
                  <FooterLink key={service.slug} href={`/services/${service.slug}`}>
                    {service.title.replace(/ for (Startups|Businesses|Business)$/, "")}
                  </FooterLink>
                ))}
              <FooterLink href="/services/custom-software-pakistan">
                Custom software in Pakistan
              </FooterLink>
            </Column>
          </div>

          <div className="lg:col-span-2">
            <Column title="Company">
              {companyLinks.map((link) => (
                <FooterLink key={link.href} href={link.href}>
                  {link.label}
                </FooterLink>
              ))}
            </Column>
          </div>

          <div className="lg:col-span-3">
            <Column title="Legal">
              {legalLinks.map((link) => (
                <FooterLink key={link.href} href={link.href}>
                  {link.label}
                </FooterLink>
              ))}
            </Column>
            <Link
              href="/contact"
              className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Start a project
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-border py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Neuctra. All rights reserved.</p>
          <p>Custom software and SaaS development, plus CRM, POS and ERP in one with Neuctra BMS.</p>
        </div>
      </div>
    </footer>
  );
}
