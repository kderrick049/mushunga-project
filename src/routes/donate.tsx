import donatePhoto from "@/assets/photos/donate-children-900x900.jpg.asset.json";
import { GiftAidNote } from "@/components/gift-aid-note";
import { SiteText, ManagedImage } from "@/components/site-content";
import { PageSections } from "@/components/page-sections";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, BookOpen, Building2, HeartHandshake, Utensils } from "lucide-react";

import { InnerPageShell, PageIntro } from "@/components/inner-page-shell";
import { Button } from "@/components/ui/button";
import { createPageHead } from "@/lib/page-head";
import { DONORBOX_URL } from "@/lib/site-info";

const hero = donatePhoto.url;
const payment = DONORBOX_URL;
const ways = [
  {
    title: "Sponsor a child",
    text: "Monthly support provides meals, school fees, essential care, and stability.",
    icon: HeartHandshake,
    internal: true,
  },
  {
    title: "Support education",
    text: "Supply books, uniforms, and the tools children need to succeed.",
    icon: BookOpen,
    internal: false,
  },
  {
    title: "Provide a meal",
    text: "Help children eat, learn, and thrive without the burden of hunger.",
    icon: Utensils,
    internal: false,
  },
  {
    title: "Build the future",
    text: "Invest in classrooms, clean water, and lasting community solutions.",
    icon: Building2,
    internal: false,
  },
];

export const Route = createFileRoute("/donate")({
  head: () =>
    createPageHead(
      "Donate | Mushunga Community Project",
      "Give with confidence to support daily meals, education, safe shelter, clean water, and sustainable livelihoods in Mushunga.",
      hero,
    ),
  component: DonatePage,
});

function DonatePage() {
  return (
    <InnerPageShell>
      <PageSections
        page="donate"
        parts={{
          intro: (
            <>
              <PageIntro
                kicker="Give with confidence"
                title="Your kindness becomes practical care."
                text="Join us in funding low-cost, high-impact solutions that improve children’s lives and strengthen their community."
              />
            </>
          ),
          appeal: (
            <>
              <section className="site-container grid overflow-hidden rounded-2xl bg-primary text-primary-foreground lg:grid-cols-2">
                <div className="image-frame min-h-[24rem]">
                  <ManagedImage
                    src={hero}
                    alt="Children at Mushunga Community Project"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-center p-7 sm:p-12 lg:p-16">
                  <div>
                    <p className="section-kicker section-kicker-light">
                      <SiteText original="Make a donation" />
                    </p>
                    <h2 className="display-heading mt-5 text-4xl sm:text-5xl">
                      <SiteText original="Nourish hope today. Build brighter futures." />
                    </h2>
                    <p className="mt-6 text-base leading-8 text-primary-foreground/70">
                      <SiteText original="Your gift directly sustains nutrition, schooling, safe shelter, and clean water. Whether large or small, every contribution makes a difference." />
                    </p>
                    <Button
                      asChild
                      size="lg"
                      className="mt-8 h-13 rounded-full bg-accent px-6 text-accent-foreground hover:bg-sun"
                    >
                      <a href={payment} target="_blank" rel="noreferrer">
                        <SiteText original="Donate securely " />
                        <ArrowUpRight />
                      </a>
                    </Button>
                    <p className="mt-4 text-xs text-primary-foreground/50">
                      <SiteText original="Secure payment through Donorbox. One-time and monthly gifts are available." />
                    </p>
                    <GiftAidNote className="mt-5 border-primary-foreground/20 text-primary-foreground/80" />
                  </div>
                </div>
              </section>
            </>
          ),
          ways: (
            <>
              <section id="ways-to-give" className="site-container py-20 sm:py-28">
                <p className="section-kicker">
                  <SiteText original="Ways to give" />
                </p>
                <h2 className="display-heading mt-5 max-w-2xl text-4xl text-primary sm:text-5xl">
                  <SiteText original="Choose the difference you want to make." />
                </h2>
                <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
                  {ways.map((way) => {
                    const Icon = way.icon;
                    return (
                      <article key={way.title} className="bg-card p-7 sm:p-9">
                        <Icon className="h-7 w-7 text-clay" strokeWidth={1.6} />
                        <h3 className="mt-5 font-display text-3xl font-medium text-primary">
                          <SiteText original={way.title} />
                        </h3>
                        <p className="mt-3 max-w-md text-sm leading-7 text-muted-foreground">
                          <SiteText original={way.text} />
                        </p>
                        {way.internal ? (
                          <Link to="/sponsor" className="text-link mt-5 text-primary">
                            <SiteText original="Learn about sponsorship" />
                            <ArrowUpRight className="h-4 w-4" />
                          </Link>
                        ) : (
                          <Button asChild className="mt-6 rounded-full px-5">
                            <a href={payment} target="_blank" rel="noreferrer">
                              <SiteText original="Give to this work" />
                              <ArrowUpRight />
                            </a>
                          </Button>
                        )}
                      </article>
                    );
                  })}
                </div>
              </section>
            </>
          ),
          quote: (
            <>
              <section className="site-container mb-20 text-center">
                <p className="mx-auto max-w-3xl font-display text-3xl italic leading-snug text-primary sm:text-4xl">
                  <SiteText original="“Everyone can make a difference. Every gift goes directly to trusted programs providing daily meals, education, safe shelter, and sustainable livelihoods.”" />
                </p>
              </section>
            </>
          ),
        }}
      />
    </InnerPageShell>
  );
}
