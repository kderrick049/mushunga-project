import { useWebsite } from "@/components/site-content";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { InnerPageShell, PageIntro } from "@/components/inner-page-shell";
import { Button } from "@/components/ui/button";
import { createPageHead } from "@/lib/page-head";

const projects = [
  {
    title: "Victorious Community School",
    category: "Education",
    text: "A safe, consistent place to learn, with committed teachers and a growing school community.",
    image:
      "https://static.wixstatic.com/media/62770a_0288df705cff4a6bb5457ef6f185d0a4~mv2.jpg/v1/fill/w_900,h_800,al_c,q_90,enc_avif,quality_auto/62770a_0288df705cff4a6bb5457ef6f185d0a4~mv2.jpg",
  },
  {
    title: "Merryfield Farm",
    category: "Self-reliance",
    text: "Bean harvests, livestock, and coffee plants are helping build a more sustainable future.",
    image:
      "https://static.wixstatic.com/media/62770a_a5c2d62ca4aa4709837f6ce3671a6133~mv2.jpg/v1/fill/w_800,h_800,fp_0.47_0.39,q_90,enc_avif,quality_auto/62770a_a5c2d62ca4aa4709837f6ce3671a6133~mv2.jpg",
  },
  {
    title: "A place to call home",
    category: "Safe shelter",
    text: "Working toward secure housing and a safe environment where children can grow with dignity.",
    image:
      "https://static.wixstatic.com/media/62770a_2917ec649e354fccbef0fda5ee58ee1e~mv2.jpg/v1/fill/w_800,h_800,fp_0.54_0.39,q_90,enc_avif,quality_auto/62770a_2917ec649e354fccbef0fda5ee58ee1e~mv2.jpg",
  },
  {
    title: "Clean water",
    category: "Essential infrastructure",
    text: "Practical water solutions that support health, safety, and daily life across the project.",
    image:
      "https://static.wixstatic.com/media/62770a_7b64773eb6b846d0961a0b69fcca9ecd~mv2.jpg/v1/fill/w_800,h_800,fp_0.61_0.28,q_90,enc_avif,quality_auto/62770a_7b64773eb6b846d0961a0b69fcca9ecd~mv2.jpg",
  },
  {
    title: "Nutritious daily meals",
    category: "Nutrition",
    text: "Helping children eat, learn, and thrive without the daily burden of hunger.",
    image:
      "https://static.wixstatic.com/media/62770a_7f2484ea11d9410d8acf2cfb0c71ae5c~mv2.jpg/v1/fill/w_800,h_800,fp_0.42_0.41,q_90,enc_avif,quality_auto/62770a_7f2484ea11d9410d8acf2cfb0c71ae5c~mv2.jpg",
  },
  {
    title: "Growing for the future",
    category: "Future plans",
    text: "Classrooms, sustainable livelihoods, and community-led solutions designed for lasting impact.",
    image:
      "https://static.wixstatic.com/media/62770a_aae87db476a1439b890b97794ff9f081~mv2.jpg/v1/fill/w_800,h_800,fp_0.51_0.23,q_90,enc_avif,quality_auto/62770a_aae87db476a1439b890b97794ff9f081~mv2.jpg",
  },
];

export const Route = createFileRoute("/projects")({
  head: () =>
    createPageHead(
      "Our Projects | Mushunga Community Project",
      "Explore education, nutrition, farming, safe shelter, clean water, and future projects at Mushunga Community Project.",
      projects[0]!.image,
    ),
  component: ProjectsPage,
});

function ProjectsPage() {
  const projects = useWebsite().projects;
  return (
    <InnerPageShell>
      <PageIntro
        kicker="Our projects"
        title="Practical projects. Lasting change."
        text="From classrooms to clean water, each project meets a real need today while building a more self-reliant community for tomorrow."
      />
      <section className="site-container grid gap-x-8 gap-y-12 pb-20 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article key={project.title} className="group">
            <div className="image-frame aspect-square rounded-xl">
              <img src={project.image} alt={project.title} className="h-full w-full object-cover" />
            </div>
            <p className="mt-5 text-[0.65rem] font-extrabold uppercase tracking-[0.17em] text-clay">
              {project.category}
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium leading-tight text-primary">
              {project.title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">{project.description}</p>
          </article>
        ))}
      </section>
      <section className="bg-primary py-16 text-center text-primary-foreground sm:py-20">
        <div className="site-container">
          <p className="section-kicker section-kicker-light justify-center before:hidden">
            Build the future
          </p>
          <h2 className="display-heading mx-auto mt-5 max-w-3xl text-4xl sm:text-6xl">
            Invest in solutions that uplift the whole community.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-primary-foreground/65">
            Support classrooms, clean water, daily meals, and sustainable livelihoods through the
            project fund.
          </p>
          <Button
            asChild
            size="lg"
            className="mt-7 rounded-full bg-accent px-6 text-accent-foreground hover:bg-sun"
          >
            <a href="https://donorbox.org/transform-projects" target="_blank" rel="noreferrer">
              Support the projects <ArrowUpRight />
            </a>
          </Button>
        </div>
      </section>
    </InnerPageShell>
  );
}
