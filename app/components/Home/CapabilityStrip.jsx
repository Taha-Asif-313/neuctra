import {
  BarChart3,
  CalendarCheck,
  Globe,
  LayoutDashboard,
  Receipt,
  Rocket,
  ShoppingBag,
  Users,
  Workflow,
} from "lucide-react";

const ITEMS = [
  { icon: Users, label: "Custom CRMs" },
  { icon: Receipt, label: "POS systems" },
  { icon: Globe, label: "Websites with CMS" },
  { icon: ShoppingBag, label: "Online stores" },
  { icon: Rocket, label: "SaaS MVPs" },
  { icon: LayoutDashboard, label: "Admin dashboards" },
  { icon: CalendarCheck, label: "Booking systems" },
  { icon: BarChart3, label: "Reporting tools" },
  { icon: Workflow, label: "Workflow automation" },
];

/** What the studio builds, as a slow strip under the hero. */
export default function CapabilityStrip() {
  const row = (hidden) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-3 pr-3">
      {ITEMS.map(({ icon: Icon, label }) => (
        <li
          key={label}
          className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground"
        >
          <Icon size={15} aria-hidden="true" className="text-primary" />
          {label}
        </li>
      ))}
    </ul>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
      <p className="t-label mb-5 text-center text-muted-foreground">
        What we build for clients
      </p>
      <div className="nx-marquee-wrap relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
        <div className="nx-marquee flex w-max">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </div>
  );
}
