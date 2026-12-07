import Link from "next/link";
import HeroLanding from "@/app/components/LandingPage/HeroLanding";
import WaysToWork from "@/app/components/Home/WaysToWork";
import ProblemsSection from "@/app/components/Home/ProblemsSection";
import ServicesDeck from "@/app/components/Home/ServicesDeck";
import BmsSection from "@/app/components/Home/BmsSection";
import ProductBento from "@/app/components/Home/ProductBento";
import ProcessSection from "@/app/components/Home/ProcessSection";
import LabSection from "@/app/components/Home/LabSection";
import WhereWeWork from "@/app/components/Home/WhereWeWork";
import FaqSection from "@/app/components/Home/FaqSection";
import ClosingSection from "@/app/components/Home/ClosingSection";
import { MotionPreferenceProvider } from "@/app/components/patterns/MotionPreference";
import products from "@/app/data/products";

const DESCRIPTION =
  "Neuctra sets up Neuctra BMS as your CRM, POS and ERP in one system, and builds custom software, business websites and SaaS MVPs for businesses in Pakistan and worldwide.";

export const metadata = {
  title: { absolute: "Neuctra | Custom Software and CRM, POS & ERP in One" },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Neuctra | Custom Software and CRM, POS & ERP in One",
    description: DESCRIPTION,
    url: "https://neuctra.com/",
  },
};

const productNames = products
  .map(({ name }) => name.replace(/^Neuctra /, ""))
  .join(", ");

const guide = (slug, label) => (
  <Link
    href={`/insights/${slug}`}
    className="font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-primary"
  >
    {label}
  </Link>
);

// `text` feeds the FAQ structured data; `content` is what visitors see.
const faqItems = [
  {
    title: "How much does custom software cost?",
    text: "It depends on scope: how many workflows and integrations are involved, and who looks after hosting. Once we understand the problem, you get a written estimate before any work starts.",
    content: (
      <>
        It depends on scope: how many workflows and integrations are involved,
        and who looks after hosting. Once we understand the problem, you get a
        written estimate before any work starts. Our guide on{" "}
        {guide("custom-software-development-cost", "what custom software costs")}{" "}
        explains what drives the price.
      </>
    ),
  },
  {
    title: "How long does it take to build custom software or an MVP?",
    text: "A focused first version is usually a matter of weeks, and a larger system a matter of months. The timeline is part of the written scope, so it is agreed before the build starts.",
  },
  {
    title: "Do I need a separate CRM, POS and ERP?",
    text: "Usually not. Neuctra BMS covers CRM, point of sale, stock, orders, team and finance in one system with one set of records, so we set that up around your workflow instead of building separate tools. If a tool you already use fits well, we will say so.",
    content: (
      <>
        Usually not. Neuctra BMS covers CRM, point of sale, stock, orders, team
        and finance in one system with one set of records, so we{" "}
        <Link
          href="/services/business-management-system"
          className="font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-primary"
        >
          set that up around your workflow
        </Link>{" "}
        instead of building separate tools. If a tool you already use fits
        well, we will say so. Our guide on{" "}
        {guide("custom-crm-vs-off-the-shelf", "custom CRM vs. off-the-shelf")}{" "}
        covers the trade-offs.
      </>
    ),
  },
  {
    title: "Can you build an online store without Shopify fees?",
    text: "Yes. We build, host and manage custom online stores as one service, so there is no separate platform subscription or paid theme. Payment providers and running costs are agreed in the scope.",
    content: (
      <>
        Yes. We build, host and manage custom online stores as one service, so
        there is no separate platform subscription or paid theme. Payment
        providers and running costs are agreed in the scope. See{" "}
        {guide("hosted-store-vs-ecommerce-platform", "hosted store vs. an e-commerce platform")}.
      </>
    ),
  },
  {
    title: "Who owns the code, domain and data?",
    text: "Ownership of the source code, domain and data is set out in the project agreement before work starts, so there are no surprises at handover.",
  },
  {
    title: "Do you work with clients outside Pakistan?",
    text: "Yes. We work remotely, with calls, reviews and handover arranged across time zones. Payment and contract terms are agreed in the written scope.",
  },
  {
    title: "What do you need from me to get started?",
    text: "A few lines on the problem, who it affects and the tools you use today. A deadline or budget range helps, but it is not required for the first conversation.",
  },
  {
    title: "What happens after launch?",
    text: "Support, hosting and maintenance terms are agreed in writing before launch. Many projects continue with small improvements based on real feedback.",
  },
  {
    title: "Do I have to hire Neuctra to use one of its products?",
    text: `No. ${productNames} each have their own website, documentation and sign-up, and you can use them on their own.`,
  },
  {
    title: "What is Neuctra Lab?",
    text: "Neuctra Lab is our education platform. It explains software development, product building and business technology through practical tutorials published on YouTube.",
  },
].map((item) => ({ ...item, content: item.content ?? item.text }));

const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://neuctra.com/#webpage",
      url: "https://neuctra.com/",
      name: "Neuctra | Custom Software and CRM, POS & ERP in One",
      description: DESCRIPTION,
      isPartOf: { "@id": "https://neuctra.com/#website" },
      about: { "@id": "https://neuctra.com/#organization" },
      inLanguage: "en",
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://neuctra.com/#studio",
      name: "Neuctra",
      url: "https://neuctra.com/",
      image: "https://neuctra.com/logo.png",
      email: "support@neuctra.com",
      telephone: "+92 308 4615794",
      parentOrganization: { "@id": "https://neuctra.com/#organization" },
      areaServed: [{ "@type": "Country", name: "Pakistan" }, "Worldwide"],
      knowsAbout: [
        "Custom software development",
        "Neuctra BMS: CRM, POS and ERP in one system",
        "CRM setup",
        "POS system setup",
        "Business website development with CMS",
        "E-commerce development",
        "SaaS and MVP development",
        "Workflow automation",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Custom software services",
        itemListElement: [
          ["CRM, POS and ERP with Neuctra BMS", "business-management-system"],
          ["CRM in Neuctra BMS", "custom-crm-development"],
          ["POS in Neuctra BMS", "pos-system-development"],
          ["Business websites with CMS", "cms-business-website"],
          ["Hosted e-commerce stores", "ecommerce-development"],
          ["SaaS and MVP development", "custom-saas-development"],
          ["Custom web application development", "custom-web-application-development"],
          ["AI and workflow automation", "ai-automation"],
        ].map(([name, slug]) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name,
            url: `https://neuctra.com/services/${slug}`,
          },
        })),
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://neuctra.com/#faq",
      isPartOf: { "@id": "https://neuctra.com/#webpage" },
      mainEntity: faqItems.map(({ title, text }) => ({
        "@type": "Question",
        name: title,
        acceptedAnswer: { "@type": "Answer", text },
      })),
    },
  ],
};

export default function LandingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      <MotionPreferenceProvider>
        <HeroLanding />
        <WaysToWork />
        <ProblemsSection />
        <BmsSection />
        <ServicesDeck />
        <ProductBento />
        <LabSection />
        <ProcessSection />
        <FaqSection items={faqItems.map(({ title, content }) => ({ title, content }))} />
        <WhereWeWork />
        <ClosingSection />
      </MotionPreferenceProvider>
    </>
  );
}
