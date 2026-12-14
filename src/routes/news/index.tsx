import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { InnerPageShell, PageIntro } from "@/components/inner-page-shell";
import { useWebsite } from "@/components/site-content";
import { createPageHead } from "@/lib/page-head";
export const Route = createFileRoute("/news/")({
  head: () =>
    createPageHead(
      "Community News | Mushunga Community Project",
      "Read the latest stories, school milestones, farm updates, and sponsorship news from Mushunga Community Project.",
      "https://static.wixstatic.com/media/62770a_1e80b463259a406dbf71dee2da3d2123~mv2.jpg",
    ),
  component: NewsPage,
});
function NewsPage() {
  const { news } = useWebsite();
  return (
    <InnerPageShell>
      <PageIntro
        kicker="From Mushunga"
        title="Stories of growth, gratitude, and hope."
        text="Follow the children, teachers, families, and supporters making meaningful change together."
      />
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
                Community update
              </p>
              <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-primary group-hover:text-clay">
                {article.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">{article.summary}</p>
              <span className="text-link mt-5 text-primary">
                Read the story <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </article>
        ))}
        {news.length === 0 && <p>New community stories will appear here.</p>}
      </section>
    </InnerPageShell>
  );
}
