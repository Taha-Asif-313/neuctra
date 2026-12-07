import { ArrowUpRight, Check } from "lucide-react";
import CtaLink from "@/app/components/Home/CtaLink";
import { Mark, Section, SectionHeader } from "@/app/components/Home/Surface";
import { DrawLine, Reveal } from "@/app/components/Home/Motion";

// NEUCTRA_INTRO.md §6, with what the client holds at the end of each step.
const STEPS = [
  {
    title: "Understand",
    text: "We map the problem, the people involved, the tools you use today and the limits we have to work within. Sometimes the answer is an existing product or a smaller change, and we will say so.",
    gets: [
      "A written scope: deliverables, assumptions and acceptance criteria",
      "Timeline and cost agreed before any build work",
      "Hosting and third-party costs listed separately",
    ],
  },
  {
    title: "Design and build",
    text: "We choose the simplest technical approach that fits, design the screens around real tasks, and build in steps you can review.",
    gets: [
      "Screens to review before they are built",
      "Working builds you can click through as we go",
      "Changes discussed against the agreed scope",
    ],
  },
  {
    title: "Launch and improve",
    text: "We launch the agreed work, help your team start using it, and plan what comes next from real feedback.",
    gets: [
      "Deployment and handover of the agreed system",
      "Support and maintenance terms set out in writing",
      "A short list of next improvements, if you want them",
    ],
  },
];

export default function ProcessSection() {
  return (
    <Section id="process" labelledBy="process-heading">
      <SectionHeader
        id="process-heading"
        index="07"
        label="How a project works"
        title={
          <>
            How we scope, build and <Mark>launch your project</Mark>
          </>
        }
        intro="Three steps, with the scope in writing before anything is built, so you always know what you are paying for."
        action={
          <CtaLink href="#contact" icon={ArrowUpRight}>
            Start with step one
          </CtaLink>
        }
      />

      <ol className="relative mt-12 grid gap-12 lg:mt-16 lg:grid-cols-3 lg:gap-10">
        {/* The track that joins the three steps on wide screens. */}
        <DrawLine className="absolute left-5 right-[calc(33.33%-2.9rem)] top-[1.1875rem] hidden h-0.5 lg:block" />
        {STEPS.map((step, index) => (
          <Reveal as="li" key={step.title} delay={index * 0.12} className="relative flex flex-col">
            <span className="relative z-10 mb-6 hidden h-10 w-10 items-center justify-center rounded-full bg-primary font-mono text-sm font-semibold text-primary-foreground ring-8 ring-background lg:flex">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="flex flex-1 flex-col">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary font-mono text-xs font-semibold text-primary-foreground lg:hidden">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="t-h3 text-foreground">
                  {step.title}
                </h3>
              </div>
              {/* Same minimum height on wide screens, so every "You get" box starts on one line. */}
              <p className="t-body mt-3 max-w-[42ch] text-secondary lg:min-h-[8.25rem]">
                {step.text}
              </p>
              <div className="pt-6">
                <div>
                  <p className="t-label mb-3 text-muted-foreground">
                    You get
                  </p>
                  <ul className="space-y-2.5">
                    {step.gets.map((item) => (
                      <li key={item} className="t-small flex gap-2.5 text-foreground">
                        <Check size={15} aria-hidden="true" className="mt-[0.2rem] shrink-0 text-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
