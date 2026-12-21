import { z } from "zod";
import { childrenQuery } from "@/lib/children-query";
import { publicChildFilters } from "@/lib/children-schema";
import { ChildDirectory } from "@/components/child-directory";
import { ContentError, ContentNotFound } from "@/components/route-feedback";
import sponsorPhoto from "@/assets/photos/sponsor-children-1600x760.jpg.asset.json";
import { GiftAidNote } from "@/components/gift-aid-note";
import { SponsorshipEnquiry } from "@/components/sponsorship-enquiry";
import { SiteText, ManagedImage } from "@/components/site-content";
import { PageSections } from "@/components/page-sections";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, Mail } from "lucide-react";

import { InnerPageShell, PageIntro } from "@/components/inner-page-shell";
import { Button } from "@/components/ui/button";
import { createPageHead } from "@/lib/page-head";
import { DONORBOX_URL, SPONSORSHIP_PRICES } from "@/lib/site-info";

const hero = sponsorPhoto.url;
const benefits = [
  "Daily nutritious meals",
  "School tuition and supplies",
  "Clothing and medical care",
  "Emotional support and mentorship",
];

export const Route = createFileRoute("/sponsor")({
  validateSearch: z.object({
    page: z.number().optional(),
    status: z.string().optional(),
    gender: z.string().optional(),
  }),
  loaderDeps: ({ search }) => publicChildFilters(search.page, search.status, search.gender),
  loader: ({ context, deps }) => context.queryClient.ensureQueryData(childrenQuery(deps)),
  errorComponent: ContentError,
  notFoundComponent: ContentNotFound,
  head: () =>
    createPageHead(
      "Sponsor a Child | Mushunga Community Project",
      "Give a child consistent meals, education, essential care, and mentorship through monthly sponsorship with Mushunga Community Project.",
      hero,
    ),
  component: SponsorPage,
});

function SponsorPage() {
  return (
    <InnerPageShell>
      <PageSections
        page="sponsor"
        parts={{
          intro: (
            <>
              <PageIntro
                kicker="Child sponsorship"
                title="Change a child’s tomorrow, today."
                text="Every child deserves love, education, and the chance to dream. Your steady monthly support helps make that possible."
              />
              <div className="site-container flex flex-wrap justify-center gap-3 pb-6">
                <Button asChild size="lg" className="rounded-full">
                  <Link
                    to="/sponsor"
                    search={{ status: "seeking", gender: "all", page: 1 }}
                    hash="children"
                  >
                    <SiteText original="Meet children seeking sponsors" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full">
                  <Link
                    to="/sponsor"
                    search={{ status: "all", gender: "all", page: 1 }}
                    hash="children"
                  >
                    <SiteText original="Browse all children" />
                  </Link>
                </Button>
              </div>
            </>
          ),
          children: (
            <>
              <ChildDirectory />
            </>
          ),
          prices: (
            <>
              <section className="site-container max-w-4xl pb-14 text-center sm:pb-20">
                <p className="mx-auto max-w-3xl font-display text-2xl leading-snug text-primary sm:text-3xl">
                  Sponsorship at Mushunga is a direct link. 100% of your monthly gift provides
                  tuition, medical care, and nutrition. You aren’t just funding a life, you are
                  witnessing one.
                </p>
                <div className="mt-9 grid gap-5 sm:grid-cols-2">
                  {SPONSORSHIP_PRICES.map((price) => (
                    <div
                      key={price.level}
                      className="rounded-2xl border border-border bg-card p-7 shadow-[var(--shadow-soft)] sm:p-9"
                    >
                      <p className="text-[0.7rem] font-extrabold uppercase tracking-[0.17em] text-clay">
                        {price.level}
                      </p>
                      <p className="mt-4 font-display text-6xl font-medium tracking-tight text-primary">
                        ${price.monthlyUsd}
                      </p>
                      <p className="mt-2 text-sm font-semibold text-muted-foreground">a month</p>
                    </div>
                  ))}
                </div>
              </section>
            </>
          ),
          photo: (
            <>
              <div className="site-container image-frame aspect-[16/8] rounded-2xl">
                <ManagedImage
                  src={hero}
                  alt="Children supported by Mushunga Community Project"
                  className="h-full w-full object-cover"
                />
              </div>
            </>
          ),
          benefits: (
            <>
              <section className="site-container grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-24">
                <div>
                  <p className="section-kicker">
                    <SiteText original="What sponsorship provides" />
                  </p>
                  <h2 className="display-heading mt-5 text-4xl text-primary sm:text-5xl">
                    <SiteText original="More than support. A sense of possibility." />
                  </h2>
                  <p className="mt-6 text-base leading-8 text-muted-foreground">
                    <SiteText original="Sponsorship creates stability and gives a child the chance to learn, grow, and plan for a brighter future." />
                  </p>
                  <div className="mt-8 space-y-4">
                    {benefits.map((benefit) => (
                      <p
                        key={benefit}
                        className="flex items-center gap-3 text-sm font-bold text-primary"
                      >
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-secondary">
                          <Check className="h-4 w-4 text-clay" />
                        </span>
                        <SiteText original={benefit} />
                      </p>
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl bg-accent p-7 sm:p-10">
                  <blockquote className="font-display text-3xl italic leading-snug text-primary">
                    <SiteText original="“With my sponsor’s help, I go to school every day and no longer worry about missing meals.”" />
                  </blockquote>
                  <p className="mt-5 text-xs font-bold uppercase tracking-widest text-primary/65">
                    <SiteText original="Philmon, age 8" />
                  </p>
                  <hr className="my-8 border-primary/20" />
                  <p className="text-sm leading-7 text-primary/75">
                    <SiteText original="Start your sponsorship today. Choose a monthly gift through our secure donation partner and give a child consistent care and hope." />
                  </p>
                  <Button asChild size="lg" className="mt-6 h-13 rounded-full px-6">
                    <a href={DONORBOX_URL} target="_blank" rel="noreferrer">
                      <SiteText original="Choose monthly sponsorship " />
                      <ArrowUpRight />
                    </a>
                  </Button>
                  <p className="mt-4 text-xs leading-5 text-primary/60">
                    <SiteText original="You’ll continue to Donorbox to complete your gift securely." />
                  </p>
                  <GiftAidNote className="mt-5 border-primary/20 text-primary/80" />
                </div>
              </section>
            </>
          ),
          questions: (
            <>
              <section className="site-container mb-20 rounded-2xl border border-border p-7 text-center sm:p-10">
                <Mail className="mx-auto h-6 w-6 text-clay" />
                <h2 className="mt-4 font-display text-3xl font-medium text-primary">
                  <SiteText original="Have a question about sponsorship?" />
                </h2>
                <p className="mt-3 text-sm text-muted-foreground">
                  <SiteText original="Our team would be happy to help you take the next step." />
                </p>
                <a
                  href="mailto:support@mushungaproject.org"
                  className="text-link mt-5 text-primary"
                >
                  <SiteText original="support@mushungaproject.org" />
                </a>
              </section>
            </>
          ),
          enquiry: (
            <>
              <SponsorshipEnquiry />
            </>
          ),
        }}
      />
    </InnerPageShell>
  );
}
