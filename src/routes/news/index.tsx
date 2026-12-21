import { PageSections } from "@/components/page-sections";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { InnerPageShell, PageIntro } from "@/components/inner-page-shell";
import { SiteText, useWebsite } from "@/components/site-content";
import { NewsAdd } from "@/components/news-add";
import { createPageHead } from "@/lib/page-head";
export const Route = createFileRoute("/news/")({
  head: () =>
    createPageHead(
      "Community News | Mushunga Community Project",
      "Read the latest stories, school milestones, farm updates, and sponsorship news from Mushunga Community Project.",
    ),
  component: NewsPage,
});
function NewsPage() {
  const { news } = useWebsite();
  return (
    <InnerPageShell>
      <PageSections
        page="news"
        parts={{
          intro: (
            <>
              <PageIntro
                kicker="From Mushunga"
                title="Stories of growth, gratitude, and hope."
                text="Follow the children, teachers, families, and supporters making meaningful change together."
              />
            </>
          ),
          stories: (
            <>
              <NewsAdd />
              <section className="site-container grid gap-10 pb-24 md:grid-cols-3 md:gap-7">
                {news.map((article) => (
                  <article key={article.id} className="group">
                    <Link to="/news/$slug" params={{ slug: article.slug }} className="block">
                      <div className="image-frame aspect-[4/3] rounded-xl">
                        <img
                          src={article.cover}
                          alt=""
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      </div>
                      <p className="mt-5 text-[0.65rem] font-extrabold uppercase tracking-[0.17em] text-clay">
                        <SiteText original="Community update" />
                      </p>
                      <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-primary group-hover:text-clay">
                        {article.title}
                      </h2>
                      <p className="mt-4 text-sm leading-7 text-muted-foreground">
                        {article.summary}
                      </p>
                      <span className="text-link mt-5 text-primary">
                        <SiteText original="Read the story " />
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </Link>
                  </article>
                ))}
                {news.length === 0 && (
                  <p>
                    <SiteText original="New community stories will appear here." />
                  </p>
                )}
              </section>
            </>
          ),
        }}
      />
    </InnerPageShell>
  );
}
