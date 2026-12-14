import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { InnerPageShell, PageIntro } from "@/components/inner-page-shell";
import { createPageHead } from "@/lib/page-head";

const articles = [
  { title: "Four Years of VCS, a Growing Farm & New Grants", summary: "Four years of learning, a bumper bean harvest, classroom plans, and new grants for teachers and solar power.", href: "/news/four-years", image: "https://static.wixstatic.com/media/62770a_1e80b463259a406dbf71dee2da3d2123~mv2.jpg/v1/fill/w_700,h_500,fp_0.50_0.50,q_90,enc_avif,quality_auto/62770a_1e80b463259a406dbf71dee2da3d2123~mv2.jpg" },
  { title: "A New Term, New Opportunities & Important Milestones", summary: "A new school term, four newly sponsored children, and two Senior Four candidates reaching an important milestone.", href: "/news/september-update", image: "https://static.wixstatic.com/media/62770a_1067a501caff4dfa978f3d9d636ac498~mv2.jpeg/v1/fill/w_700,h_500,fp_0.50_0.50,q_90,enc_avif,quality_auto/62770a_1067a501caff4dfa978f3d9d636ac498~mv2.jpeg" },
  { title: "A New Teacher, New Opportunity, and Hope for Every Child", summary: "Meet Teacher Robert and discover how child sponsorship is changing lives across the Mushunga community.", href: "/news/june-update", image: "https://static.wixstatic.com/media/62770a_7e186f766b0e4a389001b55a927fd90a~mv2.jpg/v1/fill/w_700,h_500,fp_0.50_0.50,q_90,enc_avif,quality_auto/62770a_7e186f766b0e4a389001b55a927fd90a~mv2.jpg" },
];

export const Route = createFileRoute("/news/")({
  head: () => createPageHead("Community News | Mushunga Community Project", "Read the latest stories, school milestones, farm updates, and sponsorship news from Mushunga Community Project.", articles[0]!.image),
  component: NewsPage,
});

function NewsPage() {
  return <InnerPageShell><PageIntro kicker="From Mushunga" title="Stories of growth, gratitude, and hope." text="Follow the children, teachers, families, and supporters making meaningful change together." /><section className="site-container grid gap-10 pb-24 md:grid-cols-3 md:gap-7">{articles.map((article) => <article key={article.href} className="group"><a href={article.href} className="block"><div className="image-frame aspect-[4/3] rounded-xl"><img src={article.image} alt="" className="h-full w-full object-cover" /></div><p className="mt-5 text-[0.65rem] font-extrabold uppercase tracking-[0.17em] text-clay">Community update</p><h2 className="mt-3 font-display text-3xl font-medium leading-tight text-primary group-hover:text-clay">{article.title}</h2><p className="mt-4 text-sm leading-7 text-muted-foreground">{article.summary}</p><span className="text-link mt-5 text-primary">Read the story <ArrowUpRight className="h-4 w-4" /></span></a></article>)}</section></InnerPageShell>;
}
