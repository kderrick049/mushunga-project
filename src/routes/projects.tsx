import { SiteText, useWebsite } from "@/components/site-content";
import { PageSections } from "@/components/page-sections";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { InnerPageShell, PageIntro } from "@/components/inner-page-shell";
import { Button } from "@/components/ui/button";
import { createPageHead } from "@/lib/page-head";

export const Route = createFileRoute("/projects")({
  head: () =>
    createPageHead(
      "Our Projects | Mushunga Community Project",
      "Explore education, nutrition, farming, safe shelter, clean water, and future projects at Mushunga Community Project.",
    ),
  component: ProjectsPage,
});

function ProjectsPage() {
  const projects = useWebsite().projects;
  return (
    <InnerPageShell>
      <PageSections
        page="projects"
        parts={{
          intro: (
            <>
              <PageIntro
                kicker="Our projects"
                title="Practical projects. Lasting change."
                text="From classrooms to clean water, each project meets a real need today while building a more self-reliant community for tomorrow."
              />
            </>
          ),
          list: (
            <>
              <section className="site-container grid gap-x-8 gap-y-12 pb-20 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => (
                  <article key={project.title} className="group">
                    <div className="image-frame aspect-square rounded-xl">
                      <img
                        src={project.image}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p className="mt-5 text-[0.65rem] font-extrabold uppercase tracking-[0.17em] text-clay">
                      {project.category}
                    </p>
                    <h2 className="mt-2 font-display text-3xl font-medium leading-tight text-primary">
                      {project.title}
                    </h2>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {project.description}
                    </p>
                  </article>
                ))}
              </section>
            </>
          ),
          fund: (
            <>
              <section className="bg-primary py-16 text-center text-primary-foreground sm:py-20">
                <div className="site-container">
                  <p className="section-kicker section-kicker-light justify-center before:hidden">
                    <SiteText original="Build the future" />
                  </p>
                  <h2 className="display-heading mx-auto mt-5 max-w-3xl text-4xl sm:text-6xl">
                    <SiteText original="Invest in solutions that uplift the whole community." />
                  </h2>
                  <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-primary-foreground/65">
                    <SiteText original="Support classrooms, clean water, daily meals, and sustainable livelihoods through the project fund." />
                  </p>
                  <Button
                    asChild
                    size="lg"
                    className="mt-7 rounded-full bg-accent px-6 text-accent-foreground hover:bg-sun"
                  >
                    <a
                      href="https://donorbox.org/transform-projects"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <SiteText original="Support the projects " />
                      <ArrowUpRight />
                    </a>
                  </Button>
                </div>
              </section>
            </>
          ),
        }}
      />
    </InnerPageShell>
  );
}
