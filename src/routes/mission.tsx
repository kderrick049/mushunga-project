import { SiteText, ManagedImage } from "@/components/site-content";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";

import { InnerPageShell, PageIntro } from "@/components/inner-page-shell";
import { Button } from "@/components/ui/button";
import { createPageHead } from "@/lib/page-head";

const hero =
  "https://static.wixstatic.com/media/62770a_864580a9cdc745ffaa26855d052709dc~mv2.jpg/v1/fill/w_1600,h_700,al_c,q_90,enc_avif,quality_auto/62770a_864580a9cdc745ffaa26855d052709dc~mv2.jpg";
const values = [
  [
    "Love and empathy",
    "We recognize the worth and potential of every child and family we support.",
  ],
  [
    "Honesty and accountability",
    "We uphold transparency in every action, ensuring trust with our donors, partners, and community.",
  ],
  [
    "Strength in togetherness",
    "We empower local families, teachers, and leaders to create lasting change from within.",
  ],
  [
    "Long-term impact",
    "We promote self-reliance, education, and projects that uplift generations to come.",
  ],
  [
    "Hope for a brighter future",
    "We nurture resilience and the confidence that every child’s story can change for the better.",
  ],
  [
    "Wise stewardship",
    "We use every resource wisely, valuing the generosity that directly transforms lives.",
  ],
];

export const Route = createFileRoute("/mission")({
  head: () =>
    createPageHead(
      "Our Mission & Values | Mushunga Community Project",
      "Discover the mission, vision, and values guiding Mushunga Community Project’s work with children and families in Uganda.",
      hero,
    ),
  component: MissionPage,
});

function MissionPage() {
  return (
    <InnerPageShell>
      <PageIntro
        kicker="Our mission & values"
        title="A future rooted in compassion."
        text="We believe poverty should never define a child’s opportunity. Our work brings practical care and lasting hope together."
      />
      <div className="site-container image-frame aspect-[16/7] rounded-2xl">
        <ManagedImage
          src={hero}
          alt="Children from the Mushunga community"
          className="h-full w-full object-cover"
        />
      </div>
      <section className="site-container grid gap-10 py-16 sm:py-24 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="section-kicker">Our mission</p>
          <h2 className="display-heading mt-5 text-4xl text-primary sm:text-5xl">
            <SiteText original="Consistent care. Dignity, hope, and opportunity." />
          </h2>
        </div>
        <p className="text-base leading-8 text-muted-foreground sm:text-lg">
          <SiteText original="Mushunga Project exists to serve orphans with consistent access to education, nutrition, healthcare, and emotional support, empowering them to live with dignity, hope, and opportunity." />
        </p>
        <div>
          <p className="section-kicker">Our vision</p>
          <h2 className="display-heading mt-5 text-4xl text-primary sm:text-5xl">
            <SiteText original="Every child thrives. Every family is empowered." />
          </h2>
        </div>
        <p className="text-base leading-8 text-muted-foreground sm:text-lg">
          <SiteText original="To see a future where every child thrives, families are empowered, and poverty no longer defines opportunity—a future rooted in compassion, education, and shared responsibility." />
        </p>
      </section>
      <section className="bg-secondary/55 py-16 sm:py-24">
        <div className="site-container">
          <p className="section-kicker">
            <SiteText original="What guides us" />
          </p>
          <h2 className="display-heading mt-5 text-4xl text-primary sm:text-5xl">
            <SiteText original="Values we put into action." />
          </h2>
          <div className="mt-10 grid gap-x-12 md:grid-cols-2">
            {values.map(([title, text], index) => (
              <article key={title} className="border-t border-primary/15 py-7">
                <div className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-widest text-clay">0{index + 1}</p>
                    <h3 className="mt-1 font-display text-2xl font-medium text-primary">{title}</h3>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">{text}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <div className="site-container py-16 text-center sm:py-20">
        <h2 className="display-heading text-4xl text-primary sm:text-5xl">
          <SiteText original="Turn these values into a child’s opportunity." />
        </h2>
        <Button asChild size="lg" className="mt-7 rounded-full px-6">
          <Link to="/sponsor">
            <SiteText original="Sponsor a child " />
            <ArrowUpRight />
          </Link>
        </Button>
      </div>
    </InnerPageShell>
  );
}
