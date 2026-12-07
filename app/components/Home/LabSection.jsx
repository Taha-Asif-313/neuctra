import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import CtaLink from "@/app/components/Home/CtaLink";
import { KineticHeading, Reveal } from "@/app/components/Home/Motion";
import { Art, Eyebrow } from "@/app/components/Home/Surface";
import homeArt from "@/app/data/homeArt";

// Themes from the Lab's own page. These are topics, not a list of published videos.
const TOPICS = [
  "How authentication and user data actually work",
  "Planning and shipping a SaaS MVP",
  "APIs, databases and the parts in between",
  "Where automation and AI save real hours",
];

/** The education arm, straight on the page background. */
export default function LabSection() {
  return (
    <section aria-labelledby="lab-heading">
        <div className="section-y mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-8">
          <div className="lg:col-span-5">
            <Eyebrow index="06">Neuctra Lab</Eyebrow>
            <KineticHeading id="lab-heading" className="t-h2 mt-5 text-foreground">
              Understand the technology.{" "}
              <span className="text-primary">Then build something real.</span>
            </KineticHeading>
            <p className="t-lead mt-6 max-w-[46ch] text-secondary">
              The Lab is where we teach what we learn building products and
              client work: plain explanations and hands-on examples for students,
              developers, founders and business owners.
            </p>

            <ol className="mt-8 space-y-3">
              {TOPICS.map((topic, index) => (
                <li key={topic} className="t-small flex items-baseline gap-3 text-foreground">
                  <span className="font-mono text-xs text-primary">{String(index + 1).padStart(2, "0")}</span>
                  {topic}
                </li>
              ))}
            </ol>

            <div className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-7">
              <CtaLink href="https://www.youtube.com/@NeuctraLab" external icon={ArrowUpRight}>
                Watch on YouTube
              </CtaLink>
              <CtaLink
                href="/neuctra-lab"
                variant="quiet"
                icon={ArrowRight}
              >
                About the Lab
              </CtaLink>
            </div>
          </div>

          <Reveal className="lg:col-span-7">
            <Art src={homeArt.lab} className="mx-auto max-h-96 w-full object-contain" fallback={<LessonCard />} />
          </Reveal>
        </div>
    </section>
  );
}

/** Coded stand-in for the Lab artwork: a lesson in a video frame. */
function LessonCard() {
  return (
    <div aria-hidden="true" className="rounded-2xl border border-border p-2">
      <div className="relative flex aspect-video items-center justify-center rounded-xl border border-border">
        <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <span className="nx-pulse absolute inset-0 rounded-full border-2 border-primary" />
          <Play size={24} className="ml-1" fill="currentColor" />
        </span>
        <span className="absolute bottom-4 left-4 right-4 flex items-center gap-3 text-[11px] text-muted-foreground">
          <span className="font-mono">04:12</span>
          <span className="relative h-1 flex-1 overflow-hidden rounded-full bg-border">
            <span className="absolute inset-y-0 left-0 w-2/5 rounded-full bg-primary" />
          </span>
          <span className="font-mono">11:30</span>
        </span>
      </div>
      <p className="t-small px-3 pb-2 pt-3 font-medium text-foreground">
        Foundations · How sign-in, sessions and tokens fit together
      </p>
    </div>
  );
}
